import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getUserById } from '../../api';
import StarRating from '../../components/StarRating';

const Field = ({ label, value }) => (
  <div style={{ marginBottom: 16 }}>
    <div style={{ fontSize: 11.5, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: 4 }}>{label}</div>
    <div style={{ color: 'var(--text)', fontSize: 14 }}>{value || '—'}</div>
  </div>
);

const roleBadge = (role) => {
  const map = { admin: 'badge-admin', user: 'badge-user', owner: 'badge-owner' };
  return <span className={`badge ${map[role] || ''}`}>{role}</span>;
};

const UserDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    getUserById(id)
      .then((res) => setUser(res.data))
      .catch(() => setError('User not found.'))
      .finally(() => setLoading(false));
  }, [id]);

  return (
    <div>
      <div className="page-header">
        <button className="btn btn-ghost btn-sm" onClick={() => navigate('/admin/users')} style={{ marginBottom: 12 }}>
          ← Back to users
        </button>
        <div className="page-title">User Details</div>
      </div>

      {loading && <div className="loading-center"><div className="spinner" /></div>}
      {error && <div className="alert alert-error">{error}</div>}

      {user && (
        <div className="card" style={{ maxWidth: 520 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 24, paddingBottom: 20, borderBottom: '1px solid var(--border)' }}>
            <div style={{ width: 44, height: 44, borderRadius: '50%', background: 'var(--accent-dim)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--accent)', fontWeight: 600, fontSize: 18 }}>
              {user.name?.[0]?.toUpperCase()}
            </div>
            <div>
              <div style={{ fontWeight: 600, fontSize: 15 }}>{user.name}</div>
              <div style={{ marginTop: 2 }}>{roleBadge(user.role)}</div>
            </div>
          </div>
          <Field label="Email" value={user.email} />
          <Field label="Address" value={user.address} />
          {user.role === 'owner' && (
            <div style={{ marginTop: 8, paddingTop: 16, borderTop: '1px solid var(--border)' }}>
              <div style={{ fontSize: 11.5, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: 8 }}>Store Rating</div>
              <StarRating value={user.storeRating} readOnly size="lg" />
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default UserDetail;
