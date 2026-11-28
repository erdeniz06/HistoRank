import React, { useEffect, useState } from 'react';
import type { User } from 'firebase/auth';
import {
  CheckCircle2,
  CreditCard,
  Crown,
  Eye,
  ExternalLink,
  LogIn,
  LogOut,
  Minus,
  Plus,
  Receipt,
  ShieldCheck,
  Ticket,
  X,
} from 'lucide-react';
import type { UserWallet, VotePurchaseRecord } from '../services/voteWalletService';

interface PaymentConfig {
  stripeConfigured: boolean;
  previewSandboxEnabled: boolean;
  votesPerEuro: number;
  currency: string;
  minEuros: number;
  maxEuros: number;
}

interface VotePassModalProps {
  isOpen: boolean;
  onClose: () => void;
  user: User | null;
  wallet: UserWallet | null;
  isFounder: boolean;
  purchases: VotePurchaseRecord[];
  onSignIn: () => Promise<void>;
  onSignOut: () => Promise<void>;
  onPurchasePass: (euros: number) => Promise<{
    mode: 'stripe' | 'preview_sandbox';
    checkoutUrl?: string;
    sessionId?: string;
    creditsAdded?: number;
  }>;
  onVerifyStripeSession: (sessionId: string) => Promise<number>;
}

const PRESET_PASSES = [
  { euros: 1, votes: 10, label: 'Starter Pass', highlight: false },
  { euros: 2, votes: 20, label: 'Historian Pass', highlight: true },
  { euros: 5, votes: 50, label: 'Scholar Pass', highlight: false },
  { euros: 10, votes: 100, label: 'Archive Pass', highlight: false },
];

