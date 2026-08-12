import { useEffect, useRef } from 'react';

/**
 * Traps keyboard focus within a container element while it is open.
 * Returns focus to the previously active element upon closing.
 * 
 * @param {boolean} isOpen - Whether the focus trap should be active.
 * @returns {import('react').RefObject<HTMLDivElement>} A ref to attach to the trap container.
 */

const FOCUSABLE_SELECTORS = [
  'button:not([disabled])',
  '[href]',
  'input:not([disabled])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(', ');

export function useFocusTrap(isOpen) {
  const containerRef     = useRef(null);
  const previousFocusRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;

    previousFocusRef.current = document.activeElement;

    const container = containerRef.current;
    if (!container) return;

    const focusable = [...container.querySelectorAll(FOCUSABLE_SELECTORS)];
    focusable[0]?.focus();

    function handleTab(e) {
      if (e.key !== 'Tab') return;

      e.preventDefault();

      const focusable = [...container.querySelectorAll(FOCUSABLE_SELECTORS)];
      if (!focusable.length) return;

      const currentIndex = focusable.indexOf(document.activeElement);

      let nextIndex;
      if (e.shiftKey) {
        nextIndex = currentIndex <= 0 ? focusable.length - 1 : currentIndex - 1;
      } else {
        nextIndex = currentIndex === focusable.length - 1 ? 0 : currentIndex + 1;
      }

      focusable[nextIndex].focus();
    }

    document.addEventListener('keydown', handleTab);

    return () => {
      document.removeEventListener('keydown', handleTab);
      previousFocusRef.current?.focus();
    };
  }, [isOpen]);

  return containerRef;
}
