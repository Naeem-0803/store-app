import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createStore } from '../../api';
import { validateForm, validators } from '../../utils/validators';

const AddStore = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', address: '' });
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
    const errs = {};
    const nameErr = validators.name(form.name);
    const emailErr = validators.email(form.email);
    const addressErr = validators.address(form.address);
    if (nameErr) errs.name = nameErr;
    if (emailErr) errs.email = emailErr;
    if (addressErr) errs.address = addressErr;
    if (Object.keys(errs).length) { setErrors(errs); return; }

    setLoading(true);
    try {
      await createStore(form);
      setSuccess('Store created successfully!');
      setForm({ name: '', email: '', address: '' });
    } catch (err) {
      setApiError(err.response?.data?.message || 'Failed to create store.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div className="page-header">
        <button className="btn btn-ghost btn-sm" onClick={() => navigate('/admin/stores')} style={{ marginBottom: 12 }}>
          ← Back to stores
        </button>
        <div className="page-title">Add New Store</div>
        <div className="page-subtitle">Register a new store on the platform</div>
      </div>

      <div className="card" style={{ maxWidth: 520 }}>
        {apiError && <div className="alert alert-error">{apiError}</div>}
        {success && <div className="alert alert-success">{success}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Store Name</label>
            <input className={`form-input ${errors.name ? 'error' : ''}`} name="name"
              placeholder="Min 20 characters" value={form.name} onChange={handleChange} />
            {errors.name ? <div className="form-error">{errors.name}</div>
              : <div className="form-hint">{form.name.length}/60 characters</div>}
          </div>

          <div className="form-group">
            <label className="form-label">Store Email</label>
            <input className={`form-input ${errors.email ? 'error' : ''}`} name="email"
              type="email" placeholder="store@example.com" value={form.email} onChange={handleChange} />
            {errors.email && <div className="form-error">{errors.email}</div>}
          </div>

          <div className="form-group">
            <label className="form-label">Address</label>
            <textarea className={`form-input ${errors.address ? 'error' : ''}`} name="address"
              placeholder="Store address (max 400 chars)" value={form.address} onChange={handleChange}
              rows={3} style={{ resize: 'vertical' }} />
            {errors.address ? <div className="form-error">{errors.address}</div>
              : <div className="form-hint">{form.address.length}/400 characters</div>}
          </div>

          <div style={{ display: 'flex', gap: 10, marginTop: 8 }}>
            <button className="btn btn-primary" type="submit" disabled={loading}>
              {loading ? 'Creating…' : 'Create Store'}
            </button>
            <button className="btn btn-secondary" type="button" onClick={() => navigate('/admin/stores')}>
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddStore;
