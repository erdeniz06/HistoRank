import React from 'react';
import { Leader, LeaderCommunityStats, LeaderOverride, UserRating } from '../types';
import {
  calculateOverallScore,
  formatDimensionScore,
  formatOverallScore,
  formatTierBadge,
  getBlendedScoreBreakdown,
  getLeaderPopularityScore,
  getLeaderTierSubtitle,
  getSimpleStatusLabel,
  getTierForScore,
  hasLeaderGoverned,
  isFamousRuler,
} from '../utils/scoring';
import { DIMENSIONS } from '../data/leaders';
import { Check, Plus } from 'lucide-react';
import { FlagIcon } from './FlagIcon';
import { LeaderPortrait } from './LeaderPortrait';

export type LeaderCardSortKey =
  | 'overall'
  | 'popularity'
  | 'chronological'
  | 'military'
  | 'economy'
  | 'societal'
  | 'diplomacy'
  | 'leadership'
  | 'legacy';

interface LeaderCardProps {
  leader: Leader;
  userRating?: UserRating;
  communityStats?: LeaderCommunityStats;
  leaderOverride?: LeaderOverride;
  preferUserRating?: boolean;
  isCompared: boolean;
  activeSortKey?: LeaderCardSortKey;
  onToggleCompare: (leader: Leader) => void;
  onSelect: (leader: Leader) => void;
}

