import { useEffect } from 'react';
import { useFocusTrap }  from '../../hooks/useFocusTrap';
import { useScrollLock } from '../../hooks/useScrollLock';
import styles from './Modal.module.css';

/**
 * A reusable modal dialog component that manages its own focus trap and scroll lock.
 * Kept in the DOM while hidden to preserve CSS exit animations.
 * 
 * @param {Object} props
 * @param {boolean} props.isOpen - Determines if the modal is visible.
 * @param {Function} props.onClose - Callback triggered when the modal should close.
 * @param {string} props.title - The heading text of the modal.
 * @param {import('react').ReactNode} props.children - Modal content.
 */
export default function Modal({ isOpen, onClose, title, children }) {
  const containerRef = useFocusTrap(isOpen);
  useScrollLock(isOpen);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  return (
    <div
      className={`${styles.overlay} ${isOpen ? styles.overlayOpen : ''}`}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={title}
      inert={!isOpen ? true : undefined}
    >
      {/* stopPropagation keeps clicks inside the modal from hitting the overlay */}
      <div
        ref={containerRef}
        className={`${styles.modal} ${isOpen ? styles.modalOpen : ''}`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className={styles.header}>
          <h2 className={styles.title}>{title}</h2>
          <button
            className={styles.closeBtn}
            onClick={onClose}
            aria-label="Close modal"
          >
            ✕
          </button>
        </div>
        <div className={styles.body}>
          {children}
        </div>
      </div>
    </div>
  );
}
