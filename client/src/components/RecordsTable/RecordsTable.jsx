import { useState, useMemo } from 'react';
import styles from './RecordsTable.module.css';

const COLUMNS = [
  { key: 'id',         label: 'ID'         },
  { key: 'firstName',  label: 'First Name'  },
  { key: 'lastName',   label: 'Last Name'   },
  { key: 'email',      label: 'Email'       },
  { key: 'department', label: 'Department'  },
  { key: 'position',   label: 'Position'    },
  { key: 'status',     label: 'Status'      },
  { key: 'salary',     label: 'Salary'      },
  { key: 'startDate',  label: 'Start Date'  },
];

function StatusBadge({ status }) {
  const classMap = {
    'Active':   styles.badgeActive,
    'Remote':   styles.badgeRemote,
    'On Leave': styles.badgeOnLeave,
  };
  return (
    <span className={`${styles.badge} ${classMap[status] ?? ''}`}>
      {status}
    </span>
  );
}

function SortIcon({ colKey, sortConfig }) {
  if (sortConfig.key !== colKey) return <span className={styles.sortInactive}>⇅</span>;
  return (
    <span className={styles.sortActive}>
      {sortConfig.direction === 'asc' ? '↑' : '↓'}
    </span>
  );
}

/**
 * Displays a sortable and filterable table of employee records.
 * Adapts to a card-based layout on smaller screens.
 * 
 * @param {Object} props
 * @param {Array<Object>} props.records - The list of employee records to display.
 * @param {Function} props.onAdd - Callback invoked when a user clicks Add.
 * @param {Function} props.onEdit - Callback invoked when a user clicks Edit on a record.
 * @param {Function} props.onDelete - Callback invoked when a user clicks Delete on a record.
 */
