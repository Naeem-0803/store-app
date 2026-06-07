import React, { useEffect, useState } from 'react';
import { getOwnerDashboard } from '../../api';
import StarRating from '../../components/StarRating';
import SortableTable from '../../components/SortableTable';

const columns = [
  { key: 'name', label: 'User', render: (v) => <strong>{v}</strong> },
  { key: 'email', label: 'Email' },
  { key: 'rating', label: 'Rating', render: (v) => <StarRating value={v} readOnly size="sm" /> },
  { key: 'createdAt', label: 'Submitted', render: (v) => v ? new Date(v).toLocaleDateString() : '—' },
];

const OwnerDashboard = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    getOwnerDashboard()
      .then((res) => setData(res.data))
      .catch(() => setError('Failed to load dashboard.'))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div>
      <div className="page-header">
        <div className="page-title">Store Dashboard</div>
        <div className="page-subtitle">Your store's rating overview</div>
      </div>

      {loading && <div className="loading-center"><div className="spinner" /></div>}
      {error && <div className="alert alert-error">{error}</div>}

      {data && (
        <>
          <div className="stats-grid" style={{ gridTemplateColumns: '1fr 1fr' }}>
            <div className="stat-card">
              <div className="stat-label">Average Rating</div>
              <div style={{ marginTop: 8 }}>
                <StarRating value={data.averageRating} readOnly size="lg" />
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-label">Total Ratings</div>
              <div className="stat-value">{data.totalRatings ?? 0}</div>
            </div>
          </div>

          <div className="page-header" style={{ marginTop: 8 }}>
            <div className="page-title" style={{ fontSize: 17 }}>Users who rated your store</div>
          </div>

          <div className="card" style={{ padding: 0 }}>
            <SortableTable
              columns={columns}
              data={data.ratings || []}
              emptyMessage="No ratings yet"
            />
          </div>
        </>
      )}
    </div>
  );
};

export default OwnerDashboard;
