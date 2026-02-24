import React from 'react';
import Icon from './Icon';

interface Props {
  textScale: number;
  setTextScale: (v: number) => void;
}

export default function TextSizeControls({ textScale, setTextScale }: Props) {
  const decrease = () => setTextScale(Math.max(0.8, textScale - 0.1));
  const increase = () => setTextScale(Math.min(1.4, textScale + 0.1));

  return (
    <div className="flex items-center justify-between">
      <span className="text-sm text-gray-600 dark:text-gray-300">Text size</span>
      <div className="flex items-center gap-1">
        <button
          onClick={decrease}
          disabled={textScale <= 0.8}
          className="p-1 rounded hover:bg-gray-100 dark:hover:bg-sea-800 disabled:opacity-30"
          aria-label="Decrease text size"
        >
          <Icon name="minus" size={16} />
        </button>
        <span className="text-xs w-8 text-center tabular-nums">{Math.round(textScale * 100)}%</span>
        <button
          onClick={increase}
          disabled={textScale >= 1.4}
          className="p-1 rounded hover:bg-gray-100 dark:hover:bg-sea-800 disabled:opacity-30"
          aria-label="Increase text size"
        >
          <Icon name="plus" size={16} />
        </button>
      </div>
    </div>
  );
}
