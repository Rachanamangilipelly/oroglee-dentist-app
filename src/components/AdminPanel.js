import React, { useState, useEffect, useCallback } from 'react';
import { fetchAppointments, fetchStats, updateAppointment, deleteAppointment, fetchDentists } from '../utils/api';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import './AdminPanel.css';

const STATUS_COLORS = {
  Pending: 'badge-pending',
  Confirmed: 'badge-confirmed',
  Completed: 'badge-completed',
  Cancelled: 'badge-cancelled',
};

const AdminPanel = () => {
  const { admin, logout } = useAuth();
  const navigate = useNavigate();

  const [appointments, setAppointments] = useState([]);
  const [stats, setStats] = useState(null);
  const [dentists, setDentists] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('appointments');
  const [filters, setFilters] = useState({ status: '', dentistId: '', date: '' });
  const [updatingId, setUpdatingId] = useState(null);
  const [error, setError] = useState('');

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const params = {};
      if (filters.status) params.status = filters.status;
      if (filters.dentistId) params.dentistId = filters.dentistId;
      if (filters.date) params.date = filters.date;

      const [appRes, statsRes, dentRes] = await Promise.all([
        fetchAppointments(params),
        fetchStats(),
        fetchDentists(),
      ]);
      setAppointments(appRes.data.data);
      setStats(statsRes.data.data);
      setDentists(dentRes.data.data);
    } catch (err) {
      setError('Failed to load data.');
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => { loadData(); }, [loadData]);

  const handleStatusChange = async (id, newStatus) => {
    setUpdatingId(id);
    try {
      await updateAppointment(id, { status: newStatus });
      setAppointments((prev) =>
        prev.map((a) => (a._id === id ? { ...a, status: newStatus } : a))
      );
      loadData(); // refresh stats
    } catch {
      setError('Failed to update status.');
    } finally {
      setUpdatingId(null);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this appointment? This action cannot be undone.')) return;
    try {
      await deleteAppointment(id);
      setAppointments((prev) => prev.filter((a) => a._id !== id));
      loadData();
    } catch {
      setError('Failed to delete appointment.');
    }
  };

  const handleLogout = () => { logout(); navigate('/'); };

  const formatDate = (date) =>
    new Date(date).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });

  return (
    <div className="admin-page">
      {/* Sidebar */}
      <aside className="admin-sidebar">
        <div className="sidebar-brand">
          <span>🦷</span>
          <span className="brand-text-sm">
            <span style={{ color: 'var(--teal-dark)' }}>Oro</span>
            <span style={{ color: 'var(--teal)' }}>Glee</span>
          </span>
        </div>
        <nav className="sidebar-nav">
          <button
            className={`sidebar-link ${activeTab === 'appointments' ? 'active' : ''}`}
            onClick={() => setActiveTab('appointments')}
          >📋 Appointments</button>
          <button
            className={`sidebar-link ${activeTab === 'dentists' ? 'active' : ''}`}
            onClick={() => setActiveTab('dentists')}
          >🦷 Dentists</button>
        </nav>
        <div className="sidebar-footer">
          <div className="admin-user">
            <div className="user-avatar">{admin?.name?.[0]}</div>
            <div>
              <p className="user-name">{admin?.name}</p>
              <p className="user-role">Administrator</p>
            </div>
          </div>
          <button className="btn-logout-sm" onClick={handleLogout}>Logout</button>
        </div>
      </aside>

      {/* Main content */}
      <main className="admin-main">
        <div className="admin-header">
          <div>
            <h1>{activeTab === 'appointments' ? 'Appointments' : 'Dentists'}</h1>
            <p>Welcome back, {admin?.name}</p>
          </div>
          <button className="btn-primary" onClick={loadData}>↻ Refresh</button>
        </div>

        {error && <div className="alert alert-error" style={{ marginBottom: 16 }}>{error}</div>}

        {/* Stats */}
        {stats && activeTab === 'appointments' && (
          <div className="stats-grid">
            <div className="stat-card stat-total"><span className="stat-num">{stats.total}</span><span>Total Appointments</span></div>
            <div className="stat-card stat-today"><span className="stat-num">{stats.todayAppointments}</span><span>Today</span></div>
            <div className="stat-card stat-pending"><span className="stat-num">{stats.pending}</span><span>Pending</span></div>
            <div className="stat-card stat-confirmed"><span className="stat-num">{stats.confirmed}</span><span>Confirmed</span></div>
            <div className="stat-card stat-completed"><span className="stat-num">{stats.completed}</span><span>Completed</span></div>
            <div className="stat-card stat-cancelled"><span className="stat-num">{stats.cancelled}</span><span>Cancelled</span></div>
          </div>
        )}

        {/* Appointments Tab */}
        {activeTab === 'appointments' && (
          <>
            {/* Filters */}
            <div className="filter-bar">
              <select
                value={filters.status}
                onChange={(e) => setFilters({ ...filters, status: e.target.value })}
              >
                <option value="">All Statuses</option>
                <option>Pending</option>
                <option>Confirmed</option>
                <option>Completed</option>
                <option>Cancelled</option>
              </select>
              <select
                value={filters.dentistId}
                onChange={(e) => setFilters({ ...filters, dentistId: e.target.value })}
              >
                <option value="">All Dentists</option>
                {dentists.map((d) => (
                  <option key={d._id} value={d._id}>{d.name}</option>
                ))}
              </select>
              <input
                type="date"
                value={filters.date}
                onChange={(e) => setFilters({ ...filters, date: e.target.value })}
              />
              <button className="btn-outline btn-sm" onClick={() => setFilters({ status: '', dentistId: '', date: '' })}>
                Clear
              </button>
            </div>

            {loading ? (
              <div className="loading-wrap"><div className="spinner"></div></div>
            ) : appointments.length === 0 ? (
              <div className="empty-state">
                <span className="empty-icon">📋</span>
                <h3>No appointments found</h3>
                <p>Try changing your filters.</p>
              </div>
            ) : (
              <div className="table-wrap">
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>Patient</th>
                      <th>Age / Gender</th>
                      <th>Contact</th>
                      <th>Dentist</th>
                      <th>Clinic</th>
                      <th>Date & Time</th>
                      <th>Reason</th>
                      <th>Status</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {appointments.map((apt) => (
                      <tr key={apt._id}>
                        <td>
                          <strong>{apt.patientName}</strong>
                          <p className="conf-small">{apt.confirmationCode}</p>
                        </td>
                        <td>{apt.age} / {apt.gender}</td>
                        <td>
                          <p>{apt.phone}</p>
                          <p className="small-text">{apt.email}</p>
                        </td>
                        <td>{apt.dentist?.name || '—'}</td>
                        <td>{apt.dentist?.clinicName || '—'}</td>
                        <td>
                          <strong>{formatDate(apt.appointmentDate)}</strong>
                          <p className="small-text">{apt.appointmentTime}</p>
                        </td>
                        <td>{apt.reason}</td>
                        <td>
                          <span className={`badge ${STATUS_COLORS[apt.status]}`}>{apt.status}</span>
                        </td>
                        <td>
                          <div className="action-group">
                            <select
                              value={apt.status}
                              onChange={(e) => handleStatusChange(apt._id, e.target.value)}
                              disabled={updatingId === apt._id}
                              className="status-select"
                            >
                              <option>Pending</option>
                              <option>Confirmed</option>
                              <option>Completed</option>
                              <option>Cancelled</option>
                            </select>
                            <button className="btn-danger" onClick={() => handleDelete(apt._id)}>
                              Delete
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </>
        )}

        {/* Dentists Tab */}
        {activeTab === 'dentists' && (
          <div className="dentists-admin-grid">
            {dentists.map((d) => (
              <div key={d._id} className="dentist-admin-card card">
                <img
                  src={d.photo || `https://ui-avatars.com/api/?name=${encodeURIComponent(d.name)}&background=0a9396&color=fff&size=80`}
                  alt={d.name}
                  className="admin-dentist-photo"
                  onError={(e) => {
                    e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(d.name)}&background=0a9396&color=fff&size=80`;
                  }}
                />
                <div className="admin-dentist-info">
                  <h4>{d.name}</h4>
                  <p>{d.specialization} · {d.clinicName}</p>
                  <p>📍 {d.location} · ⏳ {d.yearsOfExperience} yrs</p>
                  <p>💰 ₹{d.consultationFee} per consultation</p>
                  <p>⭐ {d.rating} ({d.reviewCount} reviews)</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default AdminPanel;
