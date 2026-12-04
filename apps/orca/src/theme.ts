import { useEffect, useState } from 'react';

import { on } from './orca';

const current = (): 'dark' | 'light' =>
  document.documentElement.classList.contains('light') ? 'light' : 'dark';

/** Orca's light or dark mode: a class on <html> that Orca keeps current, plus its theme event. */
export function useColorScheme(): 'dark' | 'light' {
  const [scheme, setScheme] = useState(current);
  useEffect(() => {
    const observer = new MutationObserver(() => setScheme(current()));
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    const stop = on<{ colorScheme?: string }>('theme', ({ colorScheme }) => {
      if (colorScheme === 'light' || colorScheme === 'dark') setScheme(colorScheme);
    });
    return () => {
      observer.disconnect();
      stop();
    };
  }, []);
  return scheme;
}

/** Whether the system asks for less movement. */
const query =
  typeof matchMedia === 'function' ? matchMedia('(prefers-reduced-motion: reduce)') : null;

export function useReducedMotion(): boolean {
  const [reduced, setReduced] = useState(query?.matches ?? false);
  useEffect(() => {
    if (!query) return;
    const change = () => setReduced(query.matches);
    query.addEventListener('change', change);
    return () => query.removeEventListener('change', change);
  }, []);
  return reduced;
}
