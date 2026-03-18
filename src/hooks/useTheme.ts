import { useCallback, useEffect } from 'react';

export function useTheme() {
  useEffect(() => {
    const root = document.documentElement;
    const saved = localStorage.getItem('theme');
    if (saved) {
      root.dataset.theme = saved;
    } else if (matchMedia('(prefers-color-scheme: dark)').matches) {
      root.dataset.theme = 'dark';
    }
  }, []);

  const toggle = useCallback(() => {
    const root = document.documentElement;
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    root.dataset.theme = next;
    localStorage.setItem('theme', next);
  }, []);

  return toggle;
}
