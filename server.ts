import express, { type NextFunction, type Request, type Response } from 'express';
import { GoogleGenAI } from '@google/genai';
import { getApp, getApps, initializeApp, type App as FirebaseAdminApp } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';
import Stripe from 'stripe';
import crypto from 'crypto';
import dotenv from 'dotenv';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.disable('x-powered-by');

const rawPort = process.env.DEFAULT_APP_PORT || process.env.PORT || '3000';
const PORT = rawPort === '8080' ? 3000 : Number(rawPort) || 3000;

app.use((_req: Request, res: Response, next: NextFunction) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
  res.setHeader('X-DNS-Prefetch-Control', 'off');
  next();
});

app.use(express.json({ limit: '64kb' }));

// Load Firebase projectId (for ID token verification only — needs no IAM)
function getFirebaseProjectId(): string | null {
  try {
    const configPath = path.join(__dirname, 'firebase-applet-config.json');
    if (!fs.existsSync(configPath)) return null;
    const raw = JSON.parse(fs.readFileSync(configPath, 'utf8'));
    if (raw?.projectId && raw.projectId !== 'remixed-project-id') {
      return String(raw.projectId);
    }
  } catch (err) {
    console.error('Failed to read firebase-applet-config.json:', err);
  }
  return null;
}

function getFirebaseAdminApp(): FirebaseAdminApp | null {
  const projectId = getFirebaseProjectId();
  if (!projectId) return null;
  return getApps().length ? getApp() : initializeApp({ projectId });
}

const rawStripeKey = process.env.STRIPE_SECRET_KEY?.trim();
const stripeClient =
  rawStripeKey && rawStripeKey !== 'MY_STRIPE_SECRET_KEY'
    ? new Stripe(rawStripeKey)
    : null;

const VOTES_PER_EURO = 10;
const MIN_EUROS = 1;
const MAX_EUROS = 500;

interface AuthenticatedRequest extends Request {
  authUid?: string;
}

async function requireFirebaseAuth(
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
) {
  const header = req.headers.authorization;
  if (!header || !header.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Authentication required. Please sign in first.' });
  }
  const token = header.slice('Bearer '.length).trim();
  if (!token) {
    return res.status(401).json({ error: 'Missing authentication token.' });
  }

  const adminApp = getFirebaseAdminApp();
  if (!adminApp) {
    return res.status(503).json({ error: 'Authentication service is not initialized.' });
  }

  try {
    const decoded = await getAuth(adminApp).verifyIdToken(token);
    if (!decoded.uid || decoded.email_verified !== true) {
      return res.status(403).json({ error: 'A verified Google account is required.' });
    }
    req.authUid = decoded.uid;
    return next();
  } catch {
    return res.status(401).json({ error: 'Invalid or expired session. Please sign in again.' });
  }
}

function resolveSafeBaseUrl(req: Request): string {
  const envUrl = process.env.APP_URL?.trim();
  if (envUrl && envUrl !== 'MY_APP_URL') {
    try {
      const parsed = new URL(envUrl);
      if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
        return parsed.origin;
      }
    } catch {
      // fall through
    }
  }
  const originHeader = req.get('origin');
  if (originHeader) {
    try {
      const parsed = new URL(originHeader);
      if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
        return parsed.origin;
      }
    } catch {
      // fall through
    }
  }
  const host = req.get('x-forwarded-host') || req.get('host') || `localhost:${PORT}`;
  const proto = req.get('x-forwarded-proto') === 'https' ? 'https' : 'http';
  return `${proto}://${host}`;
}

// Payment config endpoint (never exposes secrets)
app.get('/api/payments/config', (_req: Request, res: Response) => {
  const stripeConfigured = Boolean(stripeClient);
  const previewSandboxEnabled = !stripeConfigured && process.env.NODE_ENV !== 'production';
  res.json({
    stripeConfigured,
    previewSandboxEnabled,
    votesPerEuro: VOTES_PER_EURO,
    currency: 'EUR',
    minEuros: MIN_EUROS,
    maxEuros: MAX_EUROS,
  });
});

