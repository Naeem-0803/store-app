import React, { useEffect, useState } from 'react';
import { getDashboardStats } from '../../api';

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    getDashboardStats()
      .then((res) => setStats(res.data))
      .catch(() => setError('Failed to load stats.'))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div>
      <div className="page-header">
        <div className="page-title">Dashboard</div>
        <div className="page-subtitle">Platform overview at a glance</div>
      </div>

      {loading && <div className="loading-center"><div className="spinner" /></div>}
      {error && <div className="alert alert-error">{error}</div>}

      {stats && (
        <>
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-label">Total Users</div>
              <div className="stat-value">{stats.totalUsers ?? 0}</div>
            </div>
            <div className="stat-card">
              <div className="stat-label">Total Stores</div>
              <div className="stat-value">{stats.totalStores ?? 0}</div>
            </div>
            <div className="stat-card">
              <div className="stat-label">Total Ratings</div>
              <div className="stat-value">{stats.totalRatings ?? 0}</div>
            </div>
          </div>

          <div className="card">
            <div style={{ fontSize: 13.5, color: 'var(--text-secondary)', lineHeight: 1.8 }}>
              <p>Use the sidebar to manage <strong style={{ color: 'var(--text)' }}>users</strong> and <strong style={{ color: 'var(--text)' }}>stores</strong>.</p>
              <p>You can add new users (including admins), create stores, apply filters, and view detailed profiles including store owner ratings.</p>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default AdminDashboard;
