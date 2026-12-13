import React from 'react';
import { BlendedScoreBreakdown, formatOverallScore } from '../utils/scoring';

interface CommunityScoreBadgeProps {
  blended: BlendedScoreBreakdown;
  compact?: boolean;
}

export const CommunityScoreBadge: React.FC<CommunityScoreBadgeProps> = ({
  blended,
  compact = false,
}) => {
  if (!blended.showCommunityBadge || blended.communityOverall === null) {
    return null;
  }

  const arrow =
    blended.communityDirection === 'up'
      ? '↑'
      : blended.communityDirection === 'down'
      ? '↓'
      : '·';

  const colorClass =
    blended.communityDirection === 'up'
      ? 'text-emerald-400'
      : blended.communityDirection === 'down'
      ? 'text-rose-400'
      : 'text-stone-400';

  return (
    <span
      className={`font-mono tabular-nums font-semibold ${colorClass} ${
        compact ? 'text-[10px]' : 'text-[11px]'
      }`}
      title={`Community average across ${blended.voteCount} verified votes (${blended.communityWeightPct}% weight in blended score)`}
    >
      Community: {formatOverallScore(blended.communityOverall)} {arrow}
    </span>
  );
};
