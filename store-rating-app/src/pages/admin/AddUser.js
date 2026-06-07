import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createUser } from '../../api';
import { validateForm } from '../../utils/validators';

const AddUser = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', address: '', password: '', role: 'user' });
  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: '' });
    setApiError(''); setSuccess('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { errors: errs, isValid } = validateForm({ name: form.name, email: form.email, address: form.address, password: form.password });
    if (!isValid) { setErrors(errs); return; }
    setLoading(true);
    try {
      await createUser(form);
      setSuccess('User created successfully!');
      setForm({ name: '', email: '', address: '', password: '', role: 'user' });
    } catch (err) {
      setApiError(err.response?.data?.message || 'Failed to create user.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div className="page-header">
        <button className="btn btn-ghost btn-sm" onClick={() => navigate('/admin/users')} style={{ marginBottom: 12 }}>
          ← Back to users
        </button>
        <div className="page-title">Add New User</div>
        <div className="page-subtitle">Create a normal user or admin account</div>
      </div>

      <div className="card" style={{ maxWidth: 520 }}>
        {apiError && <div className="alert alert-error">{apiError}</div>}
        {success && <div className="alert alert-success">{success}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Full Name</label>
            <input className={`form-input ${errors.name ? 'error' : ''}`} name="name"
              placeholder="Min 20 characters" value={form.name} onChange={handleChange} />
            {errors.name ? <div className="form-error">{errors.name}</div>
              : <div className="form-hint">{form.name.length}/60 characters</div>}
          </div>

          <div className="form-group">
            <label className="form-label">Email</label>
            <input className={`form-input ${errors.email ? 'error' : ''}`} name="email"
              type="email" placeholder="user@example.com" value={form.email} onChange={handleChange} />
            {errors.email && <div className="form-error">{errors.email}</div>}
          </div>

          <div className="form-group">
            <label className="form-label">Address</label>
            <textarea className={`form-input ${errors.address ? 'error' : ''}`} name="address"
              placeholder="Full address (max 400 chars)" value={form.address} onChange={handleChange}
              rows={3} style={{ resize: 'vertical' }} />
            {errors.address ? <div className="form-error">{errors.address}</div>
              : <div className="form-hint">{form.address.length}/400 characters</div>}
          </div>

          <div className="form-group">
            <label className="form-label">Password</label>
            <input className={`form-input ${errors.password ? 'error' : ''}`} name="password"
              type="password" placeholder="8–16 chars, uppercase + special" value={form.password} onChange={handleChange} />
            {errors.password && <div className="form-error">{errors.password}</div>}
          </div>

          <div className="form-group">
            <label className="form-label">Role</label>
            <select className="form-input filter-select" name="role" value={form.role} onChange={handleChange}>
              <option value="user">Normal User</option>
              <option value="admin">Administrator</option>
            </select>
          </div>

          <div style={{ display: 'flex', gap: 10, marginTop: 8 }}>
            <button className="btn btn-primary" type="submit" disabled={loading}>
              {loading ? 'Creating…' : 'Create User'}
            </button>
            <button className="btn btn-secondary" type="button" onClick={() => navigate('/admin/users')}>
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddUser;
