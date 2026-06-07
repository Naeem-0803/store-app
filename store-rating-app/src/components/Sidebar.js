import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const adminLinks = [
  { label: 'Dashboard', path: '/admin/dashboard', icon: '▦' },
  { label: 'Users', path: '/admin/users', icon: '◎' },
  { label: 'Stores', path: '/admin/stores', icon: '◈' },
  { label: 'Add User', path: '/admin/add-user', icon: '+' },
  { label: 'Add Store', path: '/admin/add-store', icon: '⊕' },
];

const userLinks = [
  { label: 'Stores', path: '/user/stores', icon: '◈' },
  { label: 'Update Password', path: '/user/password', icon: '⚿' },
];

const ownerLinks = [
  { label: 'Dashboard', path: '/owner/dashboard', icon: '▦' },
  { label: 'Update Password', path: '/owner/password', icon: '⚿' },
];

const roleLinks = { admin: adminLinks, user: userLinks, owner: ownerLinks };
const roleLabel = { admin: 'Administrator', user: 'Normal User', owner: 'Store Owner' };

const Sidebar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  if (!user) return null;
  const links = roleLinks[user.role] || [];

  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        RateIt <span>/ platform</span>
      </div>
      <nav className="sidebar-nav">
        {links.map((link) => (
          <button
            key={link.path}
            className={`nav-link ${location.pathname === link.path ? 'active' : ''}`}
            onClick={() => navigate(link.path)}
          >
            <span className="icon">{link.icon}</span>
            {link.label}
          </button>
        ))}
      </nav>
      <div className="sidebar-footer">
        <div className="sidebar-user">
          <strong>{user.name?.slice(0, 22)}</strong>
          {roleLabel[user.role]}
        </div>
        <button className="nav-link" onClick={logout} style={{ color: 'var(--danger)', marginTop: 4 }}>
          <span className="icon">↩</span> Logout
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
