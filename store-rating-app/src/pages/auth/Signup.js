import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { validateForm } from '../../utils/validators';

const Signup = () => {
  const { signup } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', address: '', password: '' });
  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: '' });
    setApiError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { errors: errs, isValid } = validateForm(form);
    if (!isValid) { setErrors(errs); return; }
    setLoading(true);
    try {
      await signup(form);
      navigate('/user/stores');
    } catch (err) {
      setApiError(err.response?.data?.message || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card" style={{ maxWidth: 460 }}>
        <div className="auth-logo">RateIt</div>
        <div className="auth-title">Create account</div>
        <div className="auth-subtitle">Join to rate your favourite stores</div>

        {apiError && <div className="alert alert-error">{apiError}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Full Name</label>
            <input
              className={`form-input ${errors.name ? 'error' : ''}`}
              name="name" placeholder="At least 20 characters"
              value={form.name} onChange={handleChange}
            />
            {errors.name ? <div className="form-error">{errors.name}</div>
              : <div className="form-hint">{form.name.length}/60 characters (min 20)</div>}
          </div>

          <div className="form-group">
            <label className="form-label">Email</label>
            <input
              className={`form-input ${errors.email ? 'error' : ''}`}
              name="email" type="email" placeholder="you@example.com"
              value={form.email} onChange={handleChange}
            />
            {errors.email && <div className="form-error">{errors.email}</div>}
          </div>

          <div className="form-group">
            <label className="form-label">Address</label>
            <textarea
              className={`form-input ${errors.address ? 'error' : ''}`}
              name="address" placeholder="Your address (max 400 chars)"
              value={form.address} onChange={handleChange}
              rows={3} style={{ resize: 'vertical' }}
            />
            {errors.address ? <div className="form-error">{errors.address}</div>
              : <div className="form-hint">{form.address.length}/400 characters</div>}
          </div>

          <div className="form-group">
            <label className="form-label">Password</label>
            <input
              className={`form-input ${errors.password ? 'error' : ''}`}
              name="password" type="password" placeholder="8–16 chars, uppercase + special"
              value={form.password} onChange={handleChange}
            />
            {errors.password && <div className="form-error">{errors.password}</div>}
          </div>

          <button className="btn btn-primary" type="submit" disabled={loading}
            style={{ width: '100%', justifyContent: 'center', marginTop: 8 }}>
            {loading ? <><span className="spinner" style={{ width: 14, height: 14, borderWidth: 2 }} /> Creating account…</> : 'Create account'}
          </button>
        </form>

        <div className="auth-divider">— or —</div>
        <div style={{ textAlign: 'center', fontSize: 13.5, color: 'var(--text-secondary)' }}>
          Already have an account?{' '}
          <Link to="/login" className="auth-link">Sign in</Link>
        </div>
      </div>
    </div>
  );
};

export default Signup;
