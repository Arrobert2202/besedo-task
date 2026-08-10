import { useRecords } from './hooks/useRecords';
import RecordsTable from './components/RecordsTable/RecordsTable';

function App() {
  const { records, loading, error } = useRecords();

  if (loading) {
    return <div className="loading-state">Loading records...</div>;
  }

  if (error) {
    return <div className="error-state">{error}</div>;
  }

  return (
    <RecordsTable
      records={records}
      onAdd={()    => console.log('TODO: open add modal')}
      onEdit={(r)  => console.log('TODO: open edit modal', r)}
      onDelete={(r)=> console.log('TODO: open delete modal', r)}
    />
  );
}

export default App;