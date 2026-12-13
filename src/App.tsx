import React, { useState, useMemo, useEffect, useCallback } from 'react';
import { onAuthStateChanged, signInWithPopup, signOut, type User } from 'firebase/auth';
import {
  DimensionKey,
  Leader,
  LeaderCommunityStats,
  LeaderOverride,
  LeaderScores,
  UserRating,
} from './types';
import { INITIAL_LEADERS } from './data/leaders';
import {
  loadCustomLeaders,
  saveCustomLeader,
} from './utils/scoring';
import { auth, googleProvider } from './firebase';
import {
  castOrUpdateLeaderVote,
  ensureUserWallet,
  isFounderUser,
  publishFounderLeaderOverride,
  revertFounderLeaderOverride,
  subscribeToPublicLeaderData,
  subscribeToWalletAndVotes,
  type UserWallet,
} from './services/voteWalletService';
import { Navbar, NavTab } from './components/Navbar';
import { LeaderDetailModal } from './components/LeaderDetailModal';
import { ComparisonView } from './components/ComparisonView';
import { TierListView } from './components/TierListView';
import { AddLeaderModal } from './components/AddLeaderModal';
import { GiantsView } from './components/GiantsView';
import { CountryPortalView } from './components/CountryPortalView';
import { GlobalRankingsView } from './components/GlobalRankingsView';
import { MethodologyView } from './components/MethodologyView';
import { Swords } from 'lucide-react';

const ZOOM_STORAGE_KEY = 'historank_ui_zoom_v1';
const MIN_ZOOM = 70;
const MAX_ZOOM = 140;