export const LeaderCard: React.FC<LeaderCardProps> = ({
  leader,
  userRating,
  communityStats,
  leaderOverride,
  preferUserRating = false,
  isCompared,
  activeSortKey = 'overall',
  onToggleCompare,
  onSelect,
}) => {
  const blended = getBlendedScoreBreakdown(leader, communityStats, leaderOverride);
  const scores = preferUserRating && userRating ? userRating.scores : blended.scores;
  const overallScore = calculateOverallScore(scores);
  const tier = getTierForScore(overallScore);
  const tierSubtitle = getLeaderTierSubtitle(leader, scores, tier.tier);
  const hasUserScore = !!userRating;
  const governed = hasLeaderGoverned(leader);
  const famous = isFamousRuler(leader);
  const statusLabel = getSimpleStatusLabel(leader);
  const popScore = getLeaderPopularityScore(leader);
  const activeDim =
    activeSortKey !== 'overall' && activeSortKey !== 'popularity' && activeSortKey !== 'chronological'
      ? DIMENSIONS.find((d) => d.key === activeSortKey)
      : undefined;
  const focusedScore = activeDim
    ? scores[activeDim.key]
    : activeSortKey === 'popularity'
    ? popScore
    : overallScore;
  const focusedTier = getTierForScore(focusedScore);

  return (
    <div
      onClick={() => onSelect(leader)}
      className="group flex flex-col justify-between p-5 rounded-xl bg-stone-900/60 border border-stone-800/90 hover:border-amber-600/50 hover:bg-stone-900 transition-all duration-200 cursor-pointer"
    >
      <div>
        {/* Header Metadata */}
        <div className="flex items-center justify-between text-xs text-stone-400 mb-2.5">
          <div className="flex items-center gap-2 min-w-0 truncate">
            <FlagIcon
              flag={leader.flag}
              countryCode={leader.countryCode}
              category={leader.category}
              size="sm"
              title={leader.country}
            />
            <span className="font-medium text-stone-300 truncate">{leader.country}</span>
            <span aria-hidden="true" className="text-stone-600">·</span>
            <span className="shrink-0">{leader.century}</span>
          </div>
          <span className="text-[11px] font-mono text-stone-500 shrink-0 ml-2">
            {leader.yearsActive}
          </span>
        </div>

        {/* Portrait + Name & Title */}
        <div className="flex items-start gap-3 mb-3">
          <LeaderPortrait
            leader={leader}
            size="md"
            className="mt-0.5 ring-1 ring-stone-700/60 group-hover:border-amber-500/60 transition-colors"
          />
          <div className="min-w-0 flex-1">
            <h3 className="text-base font-bold text-stone-100 group-hover:text-amber-400 transition-colors truncate">
              {leader.name}
            </h3>
            <p className="text-xs text-stone-400 line-clamp-1 mt-0.5">
              {leader.title}
            </p>
            <div className="flex items-center flex-wrap gap-x-2 gap-y-1 text-[11px] mt-1.5">
              <span
                className={`inline-flex items-center gap-1 font-medium ${
                  !governed
                    ? 'text-sky-400/90'
                    : famous
                    ? 'text-amber-400/95'
                    : 'text-emerald-400/90'
                }`}
              >
                <span
                  className={`w-1.5 h-1.5 rounded-full ${
                    !governed ? 'bg-sky-400' : famous ? 'bg-amber-400' : 'bg-emerald-400'
                  }`}
                />
                {statusLabel}
              </span>
              <span className="text-stone-600" aria-hidden="true">·</span>
              <span className="text-stone-400 font-mono text-[10px]" title="Global Recognition">
                Fame {popScore}
              </span>
              <span className="text-stone-600" aria-hidden="true">·</span>
              <span
                className={`font-mono text-[10px] ${
                  blended.voteCount === 0
                    ? blended.hasFounderOverride
                      ? 'text-amber-300'
                      : 'text-sky-400/90'
                    : 'text-emerald-400'
                }`}
                title="Score weighting & community vote count"
              >
                {blended.voteCount === 0
                  ? blended.hasFounderOverride
                    ? 'Founder · 0 votes'
                    : 'AI · 0 votes'
                  : `${blended.aiWeightPct}% AI · ${blended.voteCount}v`}
              </span>
              {hasUserScore && (
                <span className="text-amber-400 font-semibold">· ✓ My Vote</span>
              )}
              {leader.isCustom && (
                <span className="text-cyan-400 font-medium">· Custom</span>
              )}
            </div>
          </div>
        </div>

        {/* High-Visibility Tier & Active Score Strip */}
        <div
          className="flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl border mb-3"
          style={{
            backgroundColor: activeDim || activeSortKey === 'popularity' ? focusedTier.bgColor : tier.bgColor,
            borderColor: activeDim ? activeDim.color : activeSortKey === 'popularity' ? focusedTier.borderColor : tier.borderColor,
          }}
        >
          <div className="flex items-center gap-2 min-w-0">
            {activeDim ? (
              <>
                <span
                  className="px-2 py-0.5 rounded-md text-[11px] font-extrabold tracking-wider uppercase shrink-0 bg-stone-950/80 border"
                  style={{
                    color: activeDim.color,
                    borderColor: activeDim.color,
                  }}
                >
                  {activeDim.shortLabel}
                </span>
                <span className="text-[11px] font-medium text-stone-300 truncate font-mono">
                  Overall: {formatOverallScore(overallScore)} (AI: {formatOverallScore(blended.initialAiOverall)})
                </span>
              </>
            ) : activeSortKey === 'popularity' ? (
              <>
                <span className="px-2 py-0.5 rounded-md text-[11px] font-extrabold tracking-wider uppercase shrink-0 bg-stone-950/80 border border-amber-500/50 text-amber-300">
                  Fame
                </span>
                <span className="text-[11px] font-medium text-stone-300 truncate font-mono">
                  Overall: {formatOverallScore(overallScore)} (AI: {formatOverallScore(blended.initialAiOverall)})
                </span>
              </>
            ) : (
              <>
                <span
                  className="px-2 py-0.5 rounded-md text-xs font-extrabold tracking-wider uppercase shrink-0 bg-stone-950/70 border"
                  style={{
                    color: tier.color,
                    borderColor: tier.borderColor,
                  }}
                >
                  {formatTierBadge(tier.tier)}
                </span>
                <span className="text-[11px] font-medium text-stone-200 truncate">
                  {tierSubtitle}
                </span>
              </>
            )}
          </div>

          <div className="flex items-baseline gap-1 shrink-0">
            <span
              className="text-2xl font-mono font-black tabular-nums leading-none"
              style={{ color: activeDim ? activeDim.color : activeSortKey === 'popularity' ? '#f59e0b' : tier.color }}
            >
              {activeDim
                ? formatDimensionScore(focusedScore)
                : activeSortKey === 'popularity'
                ? popScore
                : formatOverallScore(focusedScore)}
            </span>
            <span className="text-[10px] font-mono text-sky-400/90">
              ({activeDim
                ? `AI: ${formatDimensionScore(blended.initialAiScores[activeDim.key])}`
                : activeSortKey === 'popularity'
                ? `Fame`
                : `AI: ${formatOverallScore(blended.initialAiOverall)}`})
            </span>
          </div>
        </div>

        {/* Summary */}
        <p className="text-xs text-stone-400 line-clamp-2 leading-relaxed mb-3">
          {leaderOverride?.summary || leader.summary}
        </p>

        {/* High-Visibility 6-Dimension Score Tiles */}
        <div className="grid grid-cols-3 gap-1.5 mb-3">
          {DIMENSIONS.map((dim) => {
            const val = scores[dim.key];
            const isActiveDim = activeSortKey === dim.key;
            return (
              <div
                key={dim.key}
                className={`px-2 py-1.5 rounded-lg border transition-colors ${
                  isActiveDim
                    ? 'bg-amber-500/15 border-amber-500/70 ring-1 ring-amber-500/40'
                    : 'bg-stone-950/80 border-stone-800/80'
                }`}
              >
                <div className="flex items-center justify-between gap-1">
                  <span className={`text-[10px] truncate ${isActiveDim ? 'text-amber-300 font-bold' : 'text-stone-400'}`}>
                    {dim.shortLabel}
                  </span>
                  <span className={`text-xs font-mono tabular-nums font-extrabold ${isActiveDim ? 'text-amber-200' : 'text-stone-100'}`}>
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

        {/* Clean 3 Controversies List */}
        {leader.controversies && leader.controversies.length > 0 && (
          <div className="pt-2.5 border-t border-stone-800/70 mb-3">
            <div className="text-[10px] font-semibold uppercase tracking-wider text-rose-400/90 mb-1.5">
              Top 3 Controversies
            </div>
            <ol className="space-y-1 text-[11px]">
              {leader.controversies.slice(0, 3).map((item, idx) => (
                <li key={idx} className="flex items-start gap-1.5 leading-snug">
                  <span className="font-mono text-rose-500/80 font-bold shrink-0">{idx + 1}.</span>
                  <span className="text-stone-400 line-clamp-1">{item}</span>
                </li>
              ))}
            </ol>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between pt-3 border-t border-stone-800/70">
        <span className="text-xs text-stone-400 group-hover:text-amber-400 transition-colors font-medium">
          Rate & Inspect →
        </span>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onToggleCompare(leader);
          }}
          className={`flex items-center gap-1 px-2.5 py-1 text-xs font-medium rounded-md transition-colors ${
            isCompared
              ? 'bg-amber-500 text-stone-950 font-semibold'
              : 'bg-stone-800/80 text-stone-300 hover:bg-stone-700 hover:text-white'
          }`}
          title={isCompared ? 'Remove from comparison' : 'Add to comparison'}
        >
          {isCompared ? (
            <>
              <Check className="w-3.5 h-3.5" />
              <span>Selected</span>
            </>
          ) : (
            <>
              <Plus className="w-3.5 h-3.5" />
              <span>Compare</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
};
