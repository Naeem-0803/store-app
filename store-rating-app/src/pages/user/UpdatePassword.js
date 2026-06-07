import React, { useState } from 'react';
import { updatePassword } from '../../api';
import { validators } from '../../utils/validators';

const UpdatePassword = () => {
  const [form, setForm] = useState({ currentPassword: '', newPassword: '', confirmPassword: '' });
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
    if (!form.currentPassword) errs.currentPassword = 'Current password is required';
    const newPassErr = validators.password(form.newPassword);
    if (newPassErr) errs.newPassword = newPassErr;
    if (form.newPassword !== form.confirmPassword) errs.confirmPassword = 'Passwords do not match';
    if (Object.keys(errs).length) { setErrors(errs); return; }

    setLoading(true);
    try {
      await updatePassword({ currentPassword: form.currentPassword, newPassword: form.newPassword });
      setSuccess('Password updated successfully!');
      setForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
    } catch (err) {
      setApiError(err.response?.data?.message || 'Failed to update password.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div className="page-header">
        <div className="page-title">Update Password</div>
        <div className="page-subtitle">Change your account password</div>
      </div>

      <div className="card" style={{ maxWidth: 440 }}>
        {apiError && <div className="alert alert-error">{apiError}</div>}
        {success && <div className="alert alert-success">{success}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Current Password</label>
            <input
              className={`form-input ${errors.currentPassword ? 'error' : ''}`}
              name="currentPassword" type="password"
              placeholder="Your current password"
              value={form.currentPassword} onChange={handleChange}
            />
            {errors.currentPassword && <div className="form-error">{errors.currentPassword}</div>}
          </div>

          <div className="form-group">
            <label className="form-label">New Password</label>
            <input
              className={`form-input ${errors.newPassword ? 'error' : ''}`}
              name="newPassword" type="password"
              placeholder="8–16 chars, uppercase + special"
              value={form.newPassword} onChange={handleChange}
            />
            {errors.newPassword && <div className="form-error">{errors.newPassword}</div>}
          </div>

          <div className="form-group">
            <label className="form-label">Confirm New Password</label>
            <input
              className={`form-input ${errors.confirmPassword ? 'error' : ''}`}
              name="confirmPassword" type="password"
              placeholder="Re-enter new password"
              value={form.confirmPassword} onChange={handleChange}
            />
            {errors.confirmPassword && <div className="form-error">{errors.confirmPassword}</div>}
          </div>

          <button className="btn btn-primary" type="submit" disabled={loading} style={{ marginTop: 4 }}>
            {loading ? 'Updating…' : 'Update Password'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default UpdatePassword;
