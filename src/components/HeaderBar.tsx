import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from './Icon';
import DarkModeToggle from './DarkModeToggle';
import TextSizeControls from './TextSizeControls';
import ReducedMotionToggle from './ReducedMotionToggle';

interface HeaderBarProps {
  darkMode: boolean;
  setDarkMode: (v: boolean) => void;
  reducedMotion: boolean;
  setReducedMotion: (v: boolean) => void;
  textScale: number;
  setTextScale: (v: number) => void;
}

export default function HeaderBar({
  darkMode,
  setDarkMode,
  reducedMotion,
  setReducedMotion,
  textScale,
  setTextScale,
}: HeaderBarProps) {
  const [settingsOpen, setSettingsOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-40 bg-white/95 dark:bg-sea-950/95 backdrop-blur-sm border-b border-gray-200 dark:border-sea-800 no-print">
      <div className="flex items-center justify-between h-14 px-4 max-w-5xl mx-auto">
        <Link to="/" className="flex items-center gap-2 font-display font-bold text-sea-700 dark:text-sea-300">
          <Icon name="sailboat" size={28} />
          <span className="hidden sm:inline">Youth Sailing Media Guide</span>
          <span className="sm:hidden">Media Guide</span>
        </Link>

        <div className="flex items-center gap-2">
          {/* Desktop nav links */}
          <nav className="hidden md:flex items-center gap-1" aria-label="Desktop navigation">
            <Link to="/guide" className="px-3 py-1.5 text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-sea-600 rounded-lg">Guide</Link>
            <Link to="/scenarios" className="px-3 py-1.5 text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-sea-600 rounded-lg">Scenarios</Link>
            <Link to="/practice" className="px-3 py-1.5 text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-sea-600 rounded-lg">Practice</Link>
            <Link to="/resources" className="px-3 py-1.5 text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-sea-600 rounded-lg">Resources</Link>
            <Link to="/dashboard" className="px-3 py-1.5 text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-sea-600 rounded-lg">Dashboard</Link>
            <Link to="/about" className="px-3 py-1.5 text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-sea-600 rounded-lg">About</Link>
          </nav>

          {/* Settings toggle */}
          <button
            onClick={() => setSettingsOpen(!settingsOpen)}
            className="p-2 rounded-lg text-gray-500 hover:bg-gray-100 dark:hover:bg-sea-800"
            aria-label="Accessibility settings"
            aria-expanded={settingsOpen}
          >
            <Icon name="sun" size={20} />
          </button>
        </div>
      </div>

      {/* Settings panel */}
      {settingsOpen && (
        <div className="absolute top-14 right-2 w-64 bg-white dark:bg-sea-900 border border-gray-200 dark:border-sea-700 rounded-xl shadow-lg p-4 animate-fade-in">
          <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">Settings</h3>
          <div className="space-y-3">
            <DarkModeToggle darkMode={darkMode} setDarkMode={setDarkMode} />
            <TextSizeControls textScale={textScale} setTextScale={setTextScale} />
            <ReducedMotionToggle reducedMotion={reducedMotion} setReducedMotion={setReducedMotion} />
          </div>
        </div>
      )}
    </header>
  );
}
