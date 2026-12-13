import React, { useState } from 'react';
import { DIMENSIONS, TIERS } from '../data/leaders';
import {
  COMMUNITY_SCORE_THRESHOLD,
  formatOverallScore,
  formatTierBadge,
  getCommunityUserWeight,
  roundScore1,
} from '../utils/scoring';
import { ArrowLeft, ArrowRight, Coins, Crown, Globe, Hourglass, Scale, Shield } from 'lucide-react';

interface MethodologyViewProps {
  totalLeaders: number;
  onBackToRankings: () => void;
}

const DIMENSION_WEIGHT_PCT = '16.7%';

const BLEND_MILESTONES = [
  { votes: 0, note: 'Launch baseline only (no community badge shown on tables)' },
  { votes: 1, note: 'First verified vote enters the live blend' },
  { votes: 4, note: 'Halfway to maximum community share' },
  { votes: 10, note: 'Growing consensus shapes ranking position' },
  { votes: 20, note: 'Threshold unlocked — "Community: XX.X ↑/↓" appears in rankings' },
  { votes: 50, note: 'Approaches the 25% community weighting ceiling' },
];

const getDimensionIcon = (name: string) => {
  switch (name) {
    case 'Shield':
      return <Shield className="w-4 h-4 text-red-400 shrink-0" />;
    case 'Coins':
      return <Coins className="w-4 h-4 text-amber-400 shrink-0" />;
    case 'Scale':
      return <Scale className="w-4 h-4 text-blue-400 shrink-0" />;
    case 'Globe':
      return <Globe className="w-4 h-4 text-emerald-400 shrink-0" />;
    case 'Crown':
      return <Crown className="w-4 h-4 text-purple-400 shrink-0" />;
    case 'Hourglass':
      return <Hourglass className="w-4 h-4 text-orange-400 shrink-0" />;
    default:
      return null;
  }
};

