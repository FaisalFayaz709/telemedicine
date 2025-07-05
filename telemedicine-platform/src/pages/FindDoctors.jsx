import { useState, useEffect } from 'react';
import { doctorAPI } from '../services/api';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import { motion } from 'framer-motion';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix for default marker icon
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

const DoctorCard = ({ doctor }) => {
  return (
    <motion.div
      className="card h-100"
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.2 }}
    >
      <div className="card-body">
        <div className="text-center mb-3">
          {doctor.profileImage ? (
            <img
              src={doctor.profileImage}
              alt={doctor.user.name}
              className="rounded-circle"
              style={{ width: '150px', height: '150px', objectFit: 'cover' }}
            />
          ) : (
            <img
              src={`https://ui-avatars.com/api/?name=${encodeURIComponent(doctor.user.name)}&background=random`}
              alt={doctor.user.name}
              className="rounded-circle"
              style={{ width: '150px', height: '150px', objectFit: 'cover' }}
            />
          )}
        </div>
        <h5 className="card-title text-center">{doctor.user.name}</h5>
        <p className="card-text">
          <strong>Specialities:</strong> {doctor.specialities.join(', ')}
        </p>
        <p className="card-text">
          <strong>Experience:</strong> {doctor.experience} years
        </p>
        <p className="card-text">
          <strong>Consultation Fee:</strong> PKR {doctor.consultationFee}
        </p>
        <p className="card-text">
          <strong>Hospital:</strong> {doctor.hospital.name}, {doctor.hospital.city}
        </p>
        <p className="card-text">
          <strong>Status:</strong> {doctor.workingStatus}
        </p>
        {doctor.education && doctor.education.length > 0 && (
          <p className="card-text">
            <strong>Education:</strong> {doctor.education.map(edu => `${edu.degree} (${edu.institution}, ${edu.year})`).join(', ')}
          </p>
        )}
        {doctor.bio && (
          <p className="card-text">
            <strong>Bio:</strong> {doctor.bio.length > 100 ? `${doctor.bio.substring(0, 100)}...` : doctor.bio}
          </p>
        )}
        <div className="d-grid gap-2">
          <Link
            to={`/doctors/${doctor._id}`}
            className="btn btn-primary"
          >
            View Profile
          </Link>
          <Link
            to={`/book-appointment/${doctor._id}`}
            className="btn btn-success"
          >
            Book Consultation
          </Link>
        </div>
      </div>
    </motion.div>
  );
};