export default function App() {
  const [activeTab, setActiveTab] = useState<NavTab>(() => {
    if (window.location.hash.startsWith('#country=')) return 'portals';
    if (window.location.hash === '#methodology') return 'methodology';
    return 'global';
  });
  const [activeCountry, setActiveCountry] = useState<string | null>(() => {
    const match = window.location.hash.match(/^#country=([a-z0-9-]+)$/);
    return match ? match[1] : null;
  });

  useEffect(() => {
    const onPopState = () => {
      const match = window.location.hash.match(/^#country=([a-z0-9-]+)$/);
      if (match) {
        setActiveCountry(match[1]);
        setActiveTab('portals');
      } else if (window.location.hash === '#methodology') {
        setActiveCountry(null);
        setActiveTab('methodology');
      } else {
        setActiveCountry(null);
      }
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const handleChangeCountry = (countryKey: string | null) => {
    setActiveCountry(countryKey);
    const targetHash = countryKey ? `#country=${countryKey}` : '#countries';
    if (window.location.hash !== targetHash) {
      window.history.pushState({ country: countryKey }, '', targetHash);
    }
  };

  const handleSelectNavTab = (tab: NavTab) => {
    if (tab === 'portals' && activeCountry !== null) {
      handleChangeCountry(null);
    } else if (tab !== 'portals' && window.location.hash.startsWith('#country=')) {
      window.history.pushState({}, '', `#${tab}`);
      setActiveCountry(null);
    }
    setActiveTab(tab);
  };

  const [leaders, setLeaders] = useState<Leader[]>(() => {
    const custom = loadCustomLeaders();
    return [...custom, ...INITIAL_LEADERS];
  });
  const [authUser, setAuthUser] = useState<User | null>(null);
  const [wallet, setWallet] = useState<UserWallet | null>(null);
  const [userRatings, setUserRatings] = useState<Record<string, UserRating>>({});
  const [leaderStatsMap, setLeaderStatsMap] = useState<Record<string, LeaderCommunityStats>>({});
  const [leaderOverridesMap, setLeaderOverridesMap] = useState<Record<string, LeaderOverride>>({});

  const [selectedLeader, setSelectedLeader] = useState<Leader | null>(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isSavingVote, setIsSavingVote] = useState(false);
  const [voteError, setVoteError] = useState<string | null>(null);

  useEffect(() => {
    const unsubPublic = subscribeToPublicLeaderData(
      (nextStats) => setLeaderStatsMap(nextStats),
      (nextOverrides) => setLeaderOverridesMap(nextOverrides)
    );
    return () => unsubPublic();
  }, []);

  useEffect(() => {
    let unsubFirestore: (() => void) | null = null;
    const unsubAuth = onAuthStateChanged(auth, async (user) => {
      if (unsubFirestore) {
        unsubFirestore();
        unsubFirestore = null;
      }
      setAuthUser(user);
      if (!user) {
        setWallet(null);
        setUserRatings({});
        return;
      }
      await ensureUserWallet(user);
      unsubFirestore = subscribeToWalletAndVotes(
        user.uid,
        (nextWallet) => setWallet(nextWallet),
        (nextRatings) => setUserRatings(nextRatings)
      );
    });
    return () => {
      unsubAuth();
      if (unsubFirestore) unsubFirestore();
    };
  }, []);

  const isFounder = isFounderUser(authUser);
  const isAuthenticated = Boolean(authUser);

  const [zoomPercent, setZoomPercent] = useState<number>(() => {
    try {
      const saved = Number(localStorage.getItem(ZOOM_STORAGE_KEY));
      if (saved >= MIN_ZOOM && saved <= MAX_ZOOM) return saved;
    } catch {
      // ignore storage errors
    }
    return 100;
  });

  useEffect(() => {
    document.documentElement.style.fontSize = `${zoomPercent}%`;
    try {
      localStorage.setItem(ZOOM_STORAGE_KEY, String(zoomPercent));
    } catch {
      // ignore storage errors
    }
  }, [zoomPercent]);

  const handleZoomIn = () => setZoomPercent((z) => Math.min(MAX_ZOOM, z + 10));
  const handleZoomOut = () => setZoomPercent((z) => Math.max(MIN_ZOOM, z - 10));
  const handleZoomReset = () => setZoomPercent(100);

  const [comparedLeaderIds, setComparedLeaderIds] = useState<string[]>([
    'caesar',
    'alexander-the-great',
    'napoleon',
  ]);

  const handleSignIn = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err: unknown) {
      const code = (err as { code?: string } | null)?.code;
      if (code === 'auth/popup-closed-by-user' || code === 'auth/cancelled-popup-request') {
        return;
      }
      setVoteError(err instanceof Error ? err.message : 'Unable to sign in with Google.');
    }
  };

  const handleSignOut = async () => {
    await signOut(auth);
  };

  const handleSaveRating = async (rating: UserRating) => {
    setVoteError(null);
    if (!authUser) {
      await handleSignIn();
      return;
    }

    setIsSavingVote(true);
    try {
      if (!wallet) {
        await ensureUserWallet(authUser);
      }
      await castOrUpdateLeaderVote(
        authUser.uid,
        wallet ?? {
          uid: authUser.uid,
          displayName: authUser.displayName || 'Historank Member',
          creditsPurchased: 0,
          votesUsed: 0,
        },
        rating.leaderId,
        rating.scores,
        rating.notes
      );
    } catch (err: unknown) {
      setVoteError(
        err instanceof Error ? err.message : 'Unable to save your vote right now.'
      );
    } finally {
      setIsSavingVote(false);
    }
  };

  const handleResetRating = async (leaderId: string) => {
    if (!authUser || !userRatings[leaderId]) return;
    const leaderObj = leaders.find((l) => l.id === leaderId);
    if (!leaderObj) return;
    setIsSavingVote(true);
    setVoteError(null);
    try {
      await castOrUpdateLeaderVote(
        authUser.uid,
        wallet ?? {
          uid: authUser.uid,
          displayName: authUser.displayName || 'Historank Member',
          creditsPurchased: 0,
          votesUsed: 0,
        },
        leaderId,
        leaderObj.defaultScores,
        ''
      );
    } catch (err: unknown) {
      setVoteError(
        err instanceof Error ? err.message : 'Unable to reset your vote.'
      );
    } finally {
      setIsSavingVote(false);
    }
  };

  const handleSaveOfficialOverride = async (
    leaderId: string,
    scores: LeaderScores,
    options?: {
      summary?: string;
      scoreRationales?: Partial<Record<DimensionKey, string>>;
    }
  ) => {
    if (!authUser || !isFounder) return;
    setVoteError(null);
    setIsSavingVote(true);
    try {
      await publishFounderLeaderOverride(authUser, leaderId, scores, options);
    } catch (err: unknown) {
      setVoteError(
        err instanceof Error ? err.message : 'Unable to publish official edit.'
      );
      throw err;
    } finally {
      setIsSavingVote(false);
    }
  };

  const handleRevertOfficialOverride = async (leaderId: string) => {
    if (!authUser || !isFounder) return;
    setVoteError(null);
    setIsSavingVote(true);
    try {
      await revertFounderLeaderOverride(authUser, leaderId);
    } catch (err: unknown) {
      setVoteError(
        err instanceof Error ? err.message : 'Unable to revert official edit.'
      );
      throw err;
    } finally {
      setIsSavingVote(false);
    }
  };

  const handleAddLeader = (newLeader: Leader) => {
    saveCustomLeader(newLeader);
    setLeaders((prev) => [newLeader, ...prev]);
    setSelectedLeader(newLeader);
  };

  const handleToggleCompare = (leader: Leader) => {
    setComparedLeaderIds((prev) => {
      if (prev.includes(leader.id)) {
        return prev.filter((id) => id !== leader.id);
      }
      if (prev.length >= 3) {
        return [...prev.slice(1), leader.id];
      }
      return [...prev, leader.id];
    });
  };

  const handleSelectDuelPreset = (ids: string[]) => {
    setComparedLeaderIds(ids);
    setActiveTab('compare');
  };

  const comparedLeaders = useMemo(() => {
    return comparedLeaderIds
      .map((id) => leaders.find((l) => l.id === id))
      .filter((l): l is Leader => Boolean(l));
  }, [comparedLeaderIds, leaders]);

  return (
    <div className="min-h-screen bg-stone-950 text-stone-100 flex flex-col font-sans selection:bg-amber-500/30 selection:text-amber-200">
      <Navbar
        activeTab={activeTab}
        onSelectTab={handleSelectNavTab}
        onOpenAddModal={() => setIsAddModalOpen(true)}
        comparedCount={comparedLeaderIds.length}
        leaders={leaders}
        userRatings={userRatings}
        leaderStatsMap={leaderStatsMap}
        leaderOverridesMap={leaderOverridesMap}
        onSelectLeader={(l) => setSelectedLeader(l)}
        showCountryBackButton={activeTab === 'portals' && activeCountry !== null}
        onBackFromCountry={() => {
          handleChangeCountry(null);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        zoomPercent={zoomPercent}
        minZoom={MIN_ZOOM}
        maxZoom={MAX_ZOOM}
        onZoomIn={handleZoomIn}
        onZoomOut={handleZoomOut}
        onZoomReset={handleZoomReset}
        isAuthenticated={isAuthenticated}
        userDisplayName={authUser?.displayName}
        isFounder={isFounder}
        onSignIn={handleSignIn}
        onSignOut={handleSignOut}
      />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8">
        {activeTab === 'global' && (
          <GlobalRankingsView
            leaders={leaders}
            userRatings={userRatings}
            leaderStatsMap={leaderStatsMap}
            leaderOverridesMap={leaderOverridesMap}
            comparedLeaders={comparedLeaders}
            onToggleCompare={handleToggleCompare}
            onSelectLeader={setSelectedLeader}
            onOpenMethodology={() => {
              setActiveTab('methodology');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {activeTab === 'portals' && (
          <CountryPortalView
            allLeaders={leaders}
            userRatings={userRatings}
            leaderStatsMap={leaderStatsMap}
            leaderOverridesMap={leaderOverridesMap}
            comparedLeaders={comparedLeaders}
            onToggleCompare={handleToggleCompare}
            onSelectLeader={setSelectedLeader}
            activeCountry={activeCountry}
            onChangeCountry={handleChangeCountry}
            onOpenGlobalRankings={() => {
              setActiveTab('global');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {activeTab === 'giants' && (
          <GiantsView
            allLeaders={leaders}
            comparedLeaders={comparedLeaders}
            onToggleCompare={handleToggleCompare}
            onSelectLeader={setSelectedLeader}
          />
        )}

        {activeTab === 'compare' && (
          <ComparisonView
            allLeaders={leaders}
            comparedLeaders={comparedLeaders}
            userRatings={userRatings}
            leaderStatsMap={leaderStatsMap}
            leaderOverridesMap={leaderOverridesMap}
            onRemoveLeader={(id) =>
              setComparedLeaderIds((prev) => prev.filter((i) => i !== id))
            }
            onAddLeader={(l) => {
              if (comparedLeaderIds.length < 3 && !comparedLeaderIds.includes(l.id)) {
                setComparedLeaderIds((prev) => [...prev, l.id]);
              }
            }}
            onSelectDuelPreset={handleSelectDuelPreset}
          />
        )}

        {activeTab === 'tierlist' && (
          <TierListView
            leaders={leaders}
            userRatings={userRatings}
            leaderStatsMap={leaderStatsMap}
            leaderOverridesMap={leaderOverridesMap}
            onSelectLeader={(l) => setSelectedLeader(l)}
          />
        )}

        {activeTab === 'methodology' && (
          <MethodologyView
            totalLeaders={leaders.length}
            onBackToRankings={() => {
              setActiveTab('global');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}
      </main>

      {comparedLeaderIds.length > 0 && activeTab !== 'compare' && (
        <div className="fixed bottom-4 right-4 z-40 flex items-center gap-3 p-2.5 pl-4 rounded-xl bg-stone-900 border border-amber-600/60 shadow-2xl backdrop-blur-md">
          <div className="flex items-center gap-2 text-xs font-semibold text-stone-200">
            <Swords className="w-4 h-4 text-amber-500" />
            <span>{comparedLeaderIds.length} Selected</span>
          </div>
          <button
            onClick={() => setActiveTab('compare')}
            className="px-3 py-1.5 bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold text-xs rounded-lg transition-colors"
          >
            Compare Now
          </button>
        </div>
      )}

      {selectedLeader && (
        <LeaderDetailModal
          leader={selectedLeader}
          userRating={userRatings[selectedLeader.id]}
          communityStats={leaderStatsMap[selectedLeader.id]}
          leaderOverride={leaderOverridesMap[selectedLeader.id]}
          onClose={() => {
            setSelectedLeader(null);
            setVoteError(null);
          }}
          onSaveRating={handleSaveRating}
          onResetRating={handleResetRating}
          onSaveOfficialOverride={handleSaveOfficialOverride}
          onRevertOfficialOverride={handleRevertOfficialOverride}
          isCompared={comparedLeaderIds.includes(selectedLeader.id)}
          onToggleCompare={handleToggleCompare}
          isAuthenticated={isAuthenticated}
          isFounder={isFounder}
          isSavingVote={isSavingVote}
          voteError={voteError}
          onSignIn={handleSignIn}
        />
      )}

      {isAddModalOpen && (
        <AddLeaderModal
          onClose={() => setIsAddModalOpen(false)}
          onAddLeader={handleAddLeader}
        />
      )}

      <footer className="border-t border-stone-800/80 bg-stone-950 mt-14 text-xs text-stone-500 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="font-cinzel font-bold text-stone-400 tracking-wider">
              HISTORANK
            </span>
            <span aria-hidden="true">·</span>
            <span>Historical Leadership & Statecraft Rating Archive</span>
          </div>

          <div className="flex items-center gap-3 text-stone-400">
            <button
              type="button"
              onClick={() => {
                setActiveTab('methodology');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="text-amber-400 hover:text-amber-300 underline underline-offset-2 transition-colors"
            >
              Methodology
            </button>
            <span aria-hidden="true">·</span>
            <span>6 Evaluation Dimensions</span>
            <span aria-hidden="true">·</span>
            <span>{leaders.length} Figures</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
