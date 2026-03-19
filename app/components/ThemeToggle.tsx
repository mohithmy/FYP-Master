'use client';

import { useEffect, useState } from 'react';

type Theme = 'light' | 'dark';

function getSystemTheme(): Theme {
  if (typeof window === 'undefined') return 'light';
  return window.matchMedia &&
    window.matchMedia('(prefers-color-scheme: dark)').matches
    ? 'dark'
    : 'light';
}

export default function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>('light');

  useEffect(() => {
    const stored = typeof window !== 'undefined'
      ? (window.localStorage.getItem('theme') as Theme | null)
      : null;
    const initial = stored || getSystemTheme();
    setTheme(initial);
    if (typeof document !== 'undefined') {
      document.documentElement.dataset.theme = initial;
    }
  }, []);

  const toggle = () => {
    const next: Theme = theme === 'light' ? 'dark' : 'light';
    setTheme(next);
    if (typeof document !== 'undefined') {
      document.documentElement.dataset.theme = next;
    }
    if (typeof window !== 'undefined') {
      window.localStorage.setItem('theme', next);
    }
  };

  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Toggle dark mode"
      className="inline-flex items-center rounded-full border border-white/40 bg-white/70 px-3 py-1 text-xs font-medium text-gray-800 shadow-sm backdrop-blur hover:bg-white transition"
    >
      <span
        className={`mr-2 inline-flex h-4 w-4 items-center justify-center rounded-full text-[0.6rem] ${
          isDark ? 'bg-gray-900 text-yellow-300' : 'bg-yellow-300 text-gray-900'
        }`}
      >
        {isDark ? '🌙' : '☀️'}
      </span>
      <span>{isDark ? 'Dark mode' : 'Light mode'}</span>
    </button>
  );
}