export const MethodologyView: React.FC<MethodologyViewProps> = ({
  totalLeaders,
  onBackToRankings,
}) => {
  const [simBaseline, setSimBaseline] = useState<number>(92.0);
  const [simCommunityAvg, setSimCommunityAvg] = useState<number>(94.1);
  const [simVotes, setSimVotes] = useState<number>(24);

  const simCommunityWeight = getCommunityUserWeight(simVotes);
  const simAiWeight = 1 - simCommunityWeight;
  const simAiPct = Math.round(simAiWeight * 100);
  const simCommunityPct = 100 - simAiPct;
  const simBlended = roundScore1(simBaseline * simAiWeight + simCommunityAvg * simCommunityWeight);
  const simDelta = roundScore1(simCommunityAvg - simBaseline);
  const simArrow = simDelta > 0 ? '↑' : simDelta < 0 ? '↓' : '·';
  const simUnlocked = simVotes >= COMMUNITY_SCORE_THRESHOLD;

  return (
    <div className="max-w-5xl mx-auto space-y-10 pb-8">
      {/* Editorial Header */}
      <header className="border-b border-stone-800 pb-8 space-y-4">
        <div className="flex items-center justify-between gap-4 flex-wrap">
          <div className="text-xs uppercase tracking-widest text-stone-400 font-medium flex items-center gap-2">
            <span>Methodology</span>
            <span aria-hidden="true">·</span>
            <span>Scoring Specification</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{totalLeaders} Historical Figures</span>
          </div>

          <button
            type="button"
            onClick={onBackToRankings}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-amber-400 hover:text-amber-300 transition-colors whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Global Rankings</span>
          </button>
        </div>

        <h1 className="text-3xl sm:text-4xl font-serif font-bold text-stone-100 tracking-tight text-balance max-w-3xl">
          How Historank Evaluates & Scores Historical Leaders
        </h1>

        <p className="text-sm sm:text-base text-stone-300 leading-relaxed max-w-3xl">
          Historank combines a standardized six-dimension historical rubric with verified community input. Every figure starts from a consistent AI-calibrated baseline across {totalLeaders} biographies, then evolves gradually as verified readers submit ratings—without allowing sudden brigading or empty-vote noise to distort the rankings.
        </p>
      </header>

      {/* Section 1: 6 Categories & Equal 16.7% Weighting */}
      <section className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b border-stone-800/80 pb-3">
          <div>
            <span className="text-[11px] uppercase tracking-widest text-amber-400 font-semibold block">
              01 · Six Equal Dimensions
            </span>
            <h2 className="text-xl sm:text-2xl font-serif font-bold text-stone-100 mt-0.5">
              16.7% Weight per Category (1/6 Overall Average)
            </h2>
          </div>
          <span className="text-xs font-mono tabular-nums text-stone-400">
            Scale: 0.0 – 100.0 per axis
          </span>
        </div>

        <p className="text-sm text-stone-300 leading-relaxed max-w-3xl">
          Rather than relying on a single subjective grade, every historical figure is evaluated across six distinct dimensions of statecraft and impact. Each dimension carries an equal <strong className="text-stone-100 font-semibold tabular-nums">{DIMENSION_WEIGHT_PCT}</strong> (<span className="font-mono text-amber-300">1/6</span>) weight in the overall score, rounded to one decimal place.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {DIMENSIONS.map((dim) => (
            <div
              key={dim.key}
              className="p-4 rounded-xl bg-stone-900/70 border border-stone-800 flex flex-col justify-between gap-3"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    {getDimensionIcon(dim.iconName)}
                    <h3 className="text-sm font-semibold text-stone-100 truncate">
                      {dim.label}
                    </h3>
                  </div>
                  <span className="text-xs font-mono font-bold tabular-nums text-amber-400 shrink-0">
                    {DIMENSION_WEIGHT_PCT}
                  </span>
                </div>
                <p className="text-xs text-stone-400 leading-relaxed">
                  {dim.description}
                </p>
              </div>
              <div className="w-full h-1 bg-stone-800 rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full"
                  style={{ width: '100%', backgroundColor: dim.color }}
                />
              </div>
            </div>
          ))}
        </div>

        <div className="p-4 rounded-xl bg-stone-900 border border-stone-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
          <span className="text-stone-400">Composite Formula</span>
          <code className="font-mono text-stone-200 tabular-nums">
            Overall = (Military + Economy + Society + Diplomacy + Leadership + Legacy) / 6
          </code>
        </div>
      </section>

      {/* Section 2: Initial AI Baseline */}
      <section className="space-y-4 pt-2">
        <div className="border-b border-stone-800/80 pb-3">
          <span className="text-[11px] uppercase tracking-widest text-amber-400 font-semibold block">
            02 · Launch Calibration
          </span>
          <h2 className="text-xl sm:text-2xl font-serif font-bold text-stone-100 mt-0.5">
            How Initial Scores Were Generated
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 space-y-3 text-sm text-stone-300 leading-relaxed">
            <p>
              Starting {totalLeaders} historical figures from scratch with empty zeroes would leave the archive unusable for months. Instead, launch baseline scores were generated using structured AI historiographical synthesis across the six dimensions above.
            </p>
            <p>
              Each baseline evaluates documented strategic outcomes, fiscal and institutional capacity, legal or social reforms, diplomatic reach, crisis leadership, and long-term historical durability—weighted alongside major documented failures and controversies (such as economic collapse, purges, or institutional fragility).
            </p>
            <p className="text-stone-400">
              To keep rankings clean and readable, tables display only a single score per figure until real community participation reaches statistical relevance.
            </p>
          </div>

          <div className="lg:col-span-5 p-5 rounded-xl bg-stone-900/80 border border-stone-800 space-y-3">
            <div className="text-xs uppercase tracking-wider text-stone-400 font-semibold">
              Clean Table Display Policy
            </div>
            <dl className="divide-y divide-stone-800/80 text-xs">
              <div className="py-2.5 flex items-baseline justify-between gap-3">
                <dt className="text-stone-400">Under {COMMUNITY_SCORE_THRESHOLD} votes</dt>
                <dd className="font-mono text-stone-100 font-semibold text-right tabular-nums">
                  Single score only (e.g. 94.2)
                </dd>
              </div>
              <div className="py-2.5 flex items-baseline justify-between gap-3">
                <dt className="text-stone-400">At {COMMUNITY_SCORE_THRESHOLD}+ votes</dt>
                <dd className="font-mono text-emerald-400 font-semibold text-right tabular-nums">
                  Blended + Community: 94.1 ↑
                </dd>
              </div>
              <div className="py-2.5 flex items-baseline justify-between gap-3">
                <dt className="text-stone-400">Hover or row click</dt>
                <dd className="text-stone-200 text-right">
                  Full 6-axis breakdown & rationale
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      {/* Section 3: Blending Ratio (75%-95% AI, 5%-25% Community) */}
      <section className="space-y-5 pt-2">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b border-stone-800/80 pb-3">
          <div>
            <span className="text-[11px] uppercase tracking-widest text-amber-400 font-semibold block">
              03 · Dynamic Blending Model
            </span>
            <h2 className="text-xl sm:text-2xl font-serif font-bold text-stone-100 mt-0.5">
              How Community Votes Shift Rankings (75%–95% AI · 5%–25% Community)
            </h2>
          </div>
        </div>

        <p className="text-sm text-stone-300 leading-relaxed max-w-3xl">
          As verified users submit ratings, the baseline retains primary structural weight (<strong className="text-stone-100">75%–95%</strong> once voting begins) while community consensus scales smoothly from <strong className="text-emerald-400">5%</strong> on the first vote up toward a <strong className="text-emerald-400">25%</strong> cap. This protects global comparability against sudden brigading while letting sustained community agreement meaningfully move leaders up or down the rankings.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Weight Progression Table */}
          <div className="lg:col-span-7 rounded-xl bg-stone-900 border border-stone-800 overflow-hidden">
            <div className="px-4 py-2.5 bg-stone-950/80 border-b border-stone-800 flex items-center justify-between text-xs">
              <span className="font-semibold text-stone-200">Weight Progression by Vote Count</span>
              <code className="font-mono text-[11px] text-amber-400">
                w = min(0.25, 0.25 · n / (n + 4))
              </code>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-stone-800 text-[11px] uppercase tracking-wider text-stone-400 bg-stone-950/40">
                    <th className="py-2.5 px-4">Verified Votes</th>
                    <th className="py-2.5 px-3 text-right">AI Baseline</th>
                    <th className="py-2.5 px-3 text-right">Community</th>
                    <th className="py-2.5 px-4">Effect</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-800/70">
                  {BLEND_MILESTONES.map((row) => {
                    const cw = getCommunityUserWeight(row.votes);
                    const cPct = Math.round(cw * 100);
                    const aPct = 100 - cPct;
                    const isThreshold = row.votes === COMMUNITY_SCORE_THRESHOLD;

                    return (
                      <tr
                        key={row.votes}
                        className={isThreshold ? 'bg-emerald-950/20' : ''}
                      >
                        <td className="py-2.5 px-4 font-mono font-bold text-stone-200 tabular-nums">
                          {row.votes} {row.votes === 1 ? 'vote' : 'votes'}
                        </td>
                        <td className="py-2.5 px-3 text-right font-mono text-stone-300 tabular-nums">
                          {aPct}%
                        </td>
                        <td className="py-2.5 px-3 text-right font-mono font-semibold text-emerald-400 tabular-nums">
                          {cPct}%
                        </td>
                        <td className="py-2.5 px-4 text-stone-400">
                          {row.note}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Interactive Blend Simulator */}
          <div className="lg:col-span-5 p-5 rounded-xl bg-stone-900 border border-stone-800 space-y-4">
            <div>
              <div className="text-xs font-semibold text-stone-200">
                Interactive Blend Simulator
              </div>
              <p className="text-[11px] text-stone-400 mt-0.5">
                Test how community vote count and average score affect the published table value.
              </p>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-stone-400">Initial Baseline Score</span>
                  <span className="font-mono font-bold text-stone-200 tabular-nums">
                    {formatOverallScore(simBaseline)}
                  </span>
                </div>
                <input
                  type="range"
                  min={40}
                  max={98}
                  step={0.1}
                  value={simBaseline}
                  onChange={(e) => setSimBaseline(Number(e.target.value))}
                  className="w-full h-1.5 bg-stone-800 rounded-lg appearance-none accent-amber-500 cursor-pointer"
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-stone-400">Community Average</span>
                  <span className="font-mono font-bold text-emerald-400 tabular-nums">
                    {formatOverallScore(simCommunityAvg)}
                  </span>
                </div>
                <input
                  type="range"
                  min={40}
                  max={99}
                  step={0.1}
                  value={simCommunityAvg}
                  onChange={(e) => setSimCommunityAvg(Number(e.target.value))}
                  className="w-full h-1.5 bg-stone-800 rounded-lg appearance-none accent-emerald-500 cursor-pointer"
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-stone-400">Verified Community Votes</span>
                  <span className="font-mono font-bold text-amber-400 tabular-nums">
                    {simVotes} {simVotes === 1 ? 'vote' : 'votes'}
                  </span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={100}
                  step={1}
                  value={simVotes}
                  onChange={(e) => setSimVotes(Number(e.target.value))}
                  className="w-full h-1.5 bg-stone-800 rounded-lg appearance-none accent-amber-500 cursor-pointer"
                />
              </div>
            </div>

            <div className="pt-3 border-t border-stone-800 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="text-stone-400">Active Blend</span>
                <span className="font-mono text-stone-300 tabular-nums">
                  {simAiPct}% Baseline · {simCommunityPct}% Community
                </span>
              </div>

              <div className="p-3 rounded-lg bg-stone-950 border border-stone-800 flex items-center justify-between">
                <span className="text-xs text-stone-400">Table Row Output</span>
                <div className="text-right">
                  <div className="font-mono font-black text-lg text-amber-400 tabular-nums leading-tight">
                    {formatOverallScore(simBlended)}
                  </div>
                  {simUnlocked ? (
                    <div
                      className={`text-[10px] font-mono font-semibold tabular-nums ${
                        simDelta > 0
                          ? 'text-emerald-400'
                          : simDelta < 0
                          ? 'text-rose-400'
                          : 'text-stone-400'
                      }`}
                    >
                      Community: {formatOverallScore(simCommunityAvg)} {simArrow}
                    </div>
                  ) : (
                    <div className="text-[10px] text-stone-500">
                      Community line appears at {COMMUNITY_SCORE_THRESHOLD}+ votes
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: Tiers & Authority Scopes */}
      <section className="space-y-4 pt-2">
        <div className="border-b border-stone-800/80 pb-3">
          <span className="text-[11px] uppercase tracking-widest text-amber-400 font-semibold block">
            04 · Classification & Tiers
          </span>
          <h2 className="text-xl sm:text-2xl font-serif font-bold text-stone-100 mt-0.5">
            Tier Brackets & Authority Separation
          </h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {TIERS.map((tier) => (
            <div
              key={tier.tier}
              className="p-3.5 rounded-xl border bg-stone-900/60 space-y-1.5"
              style={{ borderColor: tier.borderColor }}
            >
              <div
                className="text-sm font-extrabold font-serif tracking-wide"
                style={{ color: tier.color }}
              >
                {formatTierBadge(tier.tier)}
              </div>
              <div className="text-xs font-mono font-semibold text-stone-200 tabular-nums">
                {tier.rangeLabel || `${tier.minScore}+`}
              </div>
              <div className="text-[11px] text-stone-400 leading-snug">
                {tier.label}
              </div>
            </div>
          ))}
        </div>

        <p className="text-xs text-stone-400 leading-relaxed max-w-3xl">
          Rankings also separate <strong className="text-stone-200">Famous Rulers</strong> (sovereign heads of state/government with global recognition) from <strong className="text-stone-200">Lesser-Known Rulers</strong> and <strong className="text-stone-200">Non-Rulers</strong> (ministers, field commanders, philosophers, and opposition leaders) so historical statecraft is compared on fair institutional footing.
        </p>
      </section>

      {/* Footer CTA */}
      <div className="pt-4 border-t border-stone-800 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-xs text-stone-400">
          Ready to inspect individual 6-dimension breakdowns or cast your own ratings?
        </p>
        <button
          type="button"
          onClick={onBackToRankings}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-amber-500 hover:bg-amber-400 text-stone-950 font-semibold text-xs transition-colors whitespace-nowrap shrink-0"
        >
          <span>Explore Global Rankings</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
