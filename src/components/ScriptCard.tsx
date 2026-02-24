import React, { useState, useCallback } from 'react';
import Icon from './Icon';

interface ScriptCardProps {
  title: string;
  scenario: string;
  script: string;
  example?: { question: string; answer: string };
  tip?: string;
}

export default function ScriptCard({ title, scenario, script, example, tip }: ScriptCardProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(script);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback for older browsers
      const ta = document.createElement('textarea');
      ta.value = script;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  }, [script]);

  return (
    <div className="card">
      <div className="flex items-start justify-between gap-2 mb-3">
        <div>
          <h4 className="font-semibold text-sea-800 dark:text-sea-200">{title}</h4>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">{scenario}</p>
        </div>
        <button
          onClick={handleCopy}
          className="btn-secondary text-xs shrink-0"
          aria-label={copied ? 'Copied' : 'Copy script'}
        >
          <Icon name={copied ? 'check' : 'copy'} size={14} />
          {copied ? 'Copied' : 'Copy'}
        </button>
      </div>

      <div className="bg-sea-50 dark:bg-sea-950 rounded-lg p-3 text-sm text-gray-700 dark:text-gray-300 mb-3 whitespace-pre-wrap">
        {script}
      </div>

      {example && (
        <div className="space-y-2 text-sm">
          <p className="font-medium text-gray-700 dark:text-gray-300">
            <span className="text-coral-600">Q:</span> "{example.question}"
          </p>
          <p className="text-gray-600 dark:text-gray-400">
            <span className="text-sea-600 font-medium">A:</span> "{example.answer}"
          </p>
        </div>
      )}

      {tip && (
        <p className="mt-3 text-xs text-sand-700 dark:text-sand-400 bg-sand-50 dark:bg-sand-900/20 rounded-lg p-2">
          Tip: {tip}
        </p>
      )}
    </div>
  );
}
