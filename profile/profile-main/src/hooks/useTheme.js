import { useEffect, useState } from 'react';

export function useTheme() {
  const [isLight, setIsLight] = useState(() => localStorage.getItem('theme') === 'light');

  useEffect(() => {
    const root = document.documentElement;
    if (isLight) root.setAttribute('data-theme', 'light');
    else root.removeAttribute('data-theme');
  }, [isLight]);

  function toggle() {
    setIsLight((prev) => {
      const next = !prev;
      if (next) localStorage.setItem('theme', 'light');
      else localStorage.removeItem('theme');
      return next;
    });
  }

  return { isLight, toggle };
}
