import { useEffect } from 'react';
import { useFocusTrap }   from '../../hooks/useFocusTrap';
import { useScrollLock }  from '../../hooks/useScrollLock';
import styles from './Modal.module.css';

// Modal stays in the DOM at all times — removing it on close would
// kill the CSS exit animation before it plays
export default function Modal({ isOpen, onClose, title, children }) {
  const containerRef = useFocusTrap(isOpen);
  useScrollLock(isOpen);

  useEffect(() => {
    if (!isOpen) return;
    function handleKeyDown(e) {
      if (e.key === 'Escape') onClose();
    }
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  return (
    <div
      className={`${styles.overlay} ${isOpen ? styles.overlayOpen : ''}`}
      onClick={onClose}
      aria-modal="true"
      role="dialog"
      aria-label={title}
    >
      <div
        ref={containerRef}
        className={`${styles.modal} ${isOpen ? styles.modalOpen : ''}`}
        onClick={e => e.stopPropagation()}
      >
        <div className={styles.header}>
          <h2 className={styles.title}>{title}</h2>
          <button
            id="modal-close-btn"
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