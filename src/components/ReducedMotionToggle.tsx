import React from 'react';

interface Props {
  reducedMotion: boolean;
  setReducedMotion: (v: boolean) => void;
}

export default function ReducedMotionToggle({ reducedMotion, setReducedMotion }: Props) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-sm text-gray-600 dark:text-gray-300">Reduce motion</span>
      <button
        onClick={() => setReducedMotion(!reducedMotion)}
        className="relative w-11 h-6 bg-gray-200 dark:bg-sea-700 rounded-full transition-colors"
        role="switch"
        aria-checked={reducedMotion}
        aria-label="Toggle reduced motion"
      >
        <span
          className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform ${
            reducedMotion ? 'translate-x-5' : ''
          }`}
        />
      </button>
    </div>
  );
}