export default function RecordsTable({ records, onAdd, onEdit, onDelete }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [sortConfig,  setSortConfig]  = useState({ key: 'id', direction: 'asc' });

  function handleSort(key) {
    setSortConfig(prev => ({
      key,
      direction: prev.key === key && prev.direction === 'asc' ? 'desc' : 'asc',
    }));
  }

  const displayedRecords = useMemo(() => {
    let result = [...records];

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(record =>
        Object.values(record).some(value =>
          String(value).toLowerCase().includes(q)
        )
      );
    }

    result.sort((a, b) => {
      const aVal = a[sortConfig.key];
      const bVal = b[sortConfig.key];

      if (typeof aVal === 'number') {
        return sortConfig.direction === 'asc' ? aVal - bVal : bVal - aVal;
      }

      const cmp = String(aVal).localeCompare(String(bVal));
      return sortConfig.direction === 'asc' ? cmp : -cmp;
    });

    return result;
  }, [records, searchQuery, sortConfig]);

  return (
    <div className={styles.page}>

      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>Employee Records</h1>
          <p className={styles.subtitle}>
            {displayedRecords.length} of {records.length} records
          </p>
        </div>
        <button id="add-record-btn" className={styles.addButton} onClick={onAdd}>
          + Add Record
        </button>
      </div>

      <div className={styles.searchBar}>
        <span className={styles.searchIcon}>⌕</span>
        <input
          id="search-input"
          type="text"
          className={styles.searchInput}
          placeholder="Search by name, email, department, status…"
          value={searchQuery}
          onChange={e => setSearchQuery(e.target.value)}
        />
        {searchQuery && (
          <button
            className={styles.clearBtn}
            onClick={() => setSearchQuery('')}
            aria-label="Clear search"
          >
            ✕
          </button>
        )}
      </div>

      {/* Card layout — shown on mobile via CSS, hidden on larger screens */}
      <div className={styles.cardList}>
        {displayedRecords.length === 0 ? (
          <p className={styles.noResults}>No records match &quot;{searchQuery}&quot;</p>
        ) : (
          displayedRecords.map(record => (
            <div key={record.id} className={styles.card}>
              <div className={styles.cardName}>{record.firstName} {record.lastName}</div>
              <div className={styles.cardEmail}>{record.email}</div>
              <div className={styles.cardMeta}>
                <div className={styles.cardMetaItem}>
                  <span className={styles.cardMetaLabel}>Department</span>
                  <span className={styles.cardMetaValue}>{record.department}</span>
                </div>
                <div className={styles.cardMetaItem}>
                  <span className={styles.cardMetaLabel}>Position</span>
                  <span className={styles.cardMetaValue}>{record.position}</span>
                </div>
                <div className={styles.cardMetaItem}>
                  <span className={styles.cardMetaLabel}>Salary</span>
                  <span className={styles.cardMetaValue}>${record.salary.toLocaleString()}</span>
                </div>
                <div className={styles.cardMetaItem}>
                  <span className={styles.cardMetaLabel}>Start Date</span>
                  <span className={styles.cardMetaValue}>{record.startDate}</span>
                </div>
                <div className={`${styles.cardMetaItem} ${styles.cardMetaWide}`}>
                  <span className={styles.cardMetaLabel}>Status</span>
                  <span className={styles.cardMetaValue}>
                    <StatusBadge status={record.status} />
                  </span>
                </div>
              </div>
              <div className={styles.cardActions}>
                <button
                  className={styles.editBtn}
                  onClick={() => onEdit(record)}
                  aria-label={`Edit ${record.firstName} ${record.lastName}`}
                >
                  Edit
                </button>
                <button
                  className={styles.deleteBtn}
                  onClick={() => onDelete(record)}
                  aria-label={`Delete ${record.firstName} ${record.lastName}`}
                >
                  Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Full table — hidden on mobile via CSS, shown on larger screens */}
      <div className={styles.tableContainer}>
        <table className={styles.table}>
          <thead>
            <tr>
              {COLUMNS.map(col => (
                <th
                  key={col.key}
                  className={`${styles.th} ${sortConfig.key === col.key ? styles.thSorted : ''}`}
                  onClick={() => handleSort(col.key)}
                  aria-sort={
                    sortConfig.key === col.key
                      ? sortConfig.direction === 'asc' ? 'ascending' : 'descending'
                      : 'none'
                  }
                >
                  <span className={styles.thInner}>
                    {col.label}
                    <SortIcon colKey={col.key} sortConfig={sortConfig} />
                  </span>
                </th>
              ))}
              <th className={styles.thActions}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {displayedRecords.length === 0 ? (
              <tr>
                <td colSpan={COLUMNS.length + 1} className={styles.noResults}>
                  No records match &quot;{searchQuery}&quot;
                </td>
              </tr>
            ) : (
              displayedRecords.map(record => (
                <tr key={record.id} className={styles.tr}>
                  <td className={styles.td}>{record.id}</td>
                  <td className={styles.td}>{record.firstName}</td>
                  <td className={styles.td}>{record.lastName}</td>
                  <td className={`${styles.td} ${styles.email}`}>{record.email}</td>
                  <td className={styles.td}>{record.department}</td>
                  <td className={styles.td}>{record.position}</td>
                  <td className={styles.td}><StatusBadge status={record.status} /></td>
                  <td className={styles.td}>${record.salary.toLocaleString()}</td>
                  <td className={styles.td}>{record.startDate}</td>
                  <td className={styles.tdActions}>
                    <div className={styles.actions}>
                      <button
                        id={`edit-btn-${record.id}`}
                        className={styles.editBtn}
                        onClick={() => onEdit(record)}
                        aria-label={`Edit ${record.firstName} ${record.lastName}`}
                      >
                        Edit
                      </button>
                      <button
                        id={`delete-btn-${record.id}`}
                        className={styles.deleteBtn}
                        onClick={() => onDelete(record)}
                        aria-label={`Delete ${record.firstName} ${record.lastName}`}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

    </div>
  );
}
