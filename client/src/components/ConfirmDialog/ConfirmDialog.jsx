import styles from './ConfirmDialog.module.css';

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