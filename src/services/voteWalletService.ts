import type { User } from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  onSnapshot,
  orderBy,
  query,
  runTransaction,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  writeBatch,
  type Timestamp,
} from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../firebase';
import type {
  DimensionKey,
  LeaderCommunityStats,
  LeaderOverride,
  LeaderScores,
  UserRating,
} from '../types';

export const FOUNDER_EMAIL = 'erdeniztaslicukur@gmail.com';

export function isFounderUser(user: User | null | undefined): boolean {
  if (!user || !user.email || !user.emailVerified) return false;
  return user.email.trim().toLowerCase() === FOUNDER_EMAIL;
}

export interface UserWallet {
  uid: string;
  displayName: string;
  photoURL?: string;
  creditsPurchased: number;
  votesUsed: number;
  lastPurchaseId?: string;
  lastVotedLeaderId?: string;
}

export interface VotePurchaseRecord {
  purchaseId: string;
  euros: number;
  creditsAdded: number;
  provider: 'stripe' | 'preview_sandbox';
  paymentRef: string;
  status: 'completed';
  createdAtMs: number;
}

function toMillis(ts: unknown): number {
  if (ts && typeof (ts as Timestamp).toMillis === 'function') {
    return (ts as Timestamp).toMillis();
  }
  return Date.now();
}

function clampScore(value: number): number {
  if (!Number.isFinite(value)) return 50;
  return Math.max(0, Math.min(100, Math.round(value)));
}

