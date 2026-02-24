import React from 'react';
import HeaderBar from '../../components/HeaderBar';
import BottomNav from '../../components/BottomNav';

interface ShellProps {
  darkMode: boolean;
  setDarkMode: (v: boolean) => void;
  reducedMotion: boolean;
  setReducedMotion: (v: boolean) => void;
  textScale: number;
  setTextScale: (v: number) => void;
  children: React.ReactNode;
}

export default function Shell({
  darkMode,
  setDarkMode,
  reducedMotion,
  setReducedMotion,
  textScale,
  setTextScale,
  children,
}: ShellProps) {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Skip link for keyboard users */}
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <HeaderBar
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        reducedMotion={reducedMotion}
        setReducedMotion={setReducedMotion}
        textScale={textScale}
        setTextScale={setTextScale}
      />

      <main
        id="main-content"
        className="flex-1 pt-16 pb-20 md:pb-6 px-4 max-w-5xl mx-auto w-full"
        tabIndex={-1}
      >
        {children}
      </main>

      {/* Bottom nav on mobile only */}
      <div className="md:hidden">
        <BottomNav />
      </div>
    </div>
  );
}
