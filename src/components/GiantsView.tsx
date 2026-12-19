import React, { useState, useMemo, useEffect, useRef } from 'react';
import { Leader, LeaderScores } from '../types';
import { DIMENSIONS } from '../data/leaders';
import {
  GIANTS_IDS,
  CommunityLeaderData,
  loadAllCommunityData,
  submitCommunityEntry,
  resetCommunityData,
} from '../utils/communityScoring';
import {
  calculateOverallScore,
  formatDimensionScore,
  formatOverallScore,
  formatTierBadge,
  getLeaderPopularityScore,
  getLeaderPopularityTier,
  getPopularityLeagueInfo,
  getTierForScore,
} from '../utils/scoring';
import { FlagIcon } from './FlagIcon';
import { LeaderPortrait } from './LeaderPortrait';
import { DimensionBreakdownPanel, HoverBreakdownPortal } from './DimensionBreakdown';
import {
  ArrowLeftRight,
  Flame,
  Search,
  Users,
  Vote,
  Sparkles,
  RotateCcw,
  Check,
  ChevronDown,
  ChevronUp,
  LayoutGrid,
  ListOrdered,
  Plus,
  X,
  AlertTriangle,
} from 'lucide-react';

interface GiantsViewProps {
  allLeaders: Leader[];
  comparedLeaders?: Leader[];
  onToggleCompare?: (leader: Leader) => void;
  onSelectLeader: (leader: Leader) => void;
}

function normalizeSearchText(str: string): string {
  return str
    .replace(/İ/g, 'i')
    .replace(/ı/g, 'i')
    .replace(/[łŁ]/g, 'l')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();
}

interface LeaderPickerProps {
  label: string;
  accent: 'amber' | 'cyan';
  selectedLeader: Leader;
  allLeaders: Leader[];
  giantIdSet: Set<string>;
  getScore: (leader: Leader) => number;
  onSelect: (leaderId: string) => void;
}

