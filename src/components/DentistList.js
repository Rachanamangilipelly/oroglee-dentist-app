import React, { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { fetchDentists } from '../utils/api';
import './DentistList.css';

const renderStars = (rating) => '★'.repeat(Math.floor(rating)) + '☆'.repeat(5 - Math.floor(rating));

const DentistList = () => {
  const [dentists, setDentists] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [locationFilter, setLocationFilter] = useState('');
  const [searchParams] = useSearchParams();

  const specializationParam = searchParams.get('specialization') || '';

  useEffect(() => {
    loadDentists();
    // eslint-disable-next-line
  }, []);

  const loadDentists = async (params = {}) => {
    setLoading(true);
    setError('');
    try {
      const res = await fetchDentists({ specialization: specializationParam, ...params });
      setDentists(res.data.data);
    } catch (err) {
      setError('Failed to load dentists. Please make sure the backend is running.');
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    loadDentists({ search, location: locationFilter });
  };

  const handleReset = () => {
    setSearch('');
    setLocationFilter('');
    loadDentists();
  };

  return (
    <div className="dentist-list-page">
      <div className="page-header">
        <div className="container">
          <h1>Find Your Dentist</h1>
          <p>Discover qualified dental specialists near you</p>
        </div>
      </div>

      {/* Search bar */}
      <div className="search-section">
        <div className="container">
          <form className="search-form" onSubmit={handleSearch}>
            <div className="search-field">
              <span className="search-icon">🔍</span>
              <input
                type="text"
                placeholder="Search by name, clinic, or specialization..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <div className="search-field">
              <span className="search-icon">📍</span>
              <input
                type="text"
                placeholder="Location (e.g. Hyderabad)"
                value={locationFilter}
                onChange={(e) => setLocationFilter(e.target.value)}
              />
            </div>
            <button type="submit" className="btn-primary">Search</button>
            {(search || locationFilter) && (
              <button type="button" className="btn-outline" onClick={handleReset}>
                Clear
              </button>
            )}
          </form>
        </div>
      </div>

      <div className="container dentist-list-body">
        {loading ? (
          <div className="loading-wrap">
            <div className="spinner"></div>
            <p>Finding dentists...</p>
          </div>
        ) : error ? (
          <div className="alert alert-error">{error}</div>
        ) : dentists.length === 0 ? (
          <div className="empty-state">
            <span className="empty-icon">🔍</span>
            <h3>No dentists found</h3>
            <p>Try adjusting your search or filters.</p>
            <button className="btn-outline" onClick={handleReset}>View All Dentists</button>
          </div>
        ) : (
          <>
            <p className="results-count">{dentists.length} dentist{dentists.length !== 1 ? 's' : ''} found</p>
            <div className="dentists-grid">
              {dentists.map((dentist) => (
                <div key={dentist._id} className="dentist-card card">
                  <div className="dentist-card-top">
                    <img
                      src={dentist.photo || `https://ui-avatars.com/api/?name=${encodeURIComponent(dentist.name)}&background=0a9396&color=fff&size=120`}
                      alt={dentist.name}
                      className="dentist-photo"
                      onError={(e) => {
                        e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(dentist.name)}&background=0a9396&color=fff&size=120`;
                      }}
                    />
                    <div className="dentist-info">
                      <h3>{dentist.name}</h3>
                      <p className="dentist-qualification">{dentist.qualification}</p>
                      <span className="dentist-specialization">{dentist.specialization}</span>
                    </div>
                  </div>

                  <div className="dentist-meta">
                    <div className="meta-row">
                      <span className="meta-label">🏥 Clinic</span>
                      <span>{dentist.clinicName}</span>
                    </div>
                    <div className="meta-row">
                      <span className="meta-label">📍 Location</span>
                      <span>{dentist.location}</span>
                    </div>
                    <div className="meta-row">
                      <span className="meta-label">⏳ Experience</span>
                      <span>{dentist.yearsOfExperience} years</span>
                    </div>
                    <div className="meta-row">
                      <span className="meta-label">💰 Fee</span>
                      <span className="fee">₹{dentist.consultationFee}</span>
                    </div>
                  </div>

                  <div className="dentist-card-footer">
                    <div className="rating-block">
                      <span className="stars">{renderStars(dentist.rating)}</span>
                      <span className="rating-text">{dentist.rating} ({dentist.reviewCount} reviews)</span>
                    </div>
                    <Link to={`/book/${dentist._id}`} className="btn-primary book-btn">
                      Book Appointment
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default DentistList;