// Create Stripe Checkout Session (or preview sandbox receipt when unconfigured in dev)
app.post(
  '/api/payments/create-checkout-session',
  requireFirebaseAuth,
  async (req: AuthenticatedRequest, res: Response) => {
    const euros = Number(req.body?.euros);
    if (!Number.isInteger(euros) || euros < MIN_EUROS || euros > MAX_EUROS) {
      return res.status(400).json({
        error: `Euro amount must be a whole number between €${MIN_EUROS} and €${MAX_EUROS}.`,
      });
    }

    const credits = euros * VOTES_PER_EURO;
    const uid = req.authUid!;

    if (stripeClient) {
      try {
        const baseUrl = resolveSafeBaseUrl(req);
        const session = await stripeClient.checkout.sessions.create({
          mode: 'payment',
          line_items: [
            {
              price_data: {
                currency: 'eur',
                product_data: {
                  name: `Historank Vote Pass — ${credits} Votes`,
                  description: `Unlock ratings for ${credits} unique historical figures (€1 = 10 votes)`,
                },
                unit_amount: 100, // €1.00 in cents
              },
              quantity: euros,
            },
          ],
          metadata: {
            uid,
            euros: String(euros),
            credits: String(credits),
          },
          success_url: `${baseUrl}/?checkout_session_id={CHECKOUT_SESSION_ID}`,
          cancel_url: `${baseUrl}/?checkout_cancelled=1`,
        });

        return res.json({
          mode: 'stripe',
          url: session.url,
          sessionId: session.id,
          euros,
          credits,
        });
      } catch (err) {
        console.error('Stripe checkout session error:', err);
        return res.status(502).json({ error: 'Unable to start Stripe Checkout session.' });
      }
    }

    if (process.env.NODE_ENV !== 'production') {
      const purchaseId = `preview_${crypto.randomBytes(12).toString('hex')}`;
      return res.json({
        mode: 'preview_sandbox',
        purchaseId,
        euros,
        credits,
        paymentRef: `preview_eur_${euros}_${Date.now()}`,
        provider: 'preview_sandbox',
      });
    }

    return res.status(503).json({
      error: 'Payment processing is not configured yet. Please configure STRIPE_SECRET_KEY.',
    });
  }
);

// Verify completed Stripe Checkout Session on redirect return
app.post(
  '/api/payments/verify-session',
  requireFirebaseAuth,
  async (req: AuthenticatedRequest, res: Response) => {
    const sessionId = typeof req.body?.sessionId === 'string' ? req.body.sessionId.trim() : '';
    if (!/^cs_[a-zA-Z0-9_]+$/.test(sessionId)) {
      return res.status(400).json({ error: 'Invalid checkout session identifier.' });
    }
    if (!stripeClient) {
      return res.status(503).json({ error: 'Stripe is not configured on the server.' });
    }

    try {
      const session = await stripeClient.checkout.sessions.retrieve(sessionId);
      if (session.payment_status !== 'paid') {
        return res.status(402).json({ error: 'Checkout session has not been paid yet.' });
      }
      if (session.metadata?.uid !== req.authUid) {
        return res.status(403).json({ error: 'Checkout session belongs to a different account.' });
      }

      const euros = Number(session.metadata?.euros);
      if (!Number.isInteger(euros) || euros < MIN_EUROS || euros > MAX_EUROS) {
        return res.status(400).json({ error: 'Invalid vote pass metadata on session.' });
      }

      return res.json({
        verified: true,
        purchaseId: session.id.replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, 128),
        euros,
        credits: euros * VOTES_PER_EURO,
        paymentRef: session.id,
        provider: 'stripe',
      });
    } catch (err) {
      console.error('Stripe verify session error:', err);
      return res.status(502).json({ error: 'Failed to verify Stripe payment session.' });
    }
  }
);

const portraitCache = new Map<string, string | null>();
const WIKI_UA = 'HistorankApp/1.0 (https://historank.app)';

function isValidWikiPortraitUrl(url: string | undefined, w?: number, h?: number): boolean {
  if (!url) return false;
  const lower = url.toLowerCase();
  if (!lower.startsWith('https://')) return false;
  if (lower.endsWith('.svg') || lower.includes('.svg/')) return false;
  if (
    /flag_of|coat_of_arms|map_of|location_of|seal_of|emblem_of|blank_map|stub|question_book|ambox|commons-logo|symbol_|icon_|logo_of|replace_this_image|no_free_portrait|silhouette/i.test(
      lower
    )
  ) {
    return false;
  }
  if (w && w < 80) return false;
  if (h && h < 80) return false;
  return true;
}