export async function ensureUserWallet(user: User): Promise<void> {
  const walletPath = `users/${user.uid}`;
  const walletRef = doc(db, 'users', user.uid);
  const safeName = (user.displayName || 'Historank Member').trim().slice(0, 120) || 'Historank Member';
  const safePhoto =
    user.photoURL && user.photoURL.startsWith('https://')
      ? user.photoURL.slice(0, 500)
      : undefined;

  try {
    const snap = await getDoc(walletRef);
    if (!snap.exists()) {
      await setDoc(walletRef, {
        uid: user.uid,
        displayName: safeName,
        ...(safePhoto ? { photoURL: safePhoto } : {}),
        creditsPurchased: 0,
        votesUsed: 0,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    } else {
      const existing = snap.data();
      if (
        existing.displayName !== safeName ||
        (safePhoto && existing.photoURL !== safePhoto)
      ) {
        await updateDoc(walletRef, {
          displayName: safeName,
          ...(safePhoto ? { photoURL: safePhoto } : {}),
          updatedAt: serverTimestamp(),
        });
      }
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, walletPath);
  }
}

export function subscribeToPublicLeaderData(
  onStats: (stats: Record<string, LeaderCommunityStats>) => void,
  onOverrides: (overrides: Record<string, LeaderOverride>) => void
): () => void {
  const statsPath = 'leader_stats';
  const overridesPath = 'leader_overrides';

  const statsQuery = query(
    collection(db, statsPath),
    where('voteCount', '>=', 0)
  );
  const unsubStats = onSnapshot(
    statsQuery,
    (snapshot) => {
      const map: Record<string, LeaderCommunityStats> = {};
      snapshot.forEach((docSnap) => {
        const d = docSnap.data();
        const leaderId = String(d.leaderId || docSnap.id);
        map[leaderId] = {
          leaderId,
          voteCount: Math.max(0, Math.round(Number(d.voteCount || 0))),
          sums: {
            military: Math.max(0, Math.round(Number(d.sumMilitary || 0))),
            economy: Math.max(0, Math.round(Number(d.sumEconomy || 0))),
            societal: Math.max(0, Math.round(Number(d.sumSocietal || 0))),
            diplomacy: Math.max(0, Math.round(Number(d.sumDiplomacy || 0))),
            leadership: Math.max(0, Math.round(Number(d.sumLeadership || 0))),
            legacy: Math.max(0, Math.round(Number(d.sumLegacy || 0))),
          },
          updatedAtMs: toMillis(d.updatedAt),
        };
      });
      onStats(map);
    },
    (error) => {
      handleFirestoreError(error, OperationType.LIST, statsPath);
    }
  );

  const overridesQuery = query(
    collection(db, overridesPath),
    where('updatedByEmail', '==', FOUNDER_EMAIL)
  );
  const unsubOverrides = onSnapshot(
    overridesQuery,
    (snapshot) => {
      const map: Record<string, LeaderOverride> = {};
      snapshot.forEach((docSnap) => {
        const d = docSnap.data();
        const leaderId = String(d.leaderId || docSnap.id);
        const rationales: Partial<Record<DimensionKey, string>> = {};
        if (typeof d.rationaleMilitary === 'string' && d.rationaleMilitary.trim()) {
          rationales.military = d.rationaleMilitary.trim();
        }
        if (typeof d.rationaleEconomy === 'string' && d.rationaleEconomy.trim()) {
          rationales.economy = d.rationaleEconomy.trim();
        }
        if (typeof d.rationaleSocietal === 'string' && d.rationaleSocietal.trim()) {
          rationales.societal = d.rationaleSocietal.trim();
        }
        if (typeof d.rationaleDiplomacy === 'string' && d.rationaleDiplomacy.trim()) {
          rationales.diplomacy = d.rationaleDiplomacy.trim();
        }
        if (typeof d.rationaleLeadership === 'string' && d.rationaleLeadership.trim()) {
          rationales.leadership = d.rationaleLeadership.trim();
        }
        if (typeof d.rationaleLegacy === 'string' && d.rationaleLegacy.trim()) {
          rationales.legacy = d.rationaleLegacy.trim();
        }

        map[leaderId] = {
          leaderId,
          scores: {
            military: clampScore(Number(d.military)),
            economy: clampScore(Number(d.economy)),
            societal: clampScore(Number(d.societal)),
            diplomacy: clampScore(Number(d.diplomacy)),
            leadership: clampScore(Number(d.leadership)),
            legacy: clampScore(Number(d.legacy)),
          },
          summary: typeof d.summary === 'string' && d.summary.trim() ? d.summary.trim() : undefined,
          scoreRationales: Object.keys(rationales).length > 0 ? rationales : undefined,
          updatedByEmail: String(d.updatedByEmail || FOUNDER_EMAIL),
          updatedAtMs: toMillis(d.updatedAt),
        };
      });
      onOverrides(map);
    },
    (error) => {
      handleFirestoreError(error, OperationType.LIST, overridesPath);
    }
  );

  return () => {
    unsubStats();
    unsubOverrides();
  };
}

export function subscribeToWalletAndVotes(
  uid: string,
  onWallet: (wallet: UserWallet | null) => void,
  onVotes: (ratings: Record<string, UserRating>) => void,
  onPurchases: (purchases: VotePurchaseRecord[]) => void
): () => void {
  const walletPath = `users/${uid}`;
  const votesPath = `users/${uid}/votes`;
  const purchasesPath = `users/${uid}/purchases`;

  const unsubWallet = onSnapshot(
    doc(db, 'users', uid),
    (snap) => {
      if (!snap.exists()) {
        onWallet(null);
        return;
      }
      const d = snap.data();
      onWallet({
        uid: String(d.uid || uid),
        displayName: String(d.displayName || 'Historank Member'),
        photoURL: typeof d.photoURL === 'string' ? d.photoURL : undefined,
        creditsPurchased: Number(d.creditsPurchased || 0),
        votesUsed: Number(d.votesUsed || 0),
        lastPurchaseId: typeof d.lastPurchaseId === 'string' ? d.lastPurchaseId : undefined,
        lastVotedLeaderId: typeof d.lastVotedLeaderId === 'string' ? d.lastVotedLeaderId : undefined,
      });
    },
    (error) => {
      handleFirestoreError(error, OperationType.GET, walletPath);
    }
  );

  const votesQuery = query(
    collection(db, 'users', uid, 'votes'),
    where('uid', '==', uid)
  );
  const unsubVotes = onSnapshot(
    votesQuery,
    (snapshot) => {
      const map: Record<string, UserRating> = {};
      snapshot.forEach((docSnap) => {
        const d = docSnap.data();
        const leaderId = String(d.leaderId || docSnap.id);
        map[leaderId] = {
          leaderId,
          scores: {
            military: clampScore(Number(d.military)),
            economy: clampScore(Number(d.economy)),
            societal: clampScore(Number(d.societal)),
            diplomacy: clampScore(Number(d.diplomacy)),
            leadership: clampScore(Number(d.leadership)),
            legacy: clampScore(Number(d.legacy)),
          },
          notes: typeof d.notes === 'string' && d.notes.length > 0 ? d.notes : undefined,
          updatedAt: toMillis(d.updatedAt),
        };
      });
      onVotes(map);
    },
    (error) => {
      handleFirestoreError(error, OperationType.LIST, votesPath);
    }
  );

  const purchasesQuery = query(
    collection(db, 'users', uid, 'purchases'),
    where('uid', '==', uid),
    orderBy('createdAt', 'desc')
  );
  const unsubPurchases = onSnapshot(
    purchasesQuery,
    (snapshot) => {
      const list: VotePurchaseRecord[] = [];
      snapshot.forEach((docSnap) => {
        const d = docSnap.data();
        list.push({
          purchaseId: String(d.purchaseId || docSnap.id),
          euros: Number(d.euros || 0),
          creditsAdded: Number(d.creditsAdded || 0),
          provider: d.provider === 'stripe' ? 'stripe' : 'preview_sandbox',
          paymentRef: String(d.paymentRef || ''),
          status: 'completed',
          createdAtMs: toMillis(d.createdAt),
        });
      });
      onPurchases(list);
    },
    (error) => {
      handleFirestoreError(error, OperationType.LIST, purchasesPath);
    }
  );

  return () => {
    unsubWallet();
    unsubVotes();
    unsubPurchases();
  };
}

export async function castOrUpdateLeaderVote(
  uid: string,
  wallet: UserWallet,
  leaderId: string,
  scores: LeaderScores,
  notes: string | undefined,
  _alreadyVoted: boolean,
  isFounder = false
): Promise<void> {
  const sanitizedNotes = notes ? notes.trim().slice(0, 1000) : '';
  const safeScores = {
    military: clampScore(scores.military),
    economy: clampScore(scores.economy),
    societal: clampScore(scores.societal),
    diplomacy: clampScore(scores.diplomacy),
    leadership: clampScore(scores.leadership),
    legacy: clampScore(scores.legacy),
  };

  const votePath = `users/${uid}/votes/${leaderId}`;
  const voteRef = doc(db, 'users', uid, 'votes', leaderId);
  const walletRef = doc(db, 'users', uid);
  const statsRef = doc(db, 'leader_stats', leaderId);

  try {
    await runTransaction(db, async (transaction) => {
      const [freshWalletSnap, existingVoteSnap, statsSnap] = await Promise.all([
        transaction.get(walletRef),
        transaction.get(voteRef),
        transaction.get(statsRef),
      ]);

      const freshCredits = freshWalletSnap.exists()
        ? Number(freshWalletSnap.data().creditsPurchased || 0)
        : wallet.creditsPurchased;
      const freshVotesUsed = freshWalletSnap.exists()
        ? Number(freshWalletSnap.data().votesUsed || 0)
        : wallet.votesUsed;

      if (!existingVoteSnap.exists()) {
        if (!isFounder && freshCredits - freshVotesUsed <= 0) {
          throw new Error('NO_VOTE_CREDITS');
        }

        transaction.set(voteRef, {
          uid,
          leaderId,
          ...safeScores,
          ...(sanitizedNotes ? { notes: sanitizedNotes } : {}),
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });

        transaction.update(walletRef, {
          votesUsed: freshVotesUsed + 1,
          lastVotedLeaderId: leaderId,
          updatedAt: serverTimestamp(),
        });

        if (!statsSnap.exists()) {
          transaction.set(statsRef, {
            leaderId,
            voteCount: 1,
            sumMilitary: safeScores.military,
            sumEconomy: safeScores.economy,
            sumSocietal: safeScores.societal,
            sumDiplomacy: safeScores.diplomacy,
            sumLeadership: safeScores.leadership,
            sumLegacy: safeScores.legacy,
            updatedAt: serverTimestamp(),
          });
        } else {
          const st = statsSnap.data();
          transaction.update(statsRef, {
            voteCount: Number(st.voteCount || 0) + 1,
            sumMilitary: Number(st.sumMilitary || 0) + safeScores.military,
            sumEconomy: Number(st.sumEconomy || 0) + safeScores.economy,
            sumSocietal: Number(st.sumSocietal || 0) + safeScores.societal,
            sumDiplomacy: Number(st.sumDiplomacy || 0) + safeScores.diplomacy,
            sumLeadership: Number(st.sumLeadership || 0) + safeScores.leadership,
            sumLegacy: Number(st.sumLegacy || 0) + safeScores.legacy,
            updatedAt: serverTimestamp(),
          });
        }
      } else {
        const oldVote = existingVoteSnap.data();
        const oldScores = {
          military: clampScore(Number(oldVote.military)),
          economy: clampScore(Number(oldVote.economy)),
          societal: clampScore(Number(oldVote.societal)),
          diplomacy: clampScore(Number(oldVote.diplomacy)),
          leadership: clampScore(Number(oldVote.leadership)),
          legacy: clampScore(Number(oldVote.legacy)),
        };

        transaction.update(voteRef, {
          ...safeScores,
          notes: sanitizedNotes,
          updatedAt: serverTimestamp(),
        });

        if (!statsSnap.exists()) {
          transaction.set(statsRef, {
            leaderId,
            voteCount: 1,
            sumMilitary: safeScores.military,
            sumEconomy: safeScores.economy,
            sumSocietal: safeScores.societal,
            sumDiplomacy: safeScores.diplomacy,
            sumLeadership: safeScores.leadership,
            sumLegacy: safeScores.legacy,
            updatedAt: serverTimestamp(),
          });
        } else {
          const st = statsSnap.data();
          transaction.update(statsRef, {
            voteCount: Number(st.voteCount || 1),
            sumMilitary: Math.max(0, Number(st.sumMilitary || 0) + (safeScores.military - oldScores.military)),
            sumEconomy: Math.max(0, Number(st.sumEconomy || 0) + (safeScores.economy - oldScores.economy)),
            sumSocietal: Math.max(0, Number(st.sumSocietal || 0) + (safeScores.societal - oldScores.societal)),
            sumDiplomacy: Math.max(0, Number(st.sumDiplomacy || 0) + (safeScores.diplomacy - oldScores.diplomacy)),
            sumLeadership: Math.max(0, Number(st.sumLeadership || 0) + (safeScores.leadership - oldScores.leadership)),
            sumLegacy: Math.max(0, Number(st.sumLegacy || 0) + (safeScores.legacy - oldScores.legacy)),
            updatedAt: serverTimestamp(),
          });
        }
      }
    });
  } catch (error) {
    if (error instanceof Error && error.message === 'NO_VOTE_CREDITS') {
      throw error;
    }
    handleFirestoreError(error, OperationType.WRITE, votePath);
  }
}

export async function publishFounderLeaderOverride(
  user: User,
  leaderId: string,
  scores: LeaderScores,
  options?: {
    summary?: string;
    scoreRationales?: Partial<Record<DimensionKey, string>>;
  }
): Promise<void> {
  if (!isFounderUser(user)) {
    throw new Error('Only the verified Founder account can publish official figure edits.');
  }

  const overridePath = `leader_overrides/${leaderId}`;
  const overrideRef = doc(db, 'leader_overrides', leaderId);
  const safeScores = {
    military: clampScore(scores.military),
    economy: clampScore(scores.economy),
    societal: clampScore(scores.societal),
    diplomacy: clampScore(scores.diplomacy),
    leadership: clampScore(scores.leadership),
    legacy: clampScore(scores.legacy),
  };

  const r = options?.scoreRationales || {};
  const optionalFields: Record<string, string> = {};
  if (options?.summary?.trim()) {
    optionalFields.summary = options.summary.trim().slice(0, 2000);
  }
  if (r.military?.trim()) optionalFields.rationaleMilitary = r.military.trim().slice(0, 600);
  if (r.economy?.trim()) optionalFields.rationaleEconomy = r.economy.trim().slice(0, 600);
  if (r.societal?.trim()) optionalFields.rationaleSocietal = r.societal.trim().slice(0, 600);
  if (r.diplomacy?.trim()) optionalFields.rationaleDiplomacy = r.diplomacy.trim().slice(0, 600);
  if (r.leadership?.trim()) optionalFields.rationaleLeadership = r.leadership.trim().slice(0, 600);
  if (r.legacy?.trim()) optionalFields.rationaleLegacy = r.legacy.trim().slice(0, 600);

  try {
    const snap = await getDoc(overrideRef);
    if (!snap.exists()) {
      await setDoc(overrideRef, {
        leaderId,
        ...safeScores,
        ...optionalFields,
        updatedByEmail: FOUNDER_EMAIL,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    } else {
      await updateDoc(overrideRef, {
        ...safeScores,
        ...optionalFields,
        updatedByEmail: FOUNDER_EMAIL,
        updatedAt: serverTimestamp(),
      });
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, overridePath);
  }
}

export async function revertFounderLeaderOverride(
  user: User,
  leaderId: string
): Promise<void> {
  if (!isFounderUser(user)) {
    throw new Error('Only the verified Founder account can revert official overrides.');
  }
  const overridePath = `leader_overrides/${leaderId}`;
  try {
    await deleteDoc(doc(db, 'leader_overrides', leaderId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, overridePath);
  }
}

export async function applyVotePassPurchase(
  uid: string,
  wallet: UserWallet,
  params: {
    purchaseId: string;
    euros: number;
    credits: number;
    provider: 'stripe' | 'preview_sandbox';
    paymentRef: string;
  }
): Promise<boolean> {
  const safePurchaseId = params.purchaseId.replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, 128);
  const purchasePath = `users/${uid}/purchases/${safePurchaseId}`;
  const purchaseRef = doc(db, 'users', uid, 'purchases', safePurchaseId);
  const walletRef = doc(db, 'users', uid);

  try {
    const [existingSnap, freshWalletSnap] = await Promise.all([
      getDoc(purchaseRef),
      getDoc(walletRef),
    ]);
    if (existingSnap.exists()) {
      return false; // Already applied idempotently
    }

    const freshCredits = freshWalletSnap.exists()
      ? Number(freshWalletSnap.data().creditsPurchased || 0)
      : wallet.creditsPurchased;

    const euros = Math.max(1, Math.min(500, Math.round(params.euros)));
    const creditsAdded = euros * 10;

    const batch = writeBatch(db);
    batch.set(purchaseRef, {
      uid,
      purchaseId: safePurchaseId,
      euros,
      creditsAdded,
      provider: params.provider,
      paymentRef: params.paymentRef.slice(0, 200),
      status: 'completed',
      createdAt: serverTimestamp(),
    });
    batch.update(walletRef, {
      creditsPurchased: freshCredits + creditsAdded,
      lastPurchaseId: safePurchaseId,
      updatedAt: serverTimestamp(),
    });
    await batch.commit();
    return true;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, purchasePath);
  }
}
