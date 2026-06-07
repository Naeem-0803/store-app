import React, { useEffect, useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { getUsers } from '../../api';
import SortableTable from '../../components/SortableTable';

const roleBadge = (role) => {
  const map = { admin: 'badge-admin', user: 'badge-user', owner: 'badge-owner' };
  return <span className={`badge ${map[role] || ''}`}>{role}</span>;
};

const columns = [
  { key: 'name', label: 'Name', render: (v) => <strong>{v}</strong> },
  { key: 'email', label: 'Email' },
  { key: 'address', label: 'Address', render: (v) => <span style={{ maxWidth: 200, display: 'block', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{v}</span> },
  { key: 'role', label: 'Role', render: (v) => roleBadge(v) },
];

const AdminUsers = () => {
  const navigate = useNavigate();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('');

  const fetchUsers = useCallback(() => {
    setLoading(true);
    getUsers({ name: search, role: roleFilter })
      .then((res) => setUsers(res.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [search, roleFilter]);

  useEffect(() => { fetchUsers(); }, [fetchUsers]);

  const tableColumns = [
    ...columns,
    {
      key: 'id', label: 'Details', sortable: false,
      render: (_, row) => (
        <button className="btn btn-ghost btn-sm" onClick={() => navigate(`/admin/users/${row.id}`)}>
          View →
        </button>
      ),
    },
  ];

  return (
    <div>
      <div className="page-header">
        <div className="page-title">Users</div>
        <div className="page-subtitle">All normal users and administrators on the platform</div>
      </div>

      <div className="toolbar">
        <div className="search-wrapper">
          <span className="search-icon">⌕</span>
          <input
            className="search-input"
            placeholder="Search by name or email…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <select className="filter-select" value={roleFilter} onChange={(e) => setRoleFilter(e.target.value)}>
          <option value="">All roles</option>
          <option value="admin">Admin</option>
          <option value="user">Normal User</option>
          <option value="owner">Store Owner</option>
        </select>
        <div className="toolbar-spacer" />
        <button className="btn btn-primary btn-sm" onClick={() => navigate('/admin/add-user')}>
          + Add User
        </button>
      </div>

      <div className="card" style={{ padding: 0 }}>
        {loading
          ? <div className="loading-center"><div className="spinner" /></div>
          : <SortableTable columns={tableColumns} data={users} emptyMessage="No users found" />
        }
      </div>
    </div>
  );
};

export default AdminUsers;
