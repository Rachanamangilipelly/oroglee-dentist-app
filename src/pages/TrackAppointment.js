import React, { useState } from 'react';
import { trackAppointment } from '../utils/api';
import './TrackAppointment.css';

const statusSteps = ['Pending', 'Confirmed', 'Completed'];

const TrackAppointment = () => {
  const [code, setCode] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleTrack = async (e) => {
    e.preventDefault();
    if (!code.trim()) return;
    setLoading(true);
    setError('');
    setResult(null);
    try {
      const res = await trackAppointment(code.trim().toUpperCase());
      setResult(res.data.data);
    } catch {
      setError('No appointment found with that confirmation code. Please double-check and try again.');
    } finally {
      setLoading(false);
    }
  };

  const getStepIndex = (status) => {
    if (status === 'Cancelled') return -1;
    return statusSteps.indexOf(status);
  };

  return (
    <div className="track-page">
      <div className="page-header">
        <div className="container">
          <h1>Track Your Appointment</h1>
          <p>Enter your confirmation code to check the status of your booking</p>
        </div>
      </div>

      <div className="container track-body">
        <div className="track-form-card card">
          <div className="track-icon">🔍</div>
          <h2>Enter Confirmation Code</h2>
          <p>Your confirmation code was provided after you booked the appointment (e.g., APT-K8X2MN3F)</p>
          <form onSubmit={handleTrack} className="track-form">
            <input
              type="text"
              value={code}
              onChange={(e) => setCode(e.target.value.toUpperCase())}
              placeholder="APT-XXXXXXXX"
              className="track-input"
              maxLength={20}
            />
            <button type="submit" className="btn-primary" disabled={loading || !code.trim()}>
              {loading ? 'Searching...' : 'Track Appointment'}
            </button>
          </form>
          {error && <div className="alert alert-error" style={{ marginTop: 16 }}>{error}</div>}
        </div>

        {result && (
          <div className="track-result card">
            <div className="track-result-header">
              <div>
                <h3>Appointment Details</h3>
                <p className="conf-display">{result.confirmationCode}</p>
              </div>
              <span className={`badge ${
                result.status === 'Pending' ? 'badge-pending' :
                result.status === 'Confirmed' ? 'badge-confirmed' :
                result.status === 'Completed' ? 'badge-completed' : 'badge-cancelled'
              }`} style={{ fontSize: '0.9rem', padding: '6px 16px' }}>
                {result.status}
              </span>
            </div>

            {/* Status tracker */}
            {result.status !== 'Cancelled' ? (
              <div className="status-tracker">
                {statusSteps.map((step, i) => (
                  <React.Fragment key={step}>
                    <div className={`step ${i <= getStepIndex(result.status) ? 'step-done' : ''} ${i === getStepIndex(result.status) ? 'step-current' : ''}`}>
                      <div className="step-dot">{i < getStepIndex(result.status) ? '✓' : i + 1}</div>
                      <span>{step}</span>
                    </div>
                    {i < statusSteps.length - 1 && (
                      <div className={`step-line ${i < getStepIndex(result.status) ? 'line-done' : ''}`}></div>
                    )}
                  </React.Fragment>
                ))}
              </div>
            ) : (
              <div className="alert alert-error">This appointment has been cancelled. Please book a new appointment.</div>
            )}

            <div className="result-grid">
              <div className="result-section">
                <h4>Patient Information</h4>
                <div className="result-row"><span>Name</span><strong>{result.patientName}</strong></div>
                <div className="result-row"><span>Age</span><strong>{result.age} years</strong></div>
                <div className="result-row"><span>Gender</span><strong>{result.gender}</strong></div>
                <div className="result-row"><span>Phone</span><strong>{result.phone}</strong></div>
              </div>
              <div className="result-section">
                <h4>Appointment Information</h4>
                <div className="result-row">
                  <span>Date</span>
                  <strong>{new Date(result.appointmentDate).toLocaleDateString('en-IN', { dateStyle: 'long' })}</strong>
                </div>
                <div className="result-row"><span>Time</span><strong>{result.appointmentTime}</strong></div>
                <div className="result-row"><span>Reason</span><strong>{result.reason}</strong></div>
                {result.notes && <div className="result-row"><span>Notes</span><strong>{result.notes}</strong></div>}
              </div>
              {result.dentist && (
                <div className="result-section result-section-full">
                  <h4>Dentist & Clinic</h4>
                  <div className="result-row"><span>Dentist</span><strong>{result.dentist.name}</strong></div>
                  <div className="result-row"><span>Clinic</span><strong>{result.dentist.clinicName}</strong></div>
                  <div className="result-row"><span>Address</span><strong>{result.dentist.address}</strong></div>
                  <div className="result-row"><span>Phone</span><strong>{result.dentist.phone}</strong></div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default TrackAppointment;
