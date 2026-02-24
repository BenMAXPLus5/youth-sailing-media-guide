import React, { useState } from 'react';
import Icon from './Icon';

interface RubricScores {
  sailorNickname: string;
  ageRange: string;
  scenarioId: string;
  keyMessages: number;
  brevity: number;
  bridging: number;
  accuracy: number;
  respect: number;
  safetyPrivacy: number;
  notes: string;
}

const CATEGORIES = [
  { key: 'keyMessages', label: 'Key messages' },
  { key: 'brevity', label: 'Brevity' },
  { key: 'bridging', label: 'Bridging' },
  { key: 'accuracy', label: 'Accuracy' },
  { key: 'respect', label: 'Respect & sportsmanship' },
  { key: 'safetyPrivacy', label: 'Safety & privacy' },
] as const;

const SCORE_LABELS = ['', 'Needs work', 'Developing', 'Good', 'Strong'];

interface Props {
  onSubmit: (scores: RubricScores) => Promise<void>;
}

export default function CoachRubricForm({ onSubmit }: Props) {
  const [form, setForm] = useState<RubricScores>({
    sailorNickname: '',
    ageRange: 'prefer-not-say',
    scenarioId: '',
    keyMessages: 3,
    brevity: 3,
    bridging: 3,
    accuracy: 3,
    respect: 3,
    safetyPrivacy: 3,
    notes: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await onSubmit(form);
      setSubmitted(true);
      setTimeout(() => setSubmitted(false), 3000);
      setForm((f) => ({ ...f, sailorNickname: '', scenarioId: '', notes: '' }));
    } finally {
      setSubmitting(false);
    }
  };

  const updateScore = (key: string, value: number) => {
    setForm((f) => ({ ...f, [key]: value }));
  };

  const total = CATEGORIES.reduce((sum, c) => sum + form[c.key], 0);

  return (
    <form onSubmit={handleSubmit} className="card space-y-4">
      <h3 className="section-heading flex items-center gap-2">
        <Icon name="clipboard" size={22} />
        Assessment Rubric
      </h3>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Sailor nickname (e.g. "Sailor A")
          </label>
          <input
            type="text"
            value={form.sailorNickname}
            onChange={(e) => setForm((f) => ({ ...f, sailorNickname: e.target.value }))}
            placeholder="Sailor A"
            maxLength={30}
            className="w-full px-3 py-2 rounded-lg border border-gray-200 dark:border-sea-700 bg-white dark:bg-sea-900 text-sm"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Age range
          </label>
          <select
            value={form.ageRange}
            onChange={(e) => setForm((f) => ({ ...f, ageRange: e.target.value }))}
            className="w-full px-3 py-2 rounded-lg border border-gray-200 dark:border-sea-700 bg-white dark:bg-sea-900 text-sm"
          >
            <option value="12-13">12–13</option>
            <option value="14-15">14–15</option>
            <option value="16-18">16–18</option>
            <option value="prefer-not-say">Prefer not to say</option>
          </select>
        </div>
      </div>

      {/* Scoring */}
      <div className="space-y-3">
        {CATEGORIES.map(({ key, label }) => (
          <div key={key} className="flex items-center justify-between gap-3">
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300 min-w-[140px]">
              {label}
            </span>
            <div className="flex gap-1">
              {[1, 2, 3, 4].map((score) => (
                <button
                  key={score}
                  type="button"
                  onClick={() => updateScore(key, score)}
                  className={`w-9 h-9 rounded-lg text-sm font-bold transition-colors ${
                    form[key as keyof RubricScores] === score
                      ? 'bg-sea-600 text-white'
                      : 'bg-gray-100 dark:bg-sea-800 text-gray-600 dark:text-gray-400 hover:bg-sea-100'
                  }`}
                  title={SCORE_LABELS[score]}
                  aria-label={`${label}: ${SCORE_LABELS[score]} (${score})`}
                >
                  {score}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="text-right text-sm font-medium text-sea-700 dark:text-sea-300">
        Total: {total} / 24
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
          Notes (optional)
        </label>
        <textarea
          value={form.notes}
          onChange={(e) => setForm((f) => ({ ...f, notes: e.target.value }))}
          rows={2}
          maxLength={500}
          placeholder="Coaching notes..."
          className="w-full px-3 py-2 rounded-lg border border-gray-200 dark:border-sea-700 bg-white dark:bg-sea-900 text-sm"
        />
      </div>

      <button type="submit" disabled={submitting} className="btn-primary">
        <Icon name="check" size={16} />
        {submitting ? 'Saving...' : submitted ? 'Saved!' : 'Save assessment'}
      </button>
    </form>
  );
}