const LeaderPicker: React.FC<LeaderPickerProps> = ({
  label,
  accent,
  selectedLeader,
  allLeaders,
  giantIdSet,
  getScore,
  onSelect,
}) => {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 0);
    } else {
      setQuery('');
    }
  }, [open]);

  const results = useMemo(() => {
    const q = normalizeSearchText(query.trim());
    const pool = q
      ? allLeaders.filter((l) =>
          normalizeSearchText(`${l.name} ${l.originalName || ''} ${l.country} ${l.title} ${l.century}`).includes(q)
        )
      : allLeaders.filter((l) => giantIdSet.has(l.id));

    return [...pool]
      .sort((a, b) => {
        if (q) {
          const na = normalizeSearchText(a.name);
          const nb = normalizeSearchText(b.name);
          const ra = na === q ? 3 : na.startsWith(q) ? 2 : na.includes(q) ? 1 : 0;
          const rb = nb === q ? 3 : nb.startsWith(q) ? 2 : nb.includes(q) ? 1 : 0;
          if (rb !== ra) return rb - ra;
        }
        const aGiant = giantIdSet.has(a.id) ? 1 : 0;
        const bGiant = giantIdSet.has(b.id) ? 1 : 0;
        if (bGiant !== aGiant) return bGiant - aGiant;
        return getScore(b) - getScore(a);
      })
      .slice(0, 20);
  }, [query, allLeaders, giantIdSet, getScore]);

  const labelClass = accent === 'amber' ? 'text-amber-400' : 'text-cyan-400';
  const focusBorder = accent === 'amber' ? 'border-amber-500/50' : 'border-cyan-500/50';

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className={`w-full flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-stone-900/90 hover:bg-stone-800/90 border text-left transition-colors ${
          open ? focusBorder : 'border-stone-800'
        }`}
      >
        <div className="min-w-0">
          <span className={`block text-[10px] font-bold uppercase tracking-wider ${labelClass}`}>
            {label}
          </span>
          <span className="block text-xs font-semibold text-stone-100 truncate">
            {selectedLeader.name}
          </span>
        </div>
        <ChevronDown className={`w-4 h-4 text-stone-400 shrink-0 transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>

      {open && (
        <div className="absolute left-0 right-0 top-full mt-1.5 z-30 rounded-xl bg-stone-900 border border-stone-700 shadow-2xl overflow-hidden">
          <div className="p-2 border-b border-stone-800">
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-stone-500 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Escape') setOpen(false);
                }}
                placeholder="Search any leader..."
                className="w-full pl-8 pr-7 py-1.5 text-xs bg-stone-950 border border-stone-800 rounded-lg text-stone-200 placeholder:text-stone-500 focus:outline-none focus:border-amber-500/60"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-stone-500 hover:text-stone-200"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

          <div className="max-h-60 overflow-y-auto divide-y divide-stone-800/60">
            {results.length === 0 ? (
              <div className="px-3 py-4 text-center text-xs text-stone-500">
                No leaders found for &ldquo;{query}&rdquo;.
              </div>
            ) : (
              results.map((leader) => {
                const isSelected = leader.id === selectedLeader.id;
                const score = getScore(leader);
                return (
                  <button
                    key={leader.id}
                    type="button"
                    onClick={() => {
                      onSelect(leader.id);
                      setOpen(false);
                    }}
                    className={`w-full flex items-center justify-between gap-2 px-3 py-2 text-left transition-colors ${
                      isSelected ? 'bg-stone-800/90' : 'hover:bg-stone-800/60'
                    }`}
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <LeaderPortrait leader={leader} size="xs" zoomable={false} />
                      <div className="min-w-0">
                        <div className="text-xs font-semibold text-stone-100 truncate">
                          {leader.name}
                        </div>
                        <div className="text-[10px] text-stone-400 truncate flex items-center gap-1">
                          <FlagIcon
                            flag={leader.flag}
                            countryCode={leader.countryCode}
                            category={leader.category}
                            size="xs"
                          />
                          <span>{leader.country}</span>
                          {giantIdSet.has(leader.id) && (
                            <span className="text-amber-500/80">· Giant</span>
                          )}
                        </div>
                      </div>
                    </div>
                    <span className={`text-xs font-mono font-bold tabular-nums shrink-0 ${labelClass}`}>
                      {formatOverallScore(score)}
                    </span>
                  </button>
                );
              })
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export const GiantsView: React.FC<GiantsViewProps> = ({
  allLeaders,
  comparedLeaders = [],
  onToggleCompare,
  onSelectLeader,
}) => {
  // Filter only the designated heavyweight Giants
  const giants = allLeaders.filter((l) => GIANTS_IDS.includes(l.id));

  // Community data state
  const [communityData, setCommunityData] = useState<Record<string, CommunityLeaderData>>(
    () => loadAllCommunityData()
  );

  // Parallel 1st vs 2nd Leader comparison state (persisted to localStorage)
  const VS_STORAGE_KEY = 'historank_giants_vs_v1';
  const [vsLeader1Id, setVsLeader1Id] = useState<string>(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(VS_STORAGE_KEY) || '{}');
      if (typeof saved?.leader1Id === 'string' && allLeaders.some((l) => l.id === saved.leader1Id)) {
        return saved.leader1Id;
      }
    } catch {
      // ignore storage errors
    }
    return 'octavius';
  });
  const [vsLeader2Id, setVsLeader2Id] = useState<string>(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(VS_STORAGE_KEY) || '{}');
      if (typeof saved?.leader2Id === 'string' && allLeaders.some((l) => l.id === saved.leader2Id)) {
        return saved.leader2Id;
      }
    } catch {
      // ignore storage errors
    }
    return 'akbar';
  });
  const vsPanelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try {
      localStorage.setItem(
        VS_STORAGE_KEY,
        JSON.stringify({ leader1Id: vsLeader1Id, leader2Id: vsLeader2Id })
      );
    } catch {
      // ignore storage errors
    }
  }, [vsLeader1Id, vsLeader2Id]);

  const giantIdSet = useMemo(() => new Set(GIANTS_IDS), []);

  // Quick voting modal state
  const [votingLeader, setVotingLeader] = useState<Leader | null>(null);
  const [votingScores, setVotingScores] = useState<LeaderScores | null>(null);
  const [voterName, setVoterName] = useState<string>('');
  const [successNotice, setSuccessNotice] = useState<string | null>(null);
  const [eraBand, setEraBand] = useState<'all' | 'ancient' | 'medieval' | 'early-modern' | 'modern'>('all');
  const [countryFilter, setCountryFilter] = useState<string>('all');
  const [viewMode, setViewMode] = useState<'table' | 'cards'>('table');
  const [hoveredRow, setHoveredRow] = useState<{
    leader: Leader;
    scores: LeaderScores;
    overall: number;
    rect: DOMRect;
  } | null>(null);
  const [expandedRowIds, setExpandedRowIds] = useState<Set<string>>(() => new Set());

  const comparedIdSet = useMemo(
    () => new Set(comparedLeaders.map((c) => c.id)),
    [comparedLeaders]
  );

  useEffect(() => {
    setHoveredRow(null);
  }, [eraBand, countryFilter, viewMode]);

  useEffect(() => {
    const clearHover = () => setHoveredRow(null);
    window.addEventListener('scroll', clearHover, true);
    return () => window.removeEventListener('scroll', clearHover, true);
  }, []);

  const toggleExpandedRow = (leaderId: string) => {
    setExpandedRowIds((prev) => {
      const next = new Set(prev);
      if (next.has(leaderId)) {
        next.delete(leaderId);
      } else {
        next.add(leaderId);
        setHoveredRow((curr) => (curr?.leader.id === leaderId ? null : curr));
      }
      return next;
    });
  };

  const giantCountries = useMemo(() => {
    const map = new Map<string, { key: string; flag: string; label: string }>();
    for (const g of giants) {
      if (!map.has(g.category)) {
        map.set(g.category, { key: g.category, flag: g.flag, label: g.country });
      }
    }
    return Array.from(map.values()).sort((a, b) => a.label.localeCompare(b.label));
  }, [giants]);

  // Helper to get effective live community scores
  const getLeaderLiveScores = (leader: Leader): { scores: LeaderScores; entryCount: number; lastUpdated: number } => {
    const data = communityData[leader.id];
    if (data && data.entryCount > 0) {
      return {
        scores: data.scores,
        entryCount: data.entryCount,
        lastUpdated: data.lastUpdated,
      };
    }
    return {
      scores: leader.defaultScores,
      entryCount: 0,
      lastUpdated: 0,
    };
  };

  const matchesEraBand = (leader: Leader) => {
    if (eraBand === 'all') return true;
    if (eraBand === 'ancient') return leader.era === 'ancient';
    if (eraBand === 'medieval') return leader.era === 'early-medieval' || leader.era === 'medieval';
    if (eraBand === 'early-modern') return leader.era === 'early-modern' || leader.era === '19th';
    return leader.era === '20th' || leader.era === '21st';
  };

  // Sort giants by live crowdsourced overall score (tiebreak by global fame)
  const sortedGiants = [...giants]
    .filter(matchesEraBand)
    .filter((l) => countryFilter === 'all' || l.category === countryFilter)
    .sort((a, b) => {
      const scoreA = calculateOverallScore(getLeaderLiveScores(a).scores);
      const scoreB = calculateOverallScore(getLeaderLiveScores(b).scores);
      if (scoreB !== scoreA) return scoreB - scoreA;
      return getLeaderPopularityScore(b) - getLeaderPopularityScore(a);
    });

  // Open Vote modal
  const handleOpenVote = (leader: Leader) => {
    const current = getLeaderLiveScores(leader);
    setVotingLeader(leader);
    setVotingScores({ ...current.scores });
  };

  // Submit Vote / Entry
  const handleSubmitEntry = (e: React.FormEvent) => {
    e.preventDefault();
    if (!votingLeader || !votingScores) return;

    const updated = submitCommunityEntry(
      votingLeader.id,
      votingLeader.defaultScores,
      votingScores,
      voterName.trim() || 'Historian'
    );

    setCommunityData((prev) => ({
      ...prev,
      [votingLeader.id]: updated,
    }));

    const isFirst = updated.entryCount === 1;
    setSuccessNotice(
      isFirst
        ? `🔥 First entry submitted for ${votingLeader.name} and immediately set as the new live average!`
        : `✓ New entry recorded for ${votingLeader.name}; community average updated (Entry #${updated.entryCount})!`
    );

    setVotingLeader(null);
    setVotingScores(null);
    setTimeout(() => setSuccessNotice(null), 4000);
  };

  // Reset all community entries back to initial symbolic baseline
  const handleResetAll = () => {
    if (window.confirm('Reset all community ratings and return to the symbolic historical baseline scores?')) {
      resetCommunityData();
      setCommunityData({});
      setSuccessNotice('All ratings have been reset to the symbolic historical baseline.');
      setTimeout(() => setSuccessNotice(null), 3000);
    }
  };

  const vsLeader1 = allLeaders.find((l) => l.id === vsLeader1Id) || giants[0];
  const vsLeader2 = allLeaders.find((l) => l.id === vsLeader2Id) || giants[1] || giants[0];
  const vsData1 = getLeaderLiveScores(vsLeader1);
  const vsData2 = getLeaderLiveScores(vsLeader2);
  const vsOverall1 = calculateOverallScore(vsData1.scores);
  const vsOverall2 = calculateOverallScore(vsData2.scores);
  const vsTier1 = getTierForScore(vsOverall1);
  const vsTier2 = getTierForScore(vsOverall2);
  const vsDiff = vsOverall1 - vsOverall2;

  const getLeaderOverall = (leader: Leader) =>
    calculateOverallScore(getLeaderLiveScores(leader).scores);

  const handleAssignVsSlot = (slot: 1 | 2, leaderId: string) => {
    if (slot === 1) {
      setVsLeader1Id(leaderId);
    } else {
      setVsLeader2Id(leaderId);
    }
    vsPanelRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="space-y-8">
      {/* Hero Marquee for GIANTS */}
      <div className="relative rounded-3xl p-6 sm:p-8 bg-gradient-to-br from-stone-900 via-stone-900 to-amber-950/30 border border-amber-600/30 shadow-2xl overflow-hidden">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-semibold">
              <Flame className="w-3.5 h-3.5 fill-amber-500" />
              <span>League of Giants · Sovereign Heads of State & Global Icons</span>
            </div>

            <h1 className="text-3xl sm:text-4xl font-serif font-extrabold text-stone-100 tracking-tight">
              History’s Highest-Stature Sovereign Rulers
            </h1>

            <p className="text-xs sm:text-sm text-stone-300 leading-relaxed">
              Entry here requires passing a dual bar: <strong className="text-emerald-400 font-semibold">Supreme Sovereign State Authority</strong> (emperors, monarchs, presidents, and prime ministers—never ministers or local officials) plus <strong className="text-amber-400 font-semibold">Global Historical Recognition</strong>.
              Cabinet ministers, generals, and thinkers are evaluated separately in the Tier List.
            </p>
          </div>

          {/* Quick Stats & Reset Action */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 shrink-0">
            <button
              onClick={handleResetAll}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-stone-950/80 hover:bg-stone-900 border border-stone-800 text-stone-400 hover:text-stone-200 text-xs transition-colors"
              title="Reset to symbolic baseline scores"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Scores</span>
            </button>
          </div>
        </div>

        {/* Success Alert Banner */}
        {successNotice && (
          <div className="relative z-10 mt-4 p-3 rounded-xl bg-amber-500/15 border border-amber-500/40 text-amber-200 text-xs font-medium flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-amber-400 shrink-0" />
            <span>{successNotice}</span>
          </div>
        )}
      </div>

      {/* PARALLEL 1ST LEADER VS 2ND LEADER COMPARISON */}
      <div
        ref={vsPanelRef}
        className="scroll-mt-20 p-5 sm:p-6 rounded-3xl bg-stone-900 border border-stone-800 space-y-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-stone-800">
          <div>
            <h2 className="text-lg sm:text-xl font-serif font-bold text-stone-100">
              1st Leader vs 2nd Leader
            </h2>
            <p className="text-xs text-stone-400">
              Pick any two leaders to compare their scores side by side.
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              setVsLeader1Id(vsLeader2.id);
              setVsLeader2Id(vsLeader1.id);
            }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-stone-800 hover:bg-stone-700 text-stone-200 text-xs font-medium transition-colors"
            title="Swap 1st and 2nd Leader"
          >
            <ArrowLeftRight className="w-3.5 h-3.5 text-amber-400" />
            <span>Swap</span>
          </button>
        </div>

        {/* Parallel Selector + Profile Header */}
        <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] gap-4 items-stretch">
          {/* 1st Leader */}
          <div className="p-4 rounded-2xl bg-stone-950/80 border border-amber-500/35 space-y-3">
            <LeaderPicker
              label="1st Leader"
              accent="amber"
              selectedLeader={vsLeader1}
              allLeaders={allLeaders}
              giantIdSet={giantIdSet}
              getScore={getLeaderOverall}
              onSelect={setVsLeader1Id}
            />
            <div
              onClick={() => onSelectLeader(vsLeader1)}
              className="flex items-center gap-3 cursor-pointer group"
            >
              <LeaderPortrait leader={vsLeader1} size="md" className="border-amber-500/50 shrink-0" />
              <div className="min-w-0 flex-1">
                <div className="text-sm sm:text-base font-bold text-stone-100 group-hover:text-amber-400 transition-colors truncate">
                  {vsLeader1.name}
                </div>
                <div className="text-xs text-stone-400 flex items-center gap-1.5 truncate mt-0.5">
                  <FlagIcon
                    flag={vsLeader1.flag}
                    countryCode={vsLeader1.countryCode}
                    category={vsLeader1.category}
                    size="xs"
                  />
                  <span className="truncate">{vsLeader1.country} · {vsLeader1.century}</span>
                </div>
                <div className="flex items-center gap-2 mt-1.5">
                  <span className="text-2xl font-mono font-black text-amber-400 tabular-nums">
                    {formatOverallScore(vsOverall1)}
                  </span>
                  <span
                    className="text-[10px] font-extrabold uppercase tracking-wider px-1.5 py-0.5 rounded border"
                    style={{
                      color: vsTier1.color,
                      backgroundColor: vsTier1.bgColor,
                      borderColor: vsTier1.borderColor,
                    }}
                  >
                    {formatTierBadge(vsTier1.tier)}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Center VS Divider */}
          <div className="flex md:flex-col items-center justify-center gap-2 py-1 md:px-2">
            <span className="font-cinzel text-xl sm:text-2xl font-black text-stone-500 tracking-widest">
              VS
            </span>
          </div>

          {/* 2nd Leader */}
          <div className="p-4 rounded-2xl bg-stone-950/80 border border-cyan-500/35 space-y-3">
            <LeaderPicker
              label="2nd Leader"
              accent="cyan"
              selectedLeader={vsLeader2}
              allLeaders={allLeaders}
              giantIdSet={giantIdSet}
              getScore={getLeaderOverall}
              onSelect={setVsLeader2Id}
            />
            <div
              onClick={() => onSelectLeader(vsLeader2)}
              className="flex items-center gap-3 cursor-pointer group"
            >
              <LeaderPortrait leader={vsLeader2} size="md" className="border-cyan-500/50 shrink-0" />
              <div className="min-w-0 flex-1">
                <div className="text-sm sm:text-base font-bold text-stone-100 group-hover:text-cyan-400 transition-colors truncate">
                  {vsLeader2.name}
                </div>
                <div className="text-xs text-stone-400 flex items-center gap-1.5 truncate mt-0.5">
                  <FlagIcon
                    flag={vsLeader2.flag}
                    countryCode={vsLeader2.countryCode}
                    category={vsLeader2.category}
                    size="xs"
                  />
                  <span className="truncate">{vsLeader2.country} · {vsLeader2.century}</span>
                </div>
                <div className="flex items-center gap-2 mt-1.5">
                  <span className="text-2xl font-mono font-black text-cyan-400 tabular-nums">
                    {formatOverallScore(vsOverall2)}
                  </span>
                  <span
                    className="text-[10px] font-extrabold uppercase tracking-wider px-1.5 py-0.5 rounded border"
                    style={{
                      color: vsTier2.color,
                      backgroundColor: vsTier2.bgColor,
                      borderColor: vsTier2.borderColor,
                    }}
                  >
                    {formatTierBadge(vsTier2.tier)}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Parallel 6-Dimension Comparison Rows */}
        <div className="space-y-2">
          {DIMENSIONS.map((dim) => {
            const v1 = vsData1.scores[dim.key];
            const v2 = vsData2.scores[dim.key];
            const diff = v1 - v2;

            return (
              <div
                key={dim.key}
                className="grid grid-cols-[3rem_1fr_3rem] sm:grid-cols-[3.5rem_1fr_3.5rem] items-center gap-3 px-3 py-2 rounded-xl bg-stone-950/60 border border-stone-800/70"
              >
                <span
                  className={`text-sm font-mono font-extrabold tabular-nums text-left ${
                    diff > 0 ? 'text-amber-400' : 'text-stone-400'
                  }`}
                >
                  {formatDimensionScore(v1)}
                </span>

                <div className="space-y-1">
                  <div className="flex items-center justify-center gap-2 text-[11px]">
                    <span className="font-medium text-stone-300">{dim.shortLabel}</span>
                    {diff !== 0 && (
                      <span
                        className={`font-mono text-[10px] font-bold ${
                          diff > 0 ? 'text-amber-400' : 'text-cyan-400'
                        }`}
                      >
                        ({diff > 0 ? `+${diff}` : `${diff}`})
                      </span>
                    )}
                  </div>
                  <div className="grid grid-cols-2 gap-1 h-1.5">
                    <div className="bg-stone-800 rounded-l-full overflow-hidden flex justify-end">
                      <div
                        className="h-full bg-amber-500 rounded-l-full transition-all duration-300"
                        style={{ width: `${Math.min(100, Math.max(0, v1))}%` }}
                      />
                    </div>
                    <div className="bg-stone-800 rounded-r-full overflow-hidden flex justify-start">
                      <div
                        className="h-full bg-cyan-500 rounded-r-full transition-all duration-300"
                        style={{ width: `${Math.min(100, Math.max(0, v2))}%` }}
                      />
                    </div>
                  </div>
                </div>

                <span
                  className={`text-sm font-mono font-extrabold tabular-nums text-right ${
                    diff < 0 ? 'text-cyan-400' : 'text-stone-400'
                  }`}
                >
                  {formatDimensionScore(v2)}
                </span>
              </div>
            );
          })}

          {/* Overall Average Parallel Row */}
          <div className="grid grid-cols-[3rem_1fr_3rem] sm:grid-cols-[3.5rem_1fr_3.5rem] items-center gap-3 px-3 py-2.5 rounded-xl bg-stone-950 border border-stone-700/80">
            <span
              className={`text-base font-mono font-black tabular-nums text-left ${
                vsDiff > 0 ? 'text-amber-400' : 'text-stone-300'
              }`}
            >
              {formatOverallScore(vsOverall1)}
            </span>
            <div className="text-center text-xs font-semibold text-stone-200">
              Overall Average{' '}
              {Math.abs(vsDiff) < 0.05 ? (
                <span className="text-stone-400 font-mono text-[11px]">(Tie)</span>
              ) : (
                <span
                  className={`font-mono text-[11px] font-bold ${
                    vsDiff > 0 ? 'text-amber-400' : 'text-cyan-400'
                  }`}
                >
                  ({vsDiff > 0 ? `${vsLeader1.name.split(' ')[0]} +${vsDiff.toFixed(1)}` : `${vsLeader2.name.split(' ')[0]} +${Math.abs(vsDiff).toFixed(1)}`})
                </span>
              )}
            </div>
            <span
              className={`text-base font-mono font-black tabular-nums text-right ${
                vsDiff < 0 ? 'text-cyan-400' : 'text-stone-300'
              }`}
            >
              {formatOverallScore(vsOverall2)}
            </span>
          </div>
        </div>
      </div>

      {/* LEAGUE OF GIANTS LEADERBOARD */}
      <div className="space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-serif font-bold text-stone-100">
              League of Giants Leaderboard
            </h2>
            <p className="text-xs text-stone-400 mt-0.5">
              Strictly world-famous sovereign Heads of State & Rulers ({giants.length} titans). First community entry sets the live average immediately.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            <div className="flex items-center gap-2 bg-stone-950 border border-stone-800 rounded-lg pl-2.5 pr-1 py-1">
              <FlagIcon
                flag={countryFilter === 'all' ? '🌐' : giantCountries.find((c) => c.key === countryFilter)?.flag}
                category={countryFilter}
                size="sm"
              />
              <select
                value={countryFilter}
                onChange={(e) => setCountryFilter(e.target.value)}
                className="px-1.5 py-0.5 text-xs bg-stone-950 text-stone-200 focus:outline-none"
              >
                <option value="all">🌐 All Countries</option>
                {giantCountries.map((c) => (
                  <option key={c.key} value={c.key}>
                    {c.flag} {c.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex flex-wrap items-center gap-1 p-1 bg-stone-950 rounded-lg border border-stone-800 text-xs">
              {[
                { key: 'all', label: 'All Eras' },
                { key: 'ancient', label: 'Ancient' },
                { key: 'medieval', label: 'Medieval' },
                { key: 'early-modern', label: '16th–19th c.' },
                { key: 'modern', label: '20th–21st c.' },
              ].map((item) => (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => setEraBand(item.key as any)}
                  className={`px-2.5 py-1 rounded-md font-medium transition-colors ${
                    eraBand === item.key ? 'bg-amber-500 text-stone-950 font-semibold' : 'text-stone-400 hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-1 p-1 bg-stone-950 rounded-lg border border-stone-800 text-xs">
              <button
                type="button"
                onClick={() => setViewMode('table')}
                className={`flex items-center gap-1 px-2.5 py-1 rounded-md font-medium transition-colors ${
                  viewMode === 'table' ? 'bg-stone-700 text-white font-semibold' : 'text-stone-400 hover:text-white'
                }`}
              >
                <ListOrdered className="w-3.5 h-3.5" />
                <span>Rows</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('cards')}
                className={`flex items-center gap-1 px-2.5 py-1 rounded-md font-medium transition-colors ${
                  viewMode === 'cards' ? 'bg-stone-700 text-white font-semibold' : 'text-stone-400 hover:text-white'
                }`}
              >
                <LayoutGrid className="w-3.5 h-3.5" />
                <span>Cards</span>
              </button>
            </div>

            <span className="text-xs text-stone-500 font-mono">
              {sortedGiants.length} Giants
            </span>
          </div>
        </div>

        {viewMode === 'table' ? (
          <div className="rounded-2xl bg-stone-900 border border-stone-800 overflow-hidden">
            <div className="px-4 py-1.5 bg-stone-950/90 border-b border-stone-800/80 text-[11px] text-stone-400 flex flex-wrap items-center justify-between gap-2">
              <span>Hover any row (desktop) or tap chevron (mobile) for 6-dimension breakdown</span>
              <span className="text-amber-400/90 font-mono text-[10px]">
                Click row to open detail page
              </span>
            </div>
            <div className="overflow-x-auto visible-h-scroll">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-stone-800 bg-stone-950/70 text-[11px] uppercase tracking-wider text-stone-400">
                    <th className="py-3 pl-4 pr-2 w-14 whitespace-nowrap">Rank</th>
                    <th className="py-3 px-3 whitespace-nowrap">Sovereign & Title</th>
                    <th className="py-3 px-3 text-center whitespace-nowrap">Overall Avg</th>
                    <th className="py-3 pl-2 pr-4 text-right whitespace-nowrap">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-800/70 text-xs">
                  {sortedGiants.map((leader, index) => {
                    const { scores, entryCount } = getLeaderLiveScores(leader);
                    const overall = calculateOverallScore(scores);
                    const tier = getTierForScore(overall);
                    const isFirstEntry = entryCount === 1;
                    const popScore = getLeaderPopularityScore(leader);
                    const popLeague = getPopularityLeagueInfo(getLeaderPopularityTier(leader));
                    const isCompared = comparedIdSet.has(leader.id);
                    const isExpanded = expandedRowIds.has(leader.id);

                    return (
                      <React.Fragment key={leader.id}>
                        <tr
                          onClick={() => onSelectLeader(leader)}
                          onMouseEnter={(e) => {
                            if (
                              typeof window !== 'undefined' &&
                              window.matchMedia('(hover: hover)').matches &&
                              !expandedRowIds.has(leader.id)
                            ) {
                              setHoveredRow({
                                leader,
                                scores,
                                overall,
                                rect: e.currentTarget.getBoundingClientRect(),
                              });
                            }
                          }}
                          onMouseLeave={() => {
                            setHoveredRow((prev) => (prev?.leader.id === leader.id ? null : prev));
                          }}
                          className="group hover:bg-stone-800/50 transition-colors cursor-pointer"
                        >
                          <td className="py-3 pl-4 pr-2 font-mono font-extrabold">
                            <span
                              className={`inline-flex items-center justify-center w-8 h-7 rounded-lg text-xs ${
                                index === 0
                                  ? 'bg-amber-500 text-stone-950'
                                  : index === 1
                                  ? 'bg-stone-300 text-stone-950'
                                  : index === 2
                                  ? 'bg-amber-700 text-stone-100'
                                  : 'text-stone-400 bg-stone-950 border border-stone-800'
                              }`}
                            >
                              #{index + 1}
                            </span>
                          </td>

                          <td className="py-3 px-3">
                            <div className="flex items-center gap-3 min-w-0">
                              <LeaderPortrait
                                leader={leader}
                                size="sm"
                                className="shrink-0"
                              />
                              <div className="min-w-0">
                                <div className="font-bold text-stone-100 group-hover:text-amber-400 transition-colors truncate max-w-[210px] sm:max-w-[300px]">
                                  {leader.name}
                                </div>
                                <div className="text-[11px] text-stone-400 truncate max-w-[210px] sm:max-w-[320px]">
                                  {leader.title}
                                </div>
                                <div className="flex items-center flex-wrap gap-2 mt-0.5 text-[10px]">
                                  <span className="inline-flex items-center gap-1 text-stone-300">
                                    <FlagIcon
                                      flag={leader.flag}
                                      countryCode={leader.countryCode}
                                      category={leader.category}
                                      size="xs"
                                      title={leader.country}
                                    />
                                    <span>{leader.country} · {leader.century}</span>
                                  </span>
                                  <span className={popLeague.textClass}>
                                    {popLeague.icon} {popScore}/100 Fame
                                  </span>
                                </div>
                              </div>
                            </div>
                          </td>

                          <td className="py-3 px-3 text-center whitespace-nowrap">
                            <div className="inline-flex flex-col items-center leading-tight">
                              <div className="inline-flex items-center gap-1.5">
                                <span
                                  className="text-[10px] font-extrabold px-1.5 py-0.5 rounded border"
                                  style={{
                                    color: tier.color,
                                    backgroundColor: tier.bgColor,
                                    borderColor: tier.borderColor,
                                  }}
                                >
                                  {formatTierBadge(tier.tier, true)}
                                </span>
                                <span
                                  className="text-sm font-mono font-black tabular-nums"
                                  style={{ color: tier.color }}
                                >
                                  {formatOverallScore(overall)}
                                </span>
                              </div>
                              {entryCount > 0 && (
                                <span className="text-[9px] font-mono text-emerald-400 mt-0.5">
                                  {isFirstEntry ? '1st Entry Live Avg' : `${entryCount}-Voter Avg`}
                                </span>
                              )}
                            </div>
                          </td>

                          <td className="py-3 pl-2 pr-4 text-right whitespace-nowrap">
                            <div className="inline-flex items-center justify-end gap-1.5">
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleOpenVote(leader);
                                }}
                                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-bold bg-amber-500 hover:bg-amber-400 text-stone-950 transition-colors"
                              >
                                <Vote className="w-3 h-3" />
                                <span className="hidden sm:inline">Rate</span>
                              </button>

                              <div
                                className="inline-flex items-center rounded-md border border-stone-700/80 bg-stone-900 overflow-hidden"
                                role="group"
                                aria-label={`Compare ${leader.name} in 1st vs 2nd slot`}
                              >
                                <button
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleAssignVsSlot(1, leader.id);
                                  }}
                                  title="Set as 1st Leader"
                                  className={`px-2 py-1 text-[10px] font-mono font-bold transition-colors ${
                                    vsLeader1Id === leader.id
                                      ? 'bg-amber-500 text-stone-950'
                                      : 'text-stone-400 hover:bg-stone-800 hover:text-amber-300'
                                  }`}
                                >
                                  1
                                </button>
                                <button
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleAssignVsSlot(2, leader.id);
                                  }}
                                  title="Set as 2nd Leader"
                                  className={`px-2 py-1 text-[10px] font-mono font-bold border-l border-stone-700/80 transition-colors ${
                                    vsLeader2Id === leader.id
                                      ? 'bg-cyan-500 text-stone-950'
                                      : 'text-stone-400 hover:bg-stone-800 hover:text-cyan-300'
                                  }`}
                                >
                                  2
                                </button>
                              </div>

                              {onToggleCompare && (
                                <button
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    onToggleCompare(leader);
                                  }}
                                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-medium transition-colors ${
                                    isCompared
                                      ? 'bg-amber-500 text-stone-950 font-semibold'
                                      : 'bg-stone-800 text-stone-300 hover:bg-stone-700 hover:text-white'
                                  }`}
                                >
                                  {isCompared ? <Check className="w-3 h-3" /> : <Plus className="w-3 h-3" />}
                                  <span>{isCompared ? 'Added' : 'Compare'}</span>
                                </button>
                              )}

                              <button
                                type="button"
                                aria-expanded={isExpanded}
                                aria-label={
                                  isExpanded
                                    ? `Hide 6-dimension breakdown for ${leader.name}`
                                    : `Show 6-dimension breakdown for ${leader.name}`
                                }
                                title="6-dimension breakdown"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  toggleExpandedRow(leader.id);
                                }}
                                className={`p-1 rounded-md border transition-colors ${
                                  isExpanded
                                    ? 'bg-amber-500/20 border-amber-500/50 text-amber-300'
                                    : 'bg-stone-800/80 border-stone-700/70 text-stone-400 hover:text-white hover:bg-stone-700'
                                }`}
                              >
                                {isExpanded ? (
                                  <ChevronUp className="w-3.5 h-3.5" />
                                ) : (
                                  <ChevronDown className="w-3.5 h-3.5" />
                                )}
                              </button>
                            </div>
                          </td>
                        </tr>
                        {isExpanded && (
                          <tr className="bg-stone-950/90">
                            <td colSpan={4} className="px-4 py-3">
                              <DimensionBreakdownPanel
                                leader={leader}
                                scores={scores}
                                overall={overall}
                              />
                            </td>
                          </tr>
                        )}
                      </React.Fragment>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {sortedGiants.map((leader, index) => {
            const { scores, entryCount } = getLeaderLiveScores(leader);
            const overall = calculateOverallScore(scores);
            const tier = getTierForScore(overall);
            const isFirstEntry = entryCount === 1;
            const popScore = getLeaderPopularityScore(leader);
            const popLeague = getPopularityLeagueInfo(getLeaderPopularityTier(leader));

            return (
              <div
                key={leader.id}
                className="p-5 rounded-2xl bg-stone-900 border border-stone-800 hover:border-amber-500/50 transition-all flex flex-col justify-between"
              >
                <div>
                  {/* Top row: Rank badge + Status */}
                  <div className="flex items-center justify-between mb-3 text-xs">
                    <div className="flex items-center gap-2">
                      <span
                        className={`w-6 h-6 rounded-md flex items-center justify-center font-mono font-extrabold text-xs ${
                          index === 0
                            ? 'bg-amber-500 text-stone-950 shadow-md shadow-amber-500/30'
                            : index === 1
                            ? 'bg-stone-300 text-stone-950'
                            : index === 2
                            ? 'bg-amber-700 text-stone-100'
                            : 'bg-stone-800 text-stone-400'
                        }`}
                      >
                        #{index + 1}
                      </span>
                      <span className="font-medium text-stone-300 inline-flex items-center gap-1.5">
                        <FlagIcon
                          flag={leader.flag}
                          countryCode={leader.countryCode}
                          category={leader.category}
                          size="xs"
                          title={leader.country}
                        />
                        <span>{leader.country} · {leader.century}</span>
                      </span>
                    </div>

                    {/* Entry status badge (only shown once votes exist) */}
                    {entryCount > 0 && (
                      isFirstEntry ? (
                        <span className="text-[11px] text-amber-400 font-semibold flex items-center gap-1">
                          <Flame className="w-3 h-3 fill-amber-400" />
                          1st Entry Live Average!
                        </span>
                      ) : (
                        <span className="text-[11px] text-emerald-400 font-medium flex items-center gap-1">
                          <Users className="w-3 h-3" />
                          {entryCount}-Voter Average
                        </span>
                      )
                    )}
                  </div>

                  {/* Leader Header */}
                  <div className="flex items-start gap-3 mb-3">
                    <div
                      onClick={() => onSelectLeader(leader)}
                      className="shrink-0 cursor-pointer"
                    >
                      <LeaderPortrait
                        leader={leader}
                        size="md"
                        className="hover:border-amber-500/60 transition-colors"
                      />
                    </div>

                    <div className="flex-1 min-w-0">
                      <h3
                        onClick={() => onSelectLeader(leader)}
                        className="text-base font-bold text-stone-100 hover:text-amber-400 transition-colors truncate cursor-pointer"
                      >
                        {leader.name}
                      </h3>
                      <p className="text-xs text-stone-400 line-clamp-1 mt-0.5">
                        {leader.title}
                      </p>
                      <div className="text-[10px] font-medium mt-0.5 flex flex-wrap items-center gap-2">
                        <span className="text-amber-400/90">
                          ★ World-Famous Sovereign Ruler
                        </span>
                        <span className="text-stone-600">·</span>
                        <span className={popLeague.textClass}>
                          {popLeague.icon} {popScore}/100 Fame
                        </span>
                      </div>

                      {/* Prominent Tier + Score Strip */}
                      <div
                        className="flex items-center justify-between gap-2 px-3 py-2 rounded-xl border mt-2.5"
                        style={{
                          backgroundColor: tier.bgColor,
                          borderColor: tier.borderColor,
                        }}
                      >
                        <div className="flex items-center gap-2 min-w-0">
                          <span
                            className="text-xs uppercase font-extrabold tracking-wider px-2 py-0.5 rounded-md bg-stone-950/70 border shrink-0"
                            style={{
                              color: tier.color,
                              borderColor: tier.borderColor,
                            }}
                          >
                            {formatTierBadge(tier.tier)}
                          </span>
                          <span className="text-[11px] font-medium text-stone-200 truncate">
                            {tier.label}
                          </span>
                        </div>
                        <div className="flex items-baseline gap-0.5 shrink-0">
                          <span
                            className="text-2xl font-mono font-black tabular-nums leading-none"
                            style={{ color: tier.color }}
                          >
                            {formatOverallScore(overall)}
                          </span>
                          <span className="text-[11px] text-stone-400 font-mono">/100</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* 6 Dimension Score Tiles */}
                  <div className="grid grid-cols-3 gap-2 mb-4">
                    {DIMENSIONS.map((dim) => {
                      const val = scores[dim.key];
                      return (
                        <div
                          key={dim.key}
                          className="px-2.5 py-1.5 rounded-xl bg-stone-950/80 border border-stone-800/80"
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-[10px] text-stone-400 truncate">{dim.shortLabel}</span>
                            <span className="text-xs font-mono font-extrabold text-stone-100 ml-1 tabular-nums">
                              {formatDimensionScore(val)}
                            </span>
                          </div>
                          <div className="w-full h-1 bg-stone-800 rounded-full overflow-hidden mt-1">
                            <div
                              className="h-full rounded-full transition-all duration-300"
                              style={{ width: `${val}%`, backgroundColor: dim.color }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Top 3 Controversies (Informational) */}
                  {leader.controversies && leader.controversies.length > 0 && (
                    <div className="mb-4 bg-stone-950/70 p-2.5 rounded-xl border border-rose-950/40 text-[11px]">
                      <div className="flex items-center gap-1.5 font-semibold text-rose-400 mb-1.5">
                        <AlertTriangle className="w-3.5 h-3.5 text-rose-400 shrink-0" />
                        <span>Top 3 Controversies:</span>
                      </div>
                      <ol className="space-y-1">
                        {leader.controversies.slice(0, 3).map((item, idx) => (
                          <li key={idx} className="flex items-start gap-1.5 leading-snug">
                            <span className="font-mono text-rose-500 font-bold shrink-0">{idx + 1}.</span>
                            <span className="text-stone-300 line-clamp-2">{item}</span>
                          </li>
                        ))}
                      </ol>
                    </div>
                  )}
                </div>

                {/* Card Actions */}
                <div className="flex items-center gap-2 pt-3 border-t border-stone-800">
                  <button
                    onClick={() => handleOpenVote(leader)}
                    className="flex-1 flex items-center justify-center gap-1.5 py-2 px-3 bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold text-xs rounded-lg transition-colors shadow-sm"
                  >
                    <Vote className="w-3.5 h-3.5" />
                    <span>Enter Rating & Set Average</span>
                  </button>

                  <div
                    className="inline-flex items-center rounded-lg border border-stone-700/80 bg-stone-950 overflow-hidden shrink-0"
                    role="group"
                    aria-label={`Compare ${leader.name} in 1st vs 2nd slot`}
                  >
                    <button
                      type="button"
                      onClick={() => handleAssignVsSlot(1, leader.id)}
                      title="Set as 1st Leader"
                      className={`px-2.5 py-2 text-[11px] font-mono font-bold transition-colors ${
                        vsLeader1Id === leader.id
                          ? 'bg-amber-500 text-stone-950'
                          : 'text-stone-400 hover:bg-stone-800 hover:text-amber-300'
                      }`}
                    >
                      VS 1
                    </button>
                    <button
                      type="button"
                      onClick={() => handleAssignVsSlot(2, leader.id)}
                      title="Set as 2nd Leader"
                      className={`px-2.5 py-2 text-[11px] font-mono font-bold border-l border-stone-700/80 transition-colors ${
                        vsLeader2Id === leader.id
                          ? 'bg-cyan-500 text-stone-950'
                          : 'text-stone-400 hover:bg-stone-800 hover:text-cyan-300'
                      }`}
                    >
                      VS 2
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        )}
      </div>

      {/* QUICK ENTRY VOTING MODAL */}
      {votingLeader && votingScores && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md overflow-y-auto">
          <div
            className="relative w-full max-w-lg rounded-2xl bg-stone-900 border border-stone-800 p-6 text-stone-100 shadow-2xl my-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-3 border-b border-stone-800">
              <div>
                <span className="text-xs text-amber-500 font-semibold uppercase tracking-wider block">
                  Live Rating Entry
                </span>
                <h3 className="text-xl font-serif font-bold text-stone-100 flex items-center gap-2.5 mt-1">
                  <LeaderPortrait leader={votingLeader} size="sm" />
                  <FlagIcon
                    flag={votingLeader.flag}
                    countryCode={votingLeader.countryCode}
                    category={votingLeader.category}
                    size="sm"
                    title={votingLeader.country}
                  />
                  <span>{votingLeader.name}</span>
                </h3>
              </div>
              <button
                onClick={() => { setVotingLeader(null); setVotingScores(null); }}
                className="p-1.5 rounded-lg text-stone-400 hover:text-white hover:bg-stone-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmitEntry} className="mt-4 space-y-4">
              <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 text-xs text-amber-200 leading-relaxed">
                💡 <strong>Rule:</strong> If this is the first community entry for this figure, your scores immediately become the <strong>new live average</strong>!
              </div>

              <div>
                <label className="block text-xs font-medium text-stone-300 mb-1">
                  Your Name or Handle (Optional)
                </label>
                <input
                  type="text"
                  value={voterName}
                  onChange={(e) => setVoterName(e.target.value)}
                  placeholder="e.g. HistoryBuff, Alex, etc."
                  className="w-full px-3 py-2 text-xs bg-stone-950 border border-stone-800 rounded-lg text-stone-200 focus:outline-none focus:border-amber-500"
                />
              </div>

              {/* 6 Sliders */}
              <div className="space-y-3 pt-2">
                {DIMENSIONS.map((dim) => (
                  <div
                    key={dim.key}
                    className="p-2.5 rounded-lg bg-stone-950 border border-stone-800"
                  >
                    <div className="flex items-center justify-between text-xs mb-1">
                      <span className="text-stone-300 font-medium">{dim.label}</span>
                      <span className="font-mono font-bold text-amber-400">
                        {votingScores[dim.key]} / 100
                      </span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={votingScores[dim.key]}
                      onChange={(e) => {
                        const val = parseInt(e.target.value, 10);
                        setVotingScores((prev) => prev ? { ...prev, [dim.key]: val } : null);
                      }}
                      className="w-full h-1 bg-stone-800 rounded appearance-none cursor-pointer accent-amber-500"
                    />
                  </div>
                ))}
              </div>

              {/* Calculated new average preview */}
              <div className="p-3 rounded-xl bg-stone-950 border border-stone-800 flex items-center justify-between">
                <span className="text-xs text-stone-400">Your Submitted Overall Average:</span>
                <span className="text-2xl font-mono font-extrabold text-amber-400">
                  {formatOverallScore(calculateOverallScore(votingScores))} / 100
                </span>
              </div>

              {/* Modal Buttons */}
              <div className="flex items-center justify-end gap-3 pt-3 border-t border-stone-800">
                <button
                  type="button"
                  onClick={() => { setVotingLeader(null); setVotingScores(null); }}
                  className="px-4 py-2 text-xs font-medium text-stone-400 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex items-center gap-1.5 px-4 py-2 bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold text-xs rounded-lg transition-colors shadow-md"
                >
                  <Check className="w-4 h-4 stroke-[2.5]" />
                  <span>Update Average & Save</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <HoverBreakdownPortal
        anchorRect={hoveredRow?.rect || null}
        leader={hoveredRow?.leader || null}
        scores={hoveredRow?.scores || null}
        overall={hoveredRow?.overall || 0}
      />
    </div>
  );
};
