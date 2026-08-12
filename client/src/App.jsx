import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useRecords } from './hooks/useRecords';
import RecordsTable from './components/RecordsTable/RecordsTable';
import Modal from './components/Modal/Modal';
import RecordForm from './components/RecordForm/RecordForm';
import ConfirmDialog from './components/ConfirmDialog/ConfirmDialog';

const API_BASE = 'http://localhost:3001/api/records';

/**
 * The root application component.
 * Manages global state including data fetching, modal visibility, and error handling.
 * Synchronizes the modal state with URL search parameters for shareability.
 * 
 * @returns {import('react').ReactNode}
 */
function App() {
  const { records, loading, error, refetch } = useRecords();
  const [searchParams, setSearchParams] = useSearchParams();
  const [isSaving,     setIsSaving]     = useState(false);
  const [isDeleting,   setIsDeleting]   = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [apiError,     setApiError]     = useState(null);

  const modalMode   = searchParams.get('modal');
  const modalId     = searchParams.get('id');
  const isModalOpen = modalMode !== null && !loading;

  const selectedRecord = useMemo(() => {
    if (modalMode !== 'edit' || !modalId) return null;
    return records.find(r => r.id === parseInt(modalId, 10)) ?? null;
  }, [modalMode, modalId, records]);

  function handleAdd()          { setSearchParams({ modal: 'add' }); }
  function handleEdit(record)   { setSearchParams({ modal: 'edit', id: record.id }); }
  function handleCloseModal()   { setApiError(null); setSearchParams({}); }
  function handleDelete(record) { setDeleteTarget(record); }
  function handleCancelDelete() { setApiError(null); setDeleteTarget(null); }

  async function handleSubmit(formData) {
    setIsSaving(true);
    try {
      const isEdit = modalMode === 'edit' && selectedRecord;
      const url    = isEdit ? `${API_BASE}/${selectedRecord.id}` : API_BASE;
      const method = isEdit ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      if (!res.ok) throw new Error('Failed to save record.');

      await refetch();
      handleCloseModal();
    } catch {
      setApiError('Failed to save. Please try again.');
    } finally {
      setIsSaving(false);
    }
  }

  async function handleConfirmDelete() {
    if (!deleteTarget) return;
    setIsDeleting(true);
    try {
      const res = await fetch(`${API_BASE}/${deleteTarget.id}`, { method: 'DELETE' });
      if (!res.ok) throw new Error('Failed to delete record.');

      await refetch();
      setDeleteTarget(null);
    } catch {
      setApiError('Failed to delete. Please try again.');
    } finally {
      setIsDeleting(false);
    }
  }

  if (loading) return <div className="loading-state">Loading records…</div>;
  if (error)   return <div className="error-state">Error: {error}</div>;

  return (
    <>
      <RecordsTable
        records={records}
        onAdd={handleAdd}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />

      <Modal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        title={modalMode === 'edit' ? 'Edit Record' : 'Add New Record'}
      >
        {apiError && <ErrorBanner message={apiError} />}
        <RecordForm
          key={selectedRecord?.id ?? 'new'}
          record={selectedRecord}
          onSubmit={handleSubmit}
          onCancel={handleCloseModal}
          isLoading={isSaving}
        />
      </Modal>

      <Modal
        isOpen={!!deleteTarget}
        onClose={handleCancelDelete}
        title="Confirm Delete"
      >
        {apiError && <ErrorBanner message={apiError} />}
        {deleteTarget && (
          <ConfirmDialog
            record={deleteTarget}
            onConfirm={handleConfirmDelete}
            onCancel={handleCancelDelete}
            isLoading={isDeleting}
          />
        )}
      </Modal>
    </>
  );
}

/**
 * A simple banner to display global API errors.
 * 
 * @param {Object} props
 * @param {string} props.message - The error message to display.
 */
function ErrorBanner({ message }) {
  return (
    <div className="error-banner">
      {message}
    </div>
  );
}

export default App;
