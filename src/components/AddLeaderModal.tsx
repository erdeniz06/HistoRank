import React, { useState } from 'react';
import { EraKey, Leader, LeaderScores } from '../types';
import { DIMENSIONS, ERAS } from '../data/leaders';
import { getRecommendedBooks } from '../data/leaderBooks';
import {
  containsProfanity,
  LEADER_INPUT_LIMITS,
  sanitizeField,
} from '../utils/inputValidation';
import { X, Plus, AlertCircle } from 'lucide-react';

interface AddLeaderModalProps {
  onClose: () => void;
  onAddLeader: (leader: Leader) => void;
}

export const AddLeaderModal: React.FC<AddLeaderModalProps> = ({
  onClose,
  onAddLeader,
}) => {
  const [formError, setFormError] = useState<string | null>(null);
  const [name, setName] = useState('');
  const [title, setTitle] = useState('');
  const [country, setCountry] = useState('United States');
  const [flag, setFlag] = useState('🇺🇸');
  const [century, setCentury] = useState('20th c.');
  const [era, setEra] = useState<EraKey>('20th');
  const [yearsActive, setYearsActive] = useState('');
  const [summary, setSummary] = useState('');
  const [famousQuote, setFamousQuote] = useState('');
  const [scores, setScores] = useState<LeaderScores>({
    military: 75,
    economy: 75,
    societal: 75,
    diplomacy: 75,
    leadership: 75,
    legacy: 75,
  });

  const handleScoreChange = (key: keyof LeaderScores, val: number) => {
    setScores((prev) => ({ ...prev, [key]: val }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    const cleanName = sanitizeField(name, LEADER_INPUT_LIMITS.name);
    const cleanTitle = sanitizeField(title, LEADER_INPUT_LIMITS.title);
    const cleanCountry = sanitizeField(country, LEADER_INPUT_LIMITS.country);
    const cleanFlag = sanitizeField(flag, LEADER_INPUT_LIMITS.flag);
    const cleanCentury = sanitizeField(century, LEADER_INPUT_LIMITS.century);
    const cleanYears = sanitizeField(yearsActive, LEADER_INPUT_LIMITS.yearsActive);
    const cleanSummary = sanitizeField(summary, LEADER_INPUT_LIMITS.summary);
    const cleanQuote = sanitizeField(famousQuote, LEADER_INPUT_LIMITS.famousQuote);

    if (cleanName.length < 2) {
      setFormError('Please enter a valid figure name (at least 2 characters, without HTML tags).');
      return;
    }

    const fieldsToCheck = [
      cleanName,
      cleanTitle,
      cleanCountry,
      cleanCentury,
      cleanYears,
      cleanSummary,
      cleanQuote,
    ];
    if (fieldsToCheck.some((f) => containsProfanity(f))) {
      setFormError('Submission rejected: please remove inappropriate or offensive language.');
      return;
    }

    const slug = cleanName
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 40) || 'figure';

    const newLeader: Leader = {
      id: `custom-${Date.now()}-${slug}`,
      name: cleanName,
      title: cleanTitle || 'Historical Statesperson',
      country: cleanCountry || 'World',
      countryCode: 'CUSTOM',
      flag: cleanFlag || '👑',
      century: cleanCentury || '20th c.',
      era: era || '20th',
      yearsActive: cleanYears || 'Not specified',
      category: 'custom',
      defaultScores: scores,
      summary: cleanSummary || 'Historical figure added locally by user.',
      keyAchievements: ['Added locally for personal historical evaluation.'],
      controversies: ['Historical controversies to be evaluated by the user.'],
      famousQuote: cleanQuote || undefined,
      isCustom: true,
    };
    newLeader.recommendedBooks = getRecommendedBooks(newLeader);

    onAddLeader(newLeader);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm overflow-y-auto">
      <div
        className="relative w-full max-w-2xl rounded-2xl bg-stone-900 border border-stone-800 shadow-2xl p-6 text-stone-100 my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between pb-4 border-b border-stone-800">
          <div>
            <h3 className="text-xl font-serif font-bold text-stone-100">
              Add New Historical Figure
            </h3>
            <p className="text-xs text-stone-400 mt-0.5">
              Add any world or national political figure to the archive and score them
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-stone-400 hover:text-white hover:bg-stone-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4 max-h-[75vh] overflow-y-auto pr-1">
          {/* Name & Title */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-stone-300 mb-1">
                Leader Name *
              </label>
              <input
                type="text"
                required
                maxLength={LEADER_INPUT_LIMITS.name}
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (formError) setFormError(null);
                }}
                placeholder="e.g., Charles de Gaulle, Abraham Lincoln..."
                className="w-full px-3 py-2 text-xs bg-stone-950 border border-stone-800 rounded-lg text-stone-200 focus:outline-none focus:border-amber-500"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-stone-300 mb-1">
                Title / Office
              </label>
              <input
                type="text"
                maxLength={LEADER_INPUT_LIMITS.title}
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g., President, Prime Minister, Roman Emperor..."
                className="w-full px-3 py-2 text-xs bg-stone-950 border border-stone-800 rounded-lg text-stone-200 focus:outline-none focus:border-amber-500"
              />
            </div>
          </div>

          {/* Country, Flag & Era */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-medium text-stone-300 mb-1">
                Country / Civilization
              </label>
              <input
                type="text"
                maxLength={LEADER_INPUT_LIMITS.country}
                value={country}
                onChange={(e) => setCountry(e.target.value)}
                placeholder="United States, France, Rome..."
                className="w-full px-3 py-2 text-xs bg-stone-950 border border-stone-800 rounded-lg text-stone-200 focus:outline-none focus:border-amber-500"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-stone-300 mb-1">
                Flag / Emblem (Emoji)
              </label>
              <input
                type="text"
                maxLength={LEADER_INPUT_LIMITS.flag}
                value={flag}
                onChange={(e) => setFlag(e.target.value)}
                placeholder="🇺🇸, 🇫🇷, 🇩🇪, 🏛️, 👑..."
                className="w-full px-3 py-2 text-xs bg-stone-950 border border-stone-800 rounded-lg text-stone-200 focus:outline-none focus:border-amber-500"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-stone-300 mb-1">
                Era
              </label>
              <select
                value={era}
                onChange={(e) => setEra(e.target.value as EraKey)}
                className="w-full px-3 py-2 text-xs bg-stone-950 border border-stone-800 rounded-lg text-stone-200 focus:outline-none"
              >
                {ERAS.filter((e) => e.key !== 'all').map((e) => (
                  <option key={e.key} value={e.key}>
                    {e.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Century & Active Years */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-stone-300 mb-1">
                Century
              </label>
              <input
                type="text"
                maxLength={LEADER_INPUT_LIMITS.century}
                value={century}
                onChange={(e) => setCentury(e.target.value)}
                placeholder="e.g., 20th c., 19th c., 1st c. BCE..."
                className="w-full px-3 py-2 text-xs bg-stone-950 border border-stone-800 rounded-lg text-stone-200 focus:outline-none focus:border-amber-500"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-stone-300 mb-1">
                Years in Power / Active
              </label>
              <input
                type="text"
                maxLength={LEADER_INPUT_LIMITS.yearsActive}
                value={yearsActive}
                onChange={(e) => setYearsActive(e.target.value)}
                placeholder="e.g., 1989 – 1993"
                className="w-full px-3 py-2 text-xs bg-stone-950 border border-stone-800 rounded-lg text-stone-200 focus:outline-none focus:border-amber-500"
              />
            </div>
          </div>

          {/* Summary */}
          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="block text-xs font-medium text-stone-300">
                Historical Summary & Impact
              </label>
              <span className="text-[11px] font-mono text-stone-500 tabular-nums">
                {summary.length}/{LEADER_INPUT_LIMITS.summary}
              </span>
            </div>
            <textarea
              rows={2}
              maxLength={LEADER_INPUT_LIMITS.summary}
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              placeholder="Core policies, historical context, and role..."
              className="w-full px-3 py-2 text-xs bg-stone-950 border border-stone-800 rounded-lg text-stone-200 focus:outline-none focus:border-amber-500 resize-none"
            />
          </div>

          {/* Quote */}
          <div>
            <label className="block text-xs font-medium text-stone-300 mb-1">
              Famous Quote (Optional)
            </label>
            <input
              type="text"
              maxLength={LEADER_INPUT_LIMITS.famousQuote}
              value={famousQuote}
              onChange={(e) => setFamousQuote(e.target.value)}
              placeholder="e.g., The only thing we have to fear is fear itself."
              className="w-full px-3 py-2 text-xs bg-stone-950 border border-stone-800 rounded-lg text-stone-200 focus:outline-none focus:border-amber-500"
            />
          </div>

          {/* 6 Dimension Sliders */}
          <div className="pt-3 border-t border-stone-800">
            <h4 className="text-xs font-semibold text-stone-300 mb-3">
              Initial Dimension Scores (0 – 100)
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {DIMENSIONS.map((dim) => (
                <div
                  key={dim.key}
                  className="p-2.5 rounded-lg bg-stone-950 border border-stone-800"
                >
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="text-stone-300">{dim.shortLabel}</span>
                    <span className="font-mono font-bold text-amber-400">
                      {scores[dim.key]}
                    </span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={scores[dim.key]}
                    onChange={(e) =>
                      handleScoreChange(dim.key, parseInt(e.target.value, 10))
                    }
                    className="w-full h-1 bg-stone-800 rounded appearance-none cursor-pointer accent-amber-500"
                  />
                </div>
              ))}
            </div>
          </div>

          {formError && (
            <div className="flex items-center gap-2 p-2.5 rounded-lg bg-rose-950/50 border border-rose-700/60 text-xs text-rose-200">
              <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
              <span>{formError}</span>
            </div>
          )}

          {/* Submit Action */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-4 border-t border-stone-800">
            <span className="text-[11px] text-stone-500">
              Saved privately to your browser — never published to public rankings.
            </span>
            <div className="flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-xs font-medium text-stone-400 hover:text-white rounded-lg transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="flex items-center gap-1.5 px-4 py-2 bg-amber-500 hover:bg-amber-600 text-stone-950 font-semibold text-xs rounded-lg transition-colors"
              >
                <Plus className="w-4 h-4" />
                <span>Save Figure</span>
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
