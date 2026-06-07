import React, { useEffect, useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { getAdminStores } from '../../api';
import SortableTable from '../../components/SortableTable';
import StarRating from '../../components/StarRating';

const AdminStores = () => {
  const navigate = useNavigate();
  const [stores, setStores] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  const fetchStores = useCallback(() => {
    setLoading(true);
    getAdminStores({ name: search })
      .then((res) => setStores(res.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [search]);

  useEffect(() => { fetchStores(); }, [fetchStores]);

  const columns = [
    { key: 'name', label: 'Store Name', render: (v) => <strong>{v}</strong> },
    { key: 'email', label: 'Email' },
    { key: 'address', label: 'Address', render: (v) => <span style={{ maxWidth: 200, display: 'block', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{v}</span> },
    { key: 'averageRating', label: 'Rating', render: (v) => <StarRating value={v} readOnly size="sm" /> },
  ];

  return (
    <div>
      <div className="page-header">
        <div className="page-title">Stores</div>
        <div className="page-subtitle">All registered stores and their ratings</div>
      </div>

      <div className="toolbar">
        <div className="search-wrapper">
          <span className="search-icon">⌕</span>
          <input
            className="search-input"
            placeholder="Search by name…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="toolbar-spacer" />
        <button className="btn btn-primary btn-sm" onClick={() => navigate('/admin/add-store')}>
          + Add Store
        </button>
      </div>

      <div className="card" style={{ padding: 0 }}>
        {loading
          ? <div className="loading-center"><div className="spinner" /></div>
          : <SortableTable columns={columns} data={stores} emptyMessage="No stores found" />
        }
      </div>
    </div>
  );
};

export default AdminStores;
