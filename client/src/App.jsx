import { useState } from 'react';
import { useRecords } from './hooks/useRecords';
import RecordsTable from './components/RecordsTable/RecordsTable';
import Modal from './components/Modal/Modal';

function App() {
  const { records, loading, error } = useRecords();

  // null = closed | 'add' | 'edit'
  const [modalMode, setModalMode]           = useState(null);
  const [selectedRecord, setSelectedRecord] = useState(null);

  const isModalOpen = modalMode !== null;

  function handleAdd() {
    setSelectedRecord(null);
    setModalMode('add');
  }

  function handleEdit(record) {
    setSelectedRecord(record);
    setModalMode('edit');
  }

  function handleDelete(record) {
    console.log('TODO: delete', record);
  }

  function handleCloseModal() {
    setModalMode(null);
    setSelectedRecord(null);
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

      <Modal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        title={modalMode === 'edit' ? 'Edit Record' : 'Add New Record'}
      >
        <p style={{ color: 'var(--text-secondary)' }}>
          {modalMode === 'edit'
            ? `Editing: ${selectedRecord?.firstName} ${selectedRecord?.lastName}`
            : 'Form goes here in Step 14'}
        </p>
      </Modal>
    </>
  );
}

export default App;