import React, { useState } from 'react';
import Icon from './Icon';

interface RolePlayCardProps {
  number: number;
  title: string;
  prompt: string;
  rules?: string[];
  coachNote?: string;
}

export default function RolePlayCard({ number, title, prompt, rules, coachNote }: RolePlayCardProps) {
  const [revealed, setRevealed] = useState(false);

  return (
    <div className="card">
      <div className="flex items-center gap-2 mb-2">
        <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-sea-100 dark:bg-sea-800 text-sea-700 dark:text-sea-300 text-xs font-bold">
          {number}
        </span>
        <h4 className="font-semibold text-sea-800 dark:text-sea-200">{title}</h4>
      </div>

      <p className="text-sm text-gray-700 dark:text-gray-300 mb-3">{prompt}</p>

      {rules && rules.length > 0 && (
        <ul className="list-disc list-inside text-sm text-gray-600 dark:text-gray-400 mb-3 space-y-1">
          {rules.map((rule, i) => (
            <li key={i}>{rule}</li>
          ))}
        </ul>
      )}

      {coachNote && (
        <div>
          <button
            onClick={() => setRevealed(!revealed)}
            className="text-xs text-sea-600 dark:text-sea-400 font-medium flex items-center gap-1"
          >
            <Icon name={revealed ? 'chevron-down' : 'chevron-right'} size={14} />
            Coach note
          </button>
          {revealed && (
            <p className="mt-1 text-xs text-gray-500 dark:text-gray-400 pl-5 italic">
              {coachNote}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
