'use client';

import { useTheme } from 'fumadocs-ui/provider/base';
import { Moon, Sun } from 'lucide-react';

export function ThemeToggle({ className = '' }: { className?: string }) {
  const { resolvedTheme, setTheme } = useTheme();

  return (
    <button
      type="button"
      aria-label="Toggle Theme"
      className={`theme-toggle inline-flex shrink-0 items-center rounded-full border p-1 ${className}`}
      onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}
    >
      <Sun className="theme-toggle-light" aria-hidden="true" />
      <Moon className="theme-toggle-dark" aria-hidden="true" />
    </button>
  );
}
