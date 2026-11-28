import type { User } from 'firebase/auth';
import {
  collection,
  doc,
  getDoc,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  writeBatch,
  type Timestamp,
} from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../firebase';
import type { LeaderScores, UserRating } from '../types';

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
  alreadyVoted: boolean,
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

  if (alreadyVoted) {
    try {
      await updateDoc(voteRef, {
        ...safeScores,
        notes: sanitizedNotes,
        updatedAt: serverTimestamp(),
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, votePath);
    }
    return;
  }

  try {
    const freshWalletSnap = await getDoc(walletRef);
    const freshCredits = freshWalletSnap.exists()
      ? Number(freshWalletSnap.data().creditsPurchased || 0)
      : wallet.creditsPurchased;
    const freshVotesUsed = freshWalletSnap.exists()
      ? Number(freshWalletSnap.data().votesUsed || 0)
      : wallet.votesUsed;

    if (!isFounder && freshCredits - freshVotesUsed <= 0) {
      throw new Error('NO_VOTE_CREDITS');
    }

    const batch = writeBatch(db);
    batch.set(voteRef, {
      uid,
      leaderId,
      ...safeScores,
      ...(sanitizedNotes ? { notes: sanitizedNotes } : {}),
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    batch.update(walletRef, {
      votesUsed: freshVotesUsed + 1,
      lastVotedLeaderId: leaderId,
      updatedAt: serverTimestamp(),
    });
    await batch.commit();
  } catch (error) {
    if (error instanceof Error && error.message === 'NO_VOTE_CREDITS') {
      throw error;
    }
    handleFirestoreError(error, OperationType.WRITE, votePath);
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
