import React, { useState, useEffect } from 'react';
import AppRoutes from './routes';
import Shell from './layouts/Shell';

export default function App() {
  const [darkMode, setDarkMode] = useState(() => {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem('darkMode');
      if (stored !== null) return stored === 'true';
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    }
    return false;
  });

  const [reducedMotion, setReducedMotion] = useState(() => {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem('reducedMotion');
      if (stored !== null) return stored === 'true';
      return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }
    return false;
  });

  const [textScale, setTextScale] = useState(() => {
    if (typeof window !== 'undefined') {
      return Number(localStorage.getItem('textScale')) || 1;
    }
    return 1;
  });

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
    localStorage.setItem('darkMode', String(darkMode));
  }, [darkMode]);

  useEffect(() => {
    document.documentElement.classList.toggle('reduced-motion', reducedMotion);
    localStorage.setItem('reducedMotion', String(reducedMotion));
  }, [reducedMotion]);

  useEffect(() => {
    document.documentElement.style.setProperty('--text-scale', String(textScale));
    localStorage.setItem('textScale', String(textScale));
  }, [textScale]);

  return (
    <Shell
      darkMode={darkMode}
      setDarkMode={setDarkMode}
      reducedMotion={reducedMotion}
      setReducedMotion={setReducedMotion}
      textScale={textScale}
      setTextScale={setTextScale}
    >
      <AppRoutes />
    </Shell>
  );
}