export const VotePassModal: React.FC<VotePassModalProps> = ({
  isOpen,
  onClose,
  user,
  wallet,
  isFounder,
  purchases,
  onSignIn,
  onSignOut,
  onPurchasePass,
  onVerifyStripeSession,
}) => {
  const [selectedEuros, setSelectedEuros] = useState<number>(1);
  const [paymentConfig, setPaymentConfig] = useState<PaymentConfig>({
    stripeConfigured: false,
    previewSandboxEnabled: true,
    votesPerEuro: 10,
    currency: 'EUR',
    minEuros: 1,
    maxEuros: 500,
  });
  const [isLoading, setIsLoading] = useState(false);
  const [isAuthLoading, setIsAuthLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [pendingStripe, setPendingStripe] = useState<{
    url: string;
    sessionId: string;
    euros: number;
  } | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    setErrorMsg(null);
    setSuccessMsg(null);
    fetch('/api/payments/config')
      .then((res) => (res.ok ? res.json() : null))
      .then((cfg) => {
        if (cfg && typeof cfg.votesPerEuro === 'number') {
          setPaymentConfig(cfg);
        }
      })
      .catch(() => {
        // Keep safe defaults
      });
  }, [isOpen]);

  if (!isOpen) return null;

  const creditsPurchased = wallet?.creditsPurchased ?? 0;
  const votesUsed = wallet?.votesUsed ?? 0;
  const remainingVotes = Math.max(0, creditsPurchased - votesUsed);
  const isSpectator = !isFounder && (!user || remainingVotes === 0);
  const previewVotes = selectedEuros * paymentConfig.votesPerEuro;

  const handleEuroChange = (next: number) => {
    const clamped = Math.max(
      paymentConfig.minEuros,
      Math.min(paymentConfig.maxEuros, Math.round(next) || 1)
    );
    setSelectedEuros(clamped);
    setErrorMsg(null);
    setSuccessMsg(null);
  };

  const handleSignInClick = async () => {
    setIsAuthLoading(true);
    setErrorMsg(null);
    try {
      await onSignIn();
    } catch (err: unknown) {
      setErrorMsg(
        err instanceof Error ? err.message : 'Could not complete Google sign-in.'
      );
    } finally {
      setIsAuthLoading(false);
    }
  };

  const handleCheckout = async () => {
    if (!user) {
      await handleSignInClick();
      return;
    }

    setIsLoading(true);
    setErrorMsg(null);
    setSuccessMsg(null);
    setPendingStripe(null);

    try {
      const result = await onPurchasePass(selectedEuros);
      if (result.mode === 'stripe' && result.checkoutUrl && result.sessionId) {
        setPendingStripe({
          url: result.checkoutUrl,
          sessionId: result.sessionId,
          euros: selectedEuros,
        });
      } else if (result.creditsAdded) {
        setSuccessMsg(
          `+${result.creditsAdded} vote credits unlocked for €${selectedEuros}! You can now rate historical figures.`
        );
      }
    } catch (err: unknown) {
      setErrorMsg(
        err instanceof Error ? err.message : 'Unable to process Vote Pass checkout.'
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleVerifyPendingStripe = async () => {
    if (!pendingStripe) return;
    setIsLoading(true);
    setErrorMsg(null);
    try {
      const added = await onVerifyStripeSession(pendingStripe.sessionId);
      setPendingStripe(null);
      setSuccessMsg(
        added > 0
          ? `Payment verified! +${added} vote credits added to your account.`
          : 'This payment has already been credited to your account.'
      );
    } catch (err: unknown) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : 'Payment has not completed yet. Finish checkout and try verifying again.'
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-md overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl rounded-2xl bg-stone-900 border border-stone-800 shadow-2xl overflow-hidden text-stone-100 my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-stone-800 bg-stone-950/70">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-amber-400">
              <Ticket className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-serif font-bold text-stone-100">
                Historank Vote Pass
              </h2>
              <p className="text-xs text-stone-400">
                €1 = 10 Vote Credits · €2 = 20 Votes · Rate unique historical figures
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-stone-400 hover:text-white hover:bg-stone-800 transition-colors"
            title="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-6 max-h-[82vh] overflow-y-auto">
          {/* Current Status Strip: Founder vs Spectator vs Active Voter */}
          <div
            className={`p-4 rounded-xl border flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
              isFounder
                ? 'bg-amber-950/25 border-amber-500/50'
                : isSpectator
                ? 'bg-stone-950/80 border-stone-800'
                : 'bg-emerald-950/25 border-emerald-700/40'
            }`}
          >
            <div className="flex items-start gap-3">
              <div
                className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${
                  isFounder
                    ? 'bg-amber-500/20 text-amber-400'
                    : isSpectator
                    ? 'bg-stone-800 text-stone-300'
                    : 'bg-emerald-500/20 text-emerald-400'
                }`}
              >
                {isFounder ? (
                  <Crown className="w-4 h-4" />
                ) : isSpectator ? (
                  <Eye className="w-4 h-4" />
                ) : (
                  <ShieldCheck className="w-4 h-4" />
                )}
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-bold text-stone-100">
                    {isFounder
                      ? 'Founder Access (Unlimited)'
                      : isSpectator
                      ? 'Spectator Mode (View-Only)'
                      : 'Active Voter'}
                  </span>
                  <span
                    className={`text-[11px] font-mono font-bold px-2 py-0.5 rounded ${
                      isFounder
                        ? 'bg-amber-500/20 text-amber-300'
                        : isSpectator
                        ? 'bg-stone-800 text-stone-300'
                        : 'bg-emerald-500/20 text-emerald-300'
                    }`}
                  >
                    {isFounder ? 'Unlimited' : `${remainingVotes} votes left`}
                  </span>
                </div>
                <p className="text-xs text-stone-400 mt-1">
                  {isFounder
                    ? `Automatic unlimited voting rights active for ${user?.email}. You have rated ${votesUsed} figure${votesUsed === 1 ? '' : 's'} so far.`
                    : isSpectator
                    ? 'You can browse all 1,100+ historical profiles and rankings freely. Purchase a Vote Pass (€1 = 10 figures) to cast ratings.'
                    : `You have ${remainingVotes} unused vote credits (${votesUsed} of ${creditsPurchased} used). Re-editing figures you already rated is free.`}
                </p>
              </div>
            </div>

            {user ? (
              <div className="flex items-center gap-2.5 shrink-0 self-end sm:self-center">
                <div className="text-right">
                  <div className="text-xs font-semibold text-stone-200 max-w-[140px] truncate">
                    {user.displayName || 'Signed In'}
                  </div>
                  <button
                    type="button"
                    onClick={() => void onSignOut()}
                    className="inline-flex items-center gap-1 text-[11px] text-stone-400 hover:text-stone-200 transition-colors"
                  >
                    <LogOut className="w-3 h-3" />
                    <span>Sign out</span>
                  </button>
                </div>
              </div>
            ) : (
              <button
                type="button"
                onClick={handleSignInClick}
                disabled={isAuthLoading}
                className="inline-flex items-center justify-center gap-2 px-3.5 py-2 rounded-lg bg-stone-100 hover:bg-white text-stone-950 font-bold text-xs transition-colors shrink-0 disabled:opacity-60"
              >
                <LogIn className="w-3.5 h-3.5" />
                <span>{isAuthLoading ? 'Signing in...' : 'Sign in with Google'}</span>
              </button>
            )}
          </div>

          {/* Preset Vote Packs */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-stone-400">
                Choose a Vote Pass (€1 = 10 Figures)
              </h3>
              <span className="text-xs font-mono text-amber-400">
                €0.10 per figure
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {PRESET_PASSES.map((pack) => {
                const active = selectedEuros === pack.euros;
                return (
                  <button
                    key={pack.euros}
                    type="button"
                    onClick={() => handleEuroChange(pack.euros)}
                    className={`relative p-3.5 rounded-xl border text-left transition-all ${
                      active
                        ? 'bg-amber-500/15 border-amber-500 shadow-lg shadow-amber-950/30'
                        : 'bg-stone-950/60 border-stone-800 hover:border-stone-700'
                    }`}
                  >
                    {pack.highlight && (
                      <span className="absolute -top-2 right-2 px-1.5 py-0.5 rounded bg-amber-500 text-stone-950 text-[10px] font-extrabold uppercase tracking-wider">
                        Popular
                      </span>
                    )}
                    <div className="text-xs text-stone-400 font-medium">
                      {pack.label}
                    </div>
                    <div className="text-xl font-extrabold font-mono text-stone-100 mt-1">
                      €{pack.euros}
                    </div>
                    <div className="text-xs font-semibold text-amber-400 mt-0.5">
                      {pack.votes} Votes
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Custom Euro Stepper */}
          <div className="p-4 rounded-xl bg-stone-950/60 border border-stone-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <label
                htmlFor="custom-euro-input"
                className="text-xs font-semibold text-stone-200 block"
              >
                Custom Euro Amount (€1 increments)
              </label>
              <p className="text-[11px] text-stone-400 mt-0.5">
                Every €1 unlocks 10 additional historical figures (€3 = 30, €4 = 40, etc.)
              </p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => handleEuroChange(selectedEuros - 1)}
                disabled={selectedEuros <= paymentConfig.minEuros}
                className="p-2 rounded-lg bg-stone-900 border border-stone-700 text-stone-200 hover:bg-stone-800 disabled:opacity-40"
                aria-label="Decrease euros"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <div className="flex items-center bg-stone-900 border border-stone-700 rounded-lg px-2.5 py-1.5">
                <span className="text-xs font-mono text-stone-400 mr-1">€</span>
                <input
                  id="custom-euro-input"
                  type="number"
                  min={paymentConfig.minEuros}
                  max={paymentConfig.maxEuros}
                  value={selectedEuros}
                  onChange={(e) => handleEuroChange(Number(e.target.value))}
                  className="w-14 bg-transparent text-sm font-mono font-bold text-stone-100 focus:outline-none text-center tabular-nums"
                />
              </div>
              <button
                type="button"
                onClick={() => handleEuroChange(selectedEuros + 1)}
                disabled={selectedEuros >= paymentConfig.maxEuros}
                className="p-2 rounded-lg bg-stone-900 border border-stone-700 text-stone-200 hover:bg-stone-800 disabled:opacity-40"
                aria-label="Increase euros"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
              <div className="ml-2 text-right min-w-[76px]">
                <div className="text-sm font-mono font-extrabold text-amber-400 tabular-nums">
                  +{previewVotes}
                </div>
                <div className="text-[10px] text-stone-400 uppercase">Votes</div>
              </div>
            </div>
          </div>

          {/* Feedback Alerts */}
          {errorMsg && (
            <div className="p-3 rounded-xl bg-rose-950/40 border border-rose-800/60 text-xs text-rose-300">
              {errorMsg}
            </div>
          )}

          {successMsg && (
            <div className="p-3 rounded-xl bg-emerald-950/40 border border-emerald-700/60 text-xs text-emerald-300 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>{successMsg}</span>
            </div>
          )}

          {/* Stripe Pending Checkout Helper */}
          {pendingStripe && (
            <div className="p-4 rounded-xl bg-amber-950/30 border border-amber-600/50 space-y-3">
              <div className="text-xs font-semibold text-amber-300">
                Stripe Checkout Ready — €{pendingStripe.euros} ({pendingStripe.euros * 10} Votes)
              </div>
              <p className="text-xs text-stone-300">
                Open the secure Stripe payment page below, complete your €{pendingStripe.euros} payment, then click verify if it doesn't return automatically.
              </p>
              <div className="flex flex-wrap items-center gap-2.5">
                <a
                  href={pendingStripe.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold text-xs transition-colors"
                >
                  <span>Continue to Stripe Checkout</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <button
                  type="button"
                  onClick={handleVerifyPendingStripe}
                  disabled={isLoading}
                  className="px-3.5 py-2 rounded-lg bg-stone-800 hover:bg-stone-700 text-stone-100 font-semibold text-xs transition-colors disabled:opacity-60"
                >
                  {isLoading ? 'Verifying...' : "I've Paid — Verify Credits"}
                </button>
              </div>
            </div>
          )}

          {/* Checkout CTA */}
          <div className="space-y-2">
            <button
              type="button"
              onClick={handleCheckout}
              disabled={isLoading || isAuthLoading}
              className="w-full flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-stone-950 font-extrabold text-sm transition-colors shadow-lg shadow-amber-950/30 disabled:opacity-60"
            >
              <CreditCard className="w-4 h-4" />
              <span>
                {!user
                  ? `Sign in with Google & Unlock ${previewVotes} Votes (€${selectedEuros})`
                  : isLoading
                  ? 'Processing Vote Pass...'
                  : paymentConfig.stripeConfigured
                  ? `Pay €${selectedEuros} for ${previewVotes} Votes`
                  : `Unlock ${previewVotes} Votes for €${selectedEuros} (Preview Pass)`}
              </span>
            </button>

            {!paymentConfig.stripeConfigured && (
              <p className="text-[11px] text-center text-stone-500">
                Preview sandbox mode is active until a Stripe secret key is configured on the server.
              </p>
            )}
          </div>

          {/* Purchase Ledger */}
          {user && purchases.length > 0 && (
            <div className="pt-4 border-t border-stone-800 space-y-2.5">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-stone-300">
                <Receipt className="w-3.5 h-3.5 text-amber-400" />
                <span>Your Vote Pass History</span>
              </div>
              <div className="space-y-1.5 max-h-36 overflow-y-auto pr-1">
                {purchases.map((p) => (
                  <div
                    key={p.purchaseId}
                    className="flex items-center justify-between px-3 py-2 rounded-lg bg-stone-950/70 border border-stone-800/80 text-xs"
                  >
                    <div className="flex items-center gap-2">
                      <span className="font-mono font-bold text-stone-200">
                        €{p.euros}
                      </span>
                      <span className="text-stone-400">→</span>
                      <span className="font-semibold text-amber-400">
                        +{p.creditsAdded} votes
                      </span>
                    </div>
                    <span className="text-[11px] text-stone-500">
                      {new Date(p.createdAtMs).toLocaleDateString()}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
