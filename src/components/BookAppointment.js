import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { fetchDentist, bookAppointment } from '../utils/api';
import './BookAppointment.css';

const timeSlots = [
  '09:00 AM', '09:30 AM', '10:00 AM', '10:30 AM',
  '11:00 AM', '11:30 AM', '12:00 PM', '02:00 PM',
  '02:30 PM', '03:00 PM', '03:30 PM', '04:00 PM',
  '04:30 PM', '05:00 PM',
];

const reasons = [
  'General Checkup', 'Teeth Cleaning', 'Toothache', 'Cavity Filling',
  'Root Canal', 'Teeth Whitening', 'Braces Consultation', 'Tooth Extraction',
  'Crown / Bridge', 'Gum Treatment', 'Implant Consultation', 'Other',
];

const BookAppointment = () => {
  const { dentistId } = useParams();
  const navigate = useNavigate();

  const [dentist, setDentist] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(null);
  const [error, setError] = useState('');

  const [form, setForm] = useState({
    patientName: '',
    age: '',
    gender: '',
    phone: '',
    email: '',
    appointmentDate: '',
    appointmentTime: '',
    reason: 'General Checkup',
    notes: '',
  });

  useEffect(() => {
    fetchDentist(dentistId)
      .then((res) => setDentist(res.data.data))
      .catch(() => setError('Dentist not found.'))
      .finally(() => setLoading(false));
  }, [dentistId]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');
    try {
      const res = await bookAppointment({ ...form, dentist: dentistId });
      setSuccess(res.data.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Booking failed. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  // Get tomorrow's date as min
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const minDate = tomorrow.toISOString().split('T')[0];

  if (loading) return (
    <div className="loading-screen">
      <div className="spinner"></div>
    </div>
  );

  if (success) return (
    <div className="booking-success-page">
      <div className="success-card">
        <div className="success-icon">✅</div>
        <h2>Appointment Booked!</h2>
        <p>Your appointment has been successfully scheduled.</p>
        <div className="confirmation-box">
          <p className="conf-label">Confirmation Code</p>
          <p className="conf-code">{success.confirmationCode}</p>
          <p className="conf-hint">Save this code to track your appointment status.</p>
        </div>
        <div className="success-details">
          <div className="detail-row"><span>Patient</span><strong>{success.patientName}</strong></div>
          <div className="detail-row"><span>Dentist</span><strong>{dentist?.name}</strong></div>
          <div className="detail-row"><span>Clinic</span><strong>{dentist?.clinicName}</strong></div>
          <div className="detail-row">
            <span>Date & Time</span>
            <strong>
              {new Date(success.appointmentDate).toLocaleDateString('en-IN', { dateStyle: 'long' })} at {success.appointmentTime}
            </strong>
          </div>
          <div className="detail-row"><span>Reason</span><strong>{success.reason}</strong></div>
        </div>
        <div className="success-actions">
          <button className="btn-primary" onClick={() => navigate('/track')}>Track Appointment</button>
          <button className="btn-outline" onClick={() => navigate('/dentists')}>Book Another</button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="book-page">
      <div className="page-header">
        <div className="container">
          <h1>Book Appointment</h1>
          <p>Fill in your details to schedule a visit</p>
        </div>
      </div>

      <div className="container book-body">
        <div className="book-grid">
          {/* Dentist summary card */}
          {dentist && (
            <div className="dentist-summary card">
              <h3>Your Appointment With</h3>
              <div className="summary-dentist">
                <img
                  src={dentist.photo || `https://ui-avatars.com/api/?name=${encodeURIComponent(dentist.name)}&background=0a9396&color=fff&size=100`}
                  alt={dentist.name}
                  className="summary-photo"
                  onError={(e) => {
                    e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(dentist.name)}&background=0a9396&color=fff&size=100`;
                  }}
                />
                <div>
                  <h4>{dentist.name}</h4>
                  <p>{dentist.specialization}</p>
                  <p className="summary-qual">{dentist.qualification}</p>
                </div>
              </div>
              <div className="summary-info">
                <p>🏥 {dentist.clinicName}</p>
                <p>📍 {dentist.address}, {dentist.location}</p>
                <p>📞 {dentist.phone}</p>
                <p>⏳ {dentist.yearsOfExperience} years experience</p>
                <p className="summary-fee">💰 Consultation Fee: <strong>₹{dentist.consultationFee}</strong></p>
              </div>
              <div className="available-days">
                <p className="avail-label">Available Days</p>
                <div className="days-list">
                  {dentist.availableDays.map((d) => (
                    <span key={d} className="day-chip">{d.slice(0, 3)}</span>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Booking form */}
          <div className="book-form-wrap card">
            <h3>Patient Details</h3>
            {error && <div className="alert alert-error">{error}</div>}
            <form onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label>Full Name *</label>
                  <input name="patientName" value={form.patientName} onChange={handleChange}
                    placeholder="Enter full name" required />
                </div>
                <div className="form-group">
                  <label>Age *</label>
                  <input name="age" type="number" value={form.age} onChange={handleChange}
                    placeholder="Age" min="1" max="120" required />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Gender *</label>
                  <select name="gender" value={form.gender} onChange={handleChange} required>
                    <option value="">Select gender</option>
                    <option>Male</option>
                    <option>Female</option>
                    <option>Other</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Phone Number *</label>
                  <input name="phone" value={form.phone} onChange={handleChange}
                    placeholder="+91 XXXXX XXXXX" required />
                </div>
              </div>

              <div className="form-group">
                <label>Email Address *</label>
                <input name="email" type="email" value={form.email} onChange={handleChange}
                  placeholder="your@email.com" required />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Appointment Date *</label>
                  <input name="appointmentDate" type="date" value={form.appointmentDate}
                    onChange={handleChange} min={minDate} required />
                </div>
                <div className="form-group">
                  <label>Preferred Time *</label>
                  <select name="appointmentTime" value={form.appointmentTime} onChange={handleChange} required>
                    <option value="">Select time slot</option>
                    {timeSlots.map((t) => <option key={t}>{t}</option>)}
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label>Reason for Visit</label>
                <select name="reason" value={form.reason} onChange={handleChange}>
                  {reasons.map((r) => <option key={r}>{r}</option>)}
                </select>
              </div>

              <div className="form-group">
                <label>Additional Notes</label>
                <textarea name="notes" value={form.notes} onChange={handleChange}
                  placeholder="Any symptoms, concerns, or special requirements..." rows={3} />
              </div>

              <button type="submit" className="btn-primary submit-btn" disabled={submitting}>
                {submitting ? 'Booking...' : '✓ Confirm Appointment'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookAppointment;
