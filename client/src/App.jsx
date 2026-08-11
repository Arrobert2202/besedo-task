import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useRecords } from './hooks/useRecords';
import RecordsTable from './components/RecordsTable/RecordsTable';
import Modal from './components/Modal/Modal';
import RecordForm from './components/RecordForm/RecordForm';
import ConfirmDialog from './components/ConfirmDialog/ConfirmDialog';

const API_BASE = 'http://localhost:3001/api/records';

function App() {
  const { records, loading, error, refetch } = useRecords();
  const [searchParams, setSearchParams] = useSearchParams();
  const [isSubmitting, setIsSubmitting]   = useState(false);
  const [deleteTarget, setDeleteTarget]   = useState(null); // record pending deletion
  const [apiError, setApiError]           = useState(null);

  // URL search params are the source of truth for modal state
  const modalMode   = searchParams.get('modal');
  const modalId     = searchParams.get('id');
  const isModalOpen = modalMode !== null;

  // Derive selected record from URL — no extra state needed
  const selectedRecord = useMemo(() => {
    if (modalMode !== 'edit' || !modalId) return null;
    return records.find(r => r.id === parseInt(modalId, 10)) || null;
  }, [modalMode, modalId, records]);

  function handleAdd()          { setSearchParams({ modal: 'add' }); }
  function handleEdit(record)   { setSearchParams({ modal: 'edit', id: record.id }); }
  function handleCloseModal()   { setApiError(null); setSearchParams({}); }
  function handleDelete(record) { setDeleteTarget(record); }
  function handleCancelDelete() { setApiError(null); setDeleteTarget(null); }

  async function handleSubmit(formData) {
    setIsSubmitting(true);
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
    } catch (err) {
      setApiError('Failed to save. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  }

  async function handleConfirmDelete() {
    if (!deleteTarget) return;
    setIsSubmitting(true);
    try {
      const res = await fetch(`${API_BASE}/${deleteTarget.id}`, { method: 'DELETE' });
      if (!res.ok) throw new Error('Failed to delete record.');
      await refetch();
      setDeleteTarget(null);
    } catch (err) {
      setApiError('Failed to delete. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  }

  if (loading) return <div className="loading-state">⏳ Loading records...</div>;
  if (error)   return <div className="error-state">⚠️ {error}</div>;

  return (
    <>
      <RecordsTable
        records={records}
        onAdd={handleAdd}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />

      {/* Add / Edit modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        title={modalMode === 'edit' ? 'Edit Record' : 'Add New Record'}
      >
        {apiError && (
          <div style={{
            margin: '0 0 1rem',
            padding: '0.75rem 1rem',
            background: 'var(--danger-bg)',
            color: 'var(--danger)',
            borderRadius: 'var(--radius-sm)',
            fontSize: '0.875rem'
          }}>
            {apiError}
          </div>
        )}
        <RecordForm
          key={selectedRecord?.id ?? 'new'}
          record={selectedRecord}
          onSubmit={handleSubmit}
          onCancel={handleCloseModal}
          isLoading={isSubmitting}
        />
      </Modal>

      {/* Delete confirmation modal — uses local state, not URL, since it's transient */}
      <Modal
        isOpen={!!deleteTarget}
        onClose={handleCancelDelete}
        title="Confirm Delete"
      >
        {apiError && (
          <div style={{
            margin: '0 0 1rem',
            padding: '0.75rem 1rem',
            background: 'var(--danger-bg)',
            color: 'var(--danger)',
            borderRadius: 'var(--radius-sm)',
            fontSize: '0.875rem'
          }}>
            {apiError}
          </div>
        )}
        {deleteTarget && (
          <ConfirmDialog
            record={deleteTarget}
            onConfirm={handleConfirmDelete}
            onCancel={handleCancelDelete}
            isLoading={isSubmitting}
          />
        )}
      </Modal>
    </>
  );
}

export default App;
