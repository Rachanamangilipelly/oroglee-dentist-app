import React, { useState } from 'react';
import { useNavigate, Navigate } from 'react-router-dom';
import { loginAdmin } from '../utils/api';
import { useAuth } from '../context/AuthContext';
import './AdminLogin.css';

const AdminLogin = () => {
  const { admin, login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  if (admin) return <Navigate to="/admin" replace />;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const res = await loginAdmin(form);
      login(res.data.token, res.data.user);
      navigate('/admin');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <div className="login-left">
        <div className="login-left-content">
          <div className="login-brand">
            <span>🦷</span>
            <span style={{ fontFamily: 'Fraunces, serif', fontWeight: 700, fontSize: '1.6rem' }}>
              <span style={{ color: 'var(--teal-light)' }}>Oro</span>
              <span style={{ color: 'white' }}>Glee</span>
            </span>
          </div>
          <h2>Admin Portal</h2>
          <p>Manage appointments, dentists, and clinic operations from one centralized dashboard.</p>
          <div className="login-features">
            <div className="login-feature">📊 View appointment statistics</div>
            <div className="login-feature">✅ Update appointment statuses</div>
            <div className="login-feature">🦷 Manage dentist listings</div>
            <div className="login-feature">🔔 Monitor daily bookings</div>
          </div>
          <div className="demo-creds">
            <p className="demo-label">Demo Credentials:</p>
            <p>Email: <code>admin@oroglee.com</code></p>
            <p>Password: <code>admin123</code></p>
          </div>
        </div>
      </div>

      <div className="login-right">
        <div className="login-form-card">
          <h3>Sign In</h3>
          <p className="login-subtitle">Access your admin dashboard</p>

          {error && <div className="alert alert-error">{error}</div>}

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Email Address</label>
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="admin@oroglee.com"
                required
                autoComplete="email"
              />
            </div>
            <div className="form-group">
              <label>Password</label>
              <input
                type="password"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                placeholder="Enter your password"
                required
                autoComplete="current-password"
              />
            </div>
            <button type="submit" className="btn-primary login-btn" disabled={loading}>
              {loading ? 'Signing in...' : 'Sign In →'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;
