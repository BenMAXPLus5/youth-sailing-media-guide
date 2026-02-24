import React from 'react';
import Icon from './Icon';

interface Props {
  darkMode: boolean;
  setDarkMode: (v: boolean) => void;
}

export default function DarkModeToggle({ darkMode, setDarkMode }: Props) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-sm text-gray-600 dark:text-gray-300">Dark mode</span>
      <button
        onClick={() => setDarkMode(!darkMode)}
        className="relative w-11 h-6 bg-gray-200 dark:bg-sea-700 rounded-full transition-colors"
        role="switch"
        aria-checked={darkMode}
        aria-label="Toggle dark mode"
      >
        <span
          className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform flex items-center justify-center ${
            darkMode ? 'translate-x-5' : ''
          }`}
        >
          <Icon name={darkMode ? 'moon' : 'sun'} size={12} className="text-sea-600" />
        </span>
      </button>
    </div>
  );
}
