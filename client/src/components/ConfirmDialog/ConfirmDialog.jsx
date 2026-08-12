import Modal from '../Modal/Modal';
import styles from './ConfirmDialog.module.css';

/**
 * A specialized dialog for confirming destructive actions like record deletion.
 * 
 * @param {Object} props
 * @param {Object} props.record - The record object slated for deletion.
 * @param {Function} props.onConfirm - Callback triggered to finalize deletion.
 * @param {Function} props.onCancel - Callback to abort the action.
 * @param {boolean} props.isLoading - Disables buttons while API is pending.
 */
export default function ConfirmDialog({ record, onConfirm, onCancel, isLoading }) {
  return (
    <div className={styles.wrapper}>
      <p className={styles.message}>
        Are you sure you want to delete{' '}
        <strong>{record.firstName} {record.lastName}</strong>?
        This action cannot be undone.
      </p>
      <div className={styles.actions}>
        <button
          className={styles.cancelBtn}
          onClick={onCancel}
          disabled={isLoading}
        >
          Cancel
        </button>
        <button
          className={styles.confirmBtn}
          onClick={onConfirm}
          disabled={isLoading}
        >
          {isLoading ? 'Deleting...' : 'Yes, Delete'}
        </button>
      </div>
    </div>
  );
}