import React, { useState } from 'react';
import Icon from './Icon';
import { getConsent, setConsent, type ConsentState } from '../lib/consent';

interface ConsentGateProps {
  children: React.ReactNode;
  feature: 'recording' | 'upload';
  onConsented?: () => void;
}

export default function ConsentGate({ children, feature, onConsented }: ConsentGateProps) {
  const [consent, setConsentState] = useState<ConsentState>(getConsent);
  const [ageGroup, setAgeGroup] = useState<'under13' | '13plus' | null>(null);
  const [parentConfirmed, setParentConfirmed] = useState(false);

  const isConsented = feature === 'recording' ? consent.recording : consent.upload;

  if (isConsented) {
    return <>{children}</>;
  }

  const canProceed = ageGroup === '13plus' || (ageGroup === 'under13' && parentConfirmed);

  const handleConsent = () => {
    if (!canProceed) return;
    const updated = setConsent(feature, true);
    setConsentState(updated);
    onConsented?.();
  };

  return (
    <div className="card border-sand-300 dark:border-sand-700">
      <div className="flex items-start gap-3">
        <div className="shrink-0 w-10 h-10 rounded-full bg-sand-100 dark:bg-sand-900 flex items-center justify-center">
          <Icon name="shield" size={20} className="text-sand-600" />
        </div>
        <div className="flex-1">
          <h3 className="font-semibold text-sea-900 dark:text-sea-100 mb-1">
            Quick Safety Check
          </h3>
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
            {feature === 'recording'
              ? 'Recording is optional. Use a nickname only. Don\'t share private info (full name, exact location, hotel, injuries).'
              : 'Uploading is optional. Only upload with permission. Your clip will be stored securely with a retention period.'}
          </p>

          {/* Age selection */}
          <div className="mb-4">
            <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">How old are you?</p>
            <div className="flex gap-2">
              <button
                onClick={() => setAgeGroup('under13')}
                className={`px-3 py-1.5 rounded-lg text-sm border transition-colors ${
                  ageGroup === 'under13'
                    ? 'border-sea-500 bg-sea-50 text-sea-700 dark:bg-sea-800 dark:text-sea-300'
                    : 'border-gray-200 dark:border-sea-700'
                }`}
              >
                Under 13
              </button>
              <button
                onClick={() => setAgeGroup('13plus')}
                className={`px-3 py-1.5 rounded-lg text-sm border transition-colors ${
                  ageGroup === '13plus'
                    ? 'border-sea-500 bg-sea-50 text-sea-700 dark:bg-sea-800 dark:text-sea-300'
                    : 'border-gray-200 dark:border-sea-700'
                }`}
              >
                13 or older
              </button>
            </div>
          </div>

          {/* Under-13 parental confirmation */}
          {ageGroup === 'under13' && (
            <label className="flex items-start gap-2 mb-4 p-3 bg-sand-50 dark:bg-sand-900/30 rounded-lg">
              <input
                type="checkbox"
                checked={parentConfirmed}
                onChange={(e) => setParentConfirmed(e.target.checked)}
                className="mt-0.5 rounded border-gray-300"
              />
              <span className="text-sm text-gray-700 dark:text-gray-300">
                My parent or guardian is with me and says it is OK to {feature === 'recording' ? 'record' : 'upload'}.
              </span>
            </label>
          )}

          <button
            onClick={handleConsent}
            disabled={!canProceed}
            className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Icon name="check" size={16} />
            I understand — continue
          </button>
        </div>
      </div>
    </div>
  );
}