const FindDoctors = () => {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSpeciality, setSelectedSpeciality] = useState('');
  const [selectedCity, setSelectedCity] = useState('');
  const [sortBy, setSortBy] = useState('name');
  const [viewMode, setViewMode] = useState('list');
  const [filters, setFilters] = useState({
    minFee: '',
    maxFee: '',
    minExperience: '',
    maxExperience: '',
    availability: 'all',
    rating: 'all',
  });

  useEffect(() => {
    loadDoctors();
  }, []);

  const loadDoctors = async () => {
    try {
      setLoading(true);
      const response = await doctorAPI.getAllDoctors();
      if (response.data) {
        setDoctors(response.data);
      } else {
        setDoctors([]);
        toast.error('Failed to load doctors');
      }
    } catch (error) {
      console.error('Error loading doctors:', error);
      toast.error('Failed to load doctors');
      setDoctors([]);
    } finally {
      setLoading(false);
    }
  };

  // Get unique specialities and cities for filters
  const specialities = [...new Set(doctors.flatMap(doctor => doctor.specialities))];
  const cities = [...new Set(doctors.map(doctor => doctor.hospital.city))];

  // Filter doctors based on search term and filters
  const filteredDoctors = doctors.filter(doctor => {
    const matchesSearch = doctor.user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         doctor.specialities.some(s => s.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesSpeciality = !selectedSpeciality || doctor.specialities.includes(selectedSpeciality);
    const matchesCity = !selectedCity || doctor.hospital.city === selectedCity;
    const matchesFee = (!filters.minFee || doctor.consultationFee >= Number(filters.minFee)) &&
                      (!filters.maxFee || doctor.consultationFee <= Number(filters.maxFee));
    const matchesExperience = (!filters.minExperience || doctor.experience >= Number(filters.minExperience)) &&
                             (!filters.maxExperience || doctor.experience <= Number(filters.maxExperience));
    const matchesAvailability = filters.availability === 'all' || 
                               (filters.availability === 'available' && doctor.workingStatus === 'Available') ||
                               (filters.availability === 'busy' && doctor.workingStatus === 'Busy');
    const matchesRating = filters.rating === 'all' ||
                         (filters.rating === '4+' && doctor.rating >= 4) ||
                         (filters.rating === '3+' && doctor.rating >= 3) ||
                         (filters.rating === '2+' && doctor.rating >= 2);

    return matchesSearch && matchesSpeciality && matchesCity && matchesFee && 
           matchesExperience && matchesAvailability && matchesRating;
  });

  // Sort doctors
  const sortedDoctors = [...filteredDoctors].sort((a, b) => {
    switch (sortBy) {
      case 'name':
        return a.user.name.localeCompare(b.user.name);
      case 'experience':
        return b.experience - a.experience;
      case 'rating':
        return b.rating - a.rating;
      case 'fee':
        return a.consultationFee - b.consultationFee;
      default:
        return 0;
    }
  });

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ minHeight: '200px' }}>
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="container py-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1>Find Doctors</h1>
        <div className="btn-group">
          <button
            className={`btn ${viewMode === 'list' ? 'btn-primary' : 'btn-outline-primary'}`}
            onClick={() => setViewMode('list')}
          >
            <i className="fas fa-list"></i> List View
          </button>
          <button
            className={`btn ${viewMode === 'map' ? 'btn-primary' : 'btn-outline-primary'}`}
            onClick={() => setViewMode('map')}
          >
            <i className="fas fa-map-marker-alt"></i> Map View
          </button>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="row mb-4">
        <div className="col-md-3">
          <label htmlFor="searchTerm" className="form-label">Search</label>
          <input
            type="text"
            className="form-control"
            id="searchTerm"
            name="searchTerm"
            placeholder="Search by name or speciality..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="col-md-3">
          <label htmlFor="speciality" className="form-label">Speciality</label>
          <select
            className="form-select"
            id="speciality"
            name="speciality"
            value={selectedSpeciality}
            onChange={(e) => setSelectedSpeciality(e.target.value)}
          >
            <option value="">All Specialities</option>
            {specialities.map((speciality, index) => (
              <option key={index} value={speciality}>{speciality}</option>
            ))}
          </select>
        </div>
        <div className="col-md-3">
          <label htmlFor="city" className="form-label">City</label>
          <select
            className="form-select"
            id="city"
            name="city"
            value={selectedCity}
            onChange={(e) => setSelectedCity(e.target.value)}
          >
            <option value="">All Cities</option>
            {cities.map((city, index) => (
              <option key={index} value={city}>{city}</option>
            ))}
          </select>
        </div>
        <div className="col-md-3">
          <label htmlFor="sortBy" className="form-label">Sort By</label>
          <select
            className="form-select"
            id="sortBy"
            name="sortBy"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="name">Sort by Name</option>
            <option value="experience">Sort by Experience</option>
            <option value="rating">Sort by Rating</option>
            <option value="fee">Sort by Fee</option>
          </select>
        </div>
      </div>

      {/* Advanced Filters */}
      <div className="row mb-4">
        <div className="col-md-3">
          <label htmlFor="minFee" className="form-label">Fee Range (PKR)</label>
          <div className="input-group">
            <span className="input-group-text">PKR</span>
            <input
              type="number"
              className="form-control"
              id="minFee"
              name="minFee"
              placeholder="Min Fee"
              value={filters.minFee}
              onChange={(e) => setFilters({ ...filters, minFee: e.target.value })}
            />
            <input
              type="number"
              className="form-control"
              id="maxFee"
              name="maxFee"
              placeholder="Max Fee"
              value={filters.maxFee}
              onChange={(e) => setFilters({ ...filters, maxFee: e.target.value })}
            />
          </div>
        </div>
        <div className="col-md-3">
          <label htmlFor="minExperience" className="form-label">Experience Range (Years)</label>
          <div className="input-group">
            <input
              type="number"
              className="form-control"
              id="minExperience"
              name="minExperience"
              placeholder="Min Experience"
              value={filters.minExperience}
              onChange={(e) => setFilters({ ...filters, minExperience: e.target.value })}
            />
            <input
              type="number"
              className="form-control"
              id="maxExperience"
              name="maxExperience"
              placeholder="Max Experience"
              value={filters.maxExperience}
              onChange={(e) => setFilters({ ...filters, maxExperience: e.target.value })}
            />
          </div>
        </div>
        <div className="col-md-3">
          <label htmlFor="availability" className="form-label">Availability</label>
          <select
            className="form-select"
            id="availability"
            name="availability"
            value={filters.availability}
            onChange={(e) => setFilters({ ...filters, availability: e.target.value })}
          >
            <option value="all">All Availability</option>
            <option value="available">Available Now</option>
            <option value="busy">Busy</option>
          </select>
        </div>
        <div className="col-md-3">
          <label htmlFor="rating" className="form-label">Rating</label>
          <select
            className="form-select"
            id="rating"
            name="rating"
            value={filters.rating}
            onChange={(e) => setFilters({ ...filters, rating: e.target.value })}
          >
            <option value="all">All Ratings</option>
            <option value="4+">4+ Stars</option>
            <option value="3+">3+ Stars</option>
            <option value="2+">2+ Stars</option>
          </select>
        </div>
      </div>

      {/* Doctor List */}
      {viewMode === 'list' ? (
        <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
          {sortedDoctors.map((doctor) => (
            <div key={doctor._id} className="col">
              <DoctorCard doctor={doctor} />
            </div>
          ))}
        </div>
      ) : (
        <div style={{ height: '600px' }}>
          <MapContainer
            center={[31.5204, 74.3587]} // Default to Lahore
            zoom={13}
            style={{ height: '100%', width: '100%' }}
          >
            <TileLayer
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            />
            {sortedDoctors.map((doctor) => (
              <Marker
                key={doctor._id}
                position={[doctor.hospital.latitude, doctor.hospital.longitude]}
              >
                <Popup>
                  <div>
                    <h6>{doctor.user.name}</h6>
                    <p>{doctor.specialities.join(', ')}</p>
                    <p>PKR {doctor.consultationFee}</p>
                    <Link to={`/doctors/${doctor._id}`} className="btn btn-sm btn-primary">
                      View Profile
                    </Link>
                  </div>
                </Popup>
              </Marker>
            ))}
          </MapContainer>
        </div>
      )}

      {sortedDoctors.length === 0 && (
        <div className="alert alert-info">
          No doctors found matching your criteria.
        </div>
      )}
    </div>
  );
};

export default FindDoctors;
