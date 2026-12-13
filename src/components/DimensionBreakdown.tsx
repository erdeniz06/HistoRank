import React from 'react';
import { createPortal } from 'react-dom';
import { Award, Coins, Crown, Globe, Hourglass, Scale, Shield } from 'lucide-react';
import { Leader, LeaderScores } from '../types';
import { DIMENSIONS } from '../data/leaders';
import { formatDimensionScore, formatOverallScore } from '../utils/scoring';

const DIMENSION_WEIGHT_LABEL = '16.7%';

function renderDimensionIcon(iconName: string) {
  switch (iconName) {
    case 'Shield':
      return <Shield className="w-3.5 h-3.5 text-red-400 shrink-0" />;
    case 'Coins':
      return <Coins className="w-3.5 h-3.5 text-amber-400 shrink-0" />;
    case 'Scale':
      return <Scale className="w-3.5 h-3.5 text-blue-400 shrink-0" />;
    case 'Globe':
      return <Globe className="w-3.5 h-3.5 text-emerald-400 shrink-0" />;
    case 'Crown':
      return <Crown className="w-3.5 h-3.5 text-purple-400 shrink-0" />;
    case 'Hourglass':
      return <Hourglass className="w-3.5 h-3.5 text-orange-400 shrink-0" />;
    default:
      return <Award className="w-3.5 h-3.5 text-stone-400 shrink-0" />;
  }
}

interface DimensionBreakdownPanelProps {
  leader: Leader;
  scores: LeaderScores;
  overall: number;
  className?: string;
}

export const DimensionBreakdownPanel: React.FC<DimensionBreakdownPanelProps> = ({
  leader,
  scores,
  overall,
  className = '',
}) => {
  const values = DIMENSIONS.map((d) => scores[d.key]);
  const maxVal = Math.max(...values);
  const minVal = Math.min(...values);
  const hasSpread = maxVal > minVal;

  return (
    <div
      className={`rounded-xl bg-stone-950/95 border border-stone-700/90 p-3 shadow-2xl ${className}`}
    >
      {/* Compact Header */}
      <div className="flex items-center justify-between gap-2 pb-2 mb-2 border-b border-stone-800/80">
        <div className="min-w-0">
          <div className="text-xs font-bold text-stone-100 truncate">
            {leader.name} — 6-Dimension Breakdown
          </div>
          <div className="text-[10px] text-stone-400">
            Equal weights across 6 criteria (16.7% each)
          </div>
        </div>
        <div className="text-right shrink-0">
          <span className="text-xs font-mono font-black text-amber-400 tabular-nums">
            {formatOverallScore(overall)}
          </span>
          <span className="text-[10px] font-mono text-stone-500"> / 100</span>
        </div>
      </div>

      {/* 6 Mini Horizontal Bars */}
      <div className="space-y-1.5">
        {DIMENSIONS.map((dim) => {
          const val = scores[dim.key];
          const isBest = hasSpread && val === maxVal;
          const isWeakest = hasSpread && val === minVal;

          return (
            <div
              key={dim.key}
              className={`flex items-center gap-2 px-2 py-1 rounded-lg border text-[11px] ${
                isBest
                  ? 'bg-emerald-950/35 border-emerald-500/35'
                  : isWeakest
                  ? 'bg-rose-950/35 border-rose-500/35'
                  : 'bg-stone-900/60 border-stone-800/70'
              }`}
            >
              {/* Icon + Dimension Name */}
              <div className="flex items-center gap-1.5 w-[124px] sm:w-[138px] shrink-0 min-w-0">
                {renderDimensionIcon(dim.iconName)}
                <span
                  className={`truncate ${
                    isBest
                      ? 'font-bold text-emerald-200'
                      : isWeakest
                      ? 'font-bold text-rose-200'
                      : 'font-medium text-stone-300'
                  }`}
                  title={dim.label}
                >
                  {dim.shortLabel}
                </span>
              </div>

              {/* Mini Horizontal Bar (0-100) */}
              <div className="flex-1 min-w-[56px] h-1.5 bg-stone-800 rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full"
                  style={{
                    width: `${Math.max(0, Math.min(100, val))}%`,
                    backgroundColor: dim.color,
                  }}
                />
              </div>

              {/* Best / Weakest Badge + Score + Weight */}
              <div className="flex items-center justify-end gap-1.5 shrink-0">
                {isBest && (
                  <span className="text-[9px] font-extrabold uppercase tracking-wider px-1 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/35 leading-none">
                    Best
                  </span>
                )}
                {isWeakest && (
                  <span className="text-[9px] font-extrabold uppercase tracking-wider px-1 py-0.5 rounded bg-rose-500/20 text-rose-300 border border-rose-500/35 leading-none">
                    Weakest
                  </span>
                )}
                <span
                  className={`font-mono tabular-nums w-8 text-right ${
                    isBest
                      ? 'font-black text-emerald-300'
                      : isWeakest
                      ? 'font-black text-rose-300'
                      : 'font-bold text-stone-100'
                  }`}
                >
                  {formatDimensionScore(val)}
                </span>
                <span
                  className="text-[10px] font-mono text-stone-500 tabular-nums w-9 text-right"
                  title="Weight in overall score"
                >
                  {DIMENSION_WEIGHT_LABEL}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

interface HoverBreakdownPortalProps {
  anchorRect: DOMRect | null;
  leader: Leader | null;
  scores: LeaderScores | null;
  overall: number;
}

export const HoverBreakdownPortal: React.FC<HoverBreakdownPortalProps> = ({
  anchorRect,
  leader,
  scores,
  overall,
}) => {
  if (!anchorRect || !leader || !scores || typeof document === 'undefined') {
    return null;
  }

  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const popoverWidth = Math.min(440, vw - 24);
  const estimatedHeight = 248;

  const placeAbove = anchorRect.bottom + estimatedHeight + 12 > vh && anchorRect.top - estimatedHeight - 12 > 56;
  const top = placeAbove
    ? Math.max(60, anchorRect.top - estimatedHeight - 6)
    : Math.min(vh - estimatedHeight - 12, anchorRect.bottom + 6);
  const left = Math.min(Math.max(12, anchorRect.left + 20), vw - popoverWidth - 12);

  return createPortal(
    <div
      className="fixed z-30 pointer-events-none transition-opacity duration-150"
      style={{ top, left, width: popoverWidth }}
      role="tooltip"
    >
      <DimensionBreakdownPanel
        leader={leader}
        scores={scores}
        overall={overall}
        className="backdrop-blur-md bg-stone-950/95 ring-1 ring-amber-500/25"
      />
    </div>,
    document.body
  );
};
