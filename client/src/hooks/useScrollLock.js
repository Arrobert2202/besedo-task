import { useEffect } from 'react';

/**
 * Prevents the document body from scrolling when a modal or overlay is open.
 * Automatically compensates for scrollbar width to prevent layout shifting.
 * 
 * @param {boolean} isOpen - Whether the scroll lock should be applied.
 */
export function useScrollLock(isOpen) {
  useEffect(() => {
    if (!isOpen) return;

    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;

    document.body.style.overflow     = 'hidden';
    document.body.style.paddingRight = `${scrollbarWidth}px`;

    return () => {
      document.body.style.overflow     = '';
      document.body.style.paddingRight = '';
    };
  }, [isOpen]);
}
