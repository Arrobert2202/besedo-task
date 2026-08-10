import { useEffect, useRef } from 'react';

// All element types that can receive keyboard focus
const FOCUSABLE_SELECTORS = [
  'button:not([disabled])',
  '[href]',
  'input:not([disabled])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(', ');

export function useFocusTrap(isOpen) {
  const containerRef    = useRef(null);
  const previousFocusRef = useRef(null); // element that had focus before modal opened

  useEffect(() => {
    if (!isOpen) return;

    // Save currently focused element so we can restore it when modal closes
    previousFocusRef.current = document.activeElement;

    // Move focus into the modal on open
    const container = containerRef.current;
    if (!container) return;

    const focusable = [...container.querySelectorAll(FOCUSABLE_SELECTORS)];
    if (focusable.length > 0) focusable[0].focus();

    function handleTab(e) {
      if (e.key !== 'Tab') return;

      const focusable = [...container.querySelectorAll(FOCUSABLE_SELECTORS)];
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last  = focusable[focusable.length - 1];

      if (e.shiftKey) {
        // Shift+Tab on first element → wrap to last
        if (document.activeElement === first) {
          e.preventDefault();
          last.focus();
        }
      } else {
        // Tab on last element → wrap to first
        if (document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    }

    document.addEventListener('keydown', handleTab);

    return () => {
      document.removeEventListener('keydown', handleTab);
      // Restore focus to the element that triggered the modal
      previousFocusRef.current?.focus();
    };
  }, [isOpen]);

  return containerRef;
}