// Live Wikipedia/Wikimedia Commons portrait lookup for custom or uncached figures (never mock/AI)
app.get('/api/leader-portrait', async (req: Request, res: Response) => {
  const rawName = typeof req.query.name === 'string' ? req.query.name.trim() : '';
  const rawCountry = typeof req.query.country === 'string' ? req.query.country.trim() : '';
  if (!rawName || rawName.length > 120) {
    return res.status(400).json({ imageUrl: null });
  }

  const cleanName = rawName.replace(/\([^)]*\)/g, '').replace(/\s+/g, ' ').trim() || rawName;
  const cacheKey = `${cleanName.toLowerCase()}::${rawCountry.toLowerCase()}`;
  if (portraitCache.has(cacheKey)) {
    return res.json({ imageUrl: portraitCache.get(cacheKey) ?? null });
  }

  try {
    const searchQuery = rawCountry ? `${cleanName} ${rawCountry}` : cleanName;
    const wikiUrl = `https://en.wikipedia.org/w/api.php?action=query&generator=search&gsrsearch=${encodeURIComponent(
      searchQuery
    )}&gsrlimit=2&prop=pageimages|pageprops&piprop=thumbnail&pithumbsize=360&format=json`;
    const wikiRes = await fetch(wikiUrl, { headers: { 'User-Agent': WIKI_UA } });
    if (!wikiRes.ok) {
      return res.json({ imageUrl: null });
    }
    const data: any = await wikiRes.json();
    const pages = Object.values(data?.query?.pages || {}) as any[];
    pages.sort((a, b) => (a.index || 0) - (b.index || 0));

    let found: string | null = null;
    for (const p of pages) {
      if (p.pageprops && p.pageprops.disambiguation !== undefined) continue;
      if (p.thumbnail && isValidWikiPortraitUrl(p.thumbnail.source, p.thumbnail.width, p.thumbnail.height)) {
        found = p.thumbnail.source;
        break;
      }
    }

    portraitCache.set(cacheKey, found);
    return res.json({ imageUrl: found });
  } catch {
    return res.json({ imageUrl: null });
  }
});

// API route for AI Historical Critique
app.post('/api/historical-critique', async (req: Request, res: Response) => {
  const { leaderName, scores, userNotes } = req.body;

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return res.json({
      critique: `Historians avoid one-dimensional judgments when evaluating "${leaderName}". The tension between military prowess (${scores.military}/100) and institutional/legal legacy (${scores.societal}/100) must be read through the geopolitical crises of their era. Your assigned scores reflect the historical balance between this leader's pragmatic use of power and visionary reforms.`,
      source: 'offline-scholar',
    });
  }

  try {
    const ai = new GoogleGenAI({ apiKey });
    const prompt = `You are an objective, analytical, and distinguished professor of history. A user rated the historical figure "${leaderName}" from 0 to 100 across these 6 dimensions:
- Military & Strategic Genius: ${scores.military}/100
- Economy & Prosperity Management: ${scores.economy}/100
- Societal & Legal Reform: ${scores.societal}/100
- Diplomacy & Geopolitics: ${scores.diplomacy}/100
- Leadership & Crisis Management: ${scores.leadership}/100
- Historical Legacy & Durability: ${scores.legacy}/100
${userNotes ? `User's personal note: "${userNotes}"` : ''}

Please provide an insightful 3-4 paragraph historical analysis in English:
1. Where do the user's ratings align with or diverge from mainstream historical scholarship?
2. What were this figure's greatest strengths and most contentious controversies?
3. What was their defining turning point in world or national history?
Use a crisp, scholarly, and engaging tone with clear structure.`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    const text = response.text || 'Unable to generate historical analysis.';
    return res.json({ critique: text, source: 'gemini' });
  } catch (error: any) {
    console.error('Gemini error:', error);
    return res.json({
      critique: `The user ratings for "${leaderName}" (${scores.military} military, ${scores.economy} economy, ${scores.societal} reform) parallel the central debates in modern historiography. Their decisions under crisis continue to be studied as key case studies in political science.`,
      source: 'fallback',
    });
  }
});

// Start Express immediately so port 3000 is open without waiting for Vite initialization
function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const viteReady = import('vite').then(({ createServer: createViteServer }) =>
      createViteServer({
        server: { middlewareMode: true },
        appType: 'spa',
      })
    );

    app.use(async (req, res, next) => {
      try {
        const vite = await viteReady;
        vite.middlewares(req, res, next);
      } catch (err) {
        next(err);
      }
    });
  } else {
    app.use(express.static(path.join(__dirname, 'dist')));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(__dirname, 'dist', 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
