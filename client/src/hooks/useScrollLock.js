import { useEffect } from 'react';

export function useScrollLock(isLocked) {
  useEffect(() => {
    if (!isLocked) return;

    // Measure scrollbar width before it disappears:
    // window.innerWidth includes the scrollbar, clientWidth does not
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;

    document.body.style.overflow     = 'hidden';
    document.body.style.paddingRight = `${scrollbarWidth}px`;

    return () => {
      document.body.style.overflow     = '';
      document.body.style.paddingRight = '';
    };
  }, [isLocked]);
}