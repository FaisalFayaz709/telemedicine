import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-toastify';
import axios from 'axios';

const BookAppointment = () => {
  const { doctorId } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [doctor, setDoctor] = useState(null);
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [symptoms, setSymptoms] = useState('');
  const [availableSlots, setAvailableSlots] = useState([]);

  useEffect(() => {
    loadDoctorDetails();
  }, [doctorId]);

  const loadDoctorDetails = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`/api/doctors/${doctorId}`);
      console.log('Doctor API response:', response.data);
      if (response.data.success) {
        setDoctor(response.data.data);
      }
    } catch (error) {
      console.error('Error loading doctor details:', error);
      toast.error('Failed to load doctor details');
      navigate('/find-doctors');
    } finally {
      setLoading(false);
    }
  };

  const handleDateChange = async (e) => {
    const date = e.target.value;
    setSelectedDate(date);
    setSelectedTime('');

    if (date) {
      try {
        const response = await axios.get(`/api/doctors/${doctorId}/availability?date=${date}`);
        if (response.data.success) {
          setAvailableSlots(response.data.data.availableSlots);
        }
      } catch (error) {
        console.error('Error loading availability:', error);
        toast.error('Failed to load available time slots');
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!selectedDate || !selectedTime || !symptoms) {
      toast.error('Please fill in all required fields');
      return;
    }

    try {
      setSaving(true);
      const response = await axios.post('/api/appointments', {
        doctorId: doctorId,
        date: selectedDate,
        time: selectedTime,
        symptoms,
        type: 'video'
      });

      if (response.data.success) {
        toast.success('Appointment booked successfully!');
        navigate('/appointments');
      }
    } catch (error) {
      console.error('Error booking appointment:', error);
      toast.error(error.response?.data?.message || 'Failed to book appointment');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ minHeight: '200px' }}>
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  if (!doctor) {
    return (
      <div className="alert alert-danger">
        Doctor not found
      </div>
    );
  }

  return (
    <div className="container py-4">
      <div className="row">
        <div className="col-md-8 mx-auto">
          <div className="card">
            <div className="card-body">
              {/* Doctor Details Section */}
              <div className="mb-4 text-center">
                <img
                  src={doctor.profileImage}
                  alt={doctor.user?.name}
                  style={{ width: 120, height: 120, borderRadius: '50%', objectFit: 'cover', marginBottom: 16 }}
                />
                <h3>{doctor.user?.name}</h3>
                <div><strong>{doctor.specialities?.join(', ') || 'Not specified'}</strong></div>
                <div>{doctor.hospital?.name || 'Not specified'}</div>
                <div>Experience: {doctor.experience} years</div>
                <div>Fee: PKR {doctor.consultationFee}</div>
                <div>Status: {doctor.workingStatus}</div>
                <div>Bio: {doctor.bio}</div>
              </div>

              <h2 className="card-title mb-4">Book Appointment</h2>

              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label htmlFor="appointmentDate" className="form-label">Select Date</label>
                  <input
                    type="date"
                    className="form-control"
                    id="appointmentDate"
                    name="appointmentDate"
                    value={selectedDate}
                    onChange={handleDateChange}
                    min={new Date().toISOString().split('T')[0]}
                    required
                  />
                </div>

                {selectedDate && (
                  <div className="mb-3">
                    <label className="form-label">Select Time</label>
                    {availableSlots.length > 0 ? (
                      <div className="row">
                        {availableSlots.map((slot) => (
                          <div key={slot} className="col-md-3 mb-2">
                            <button
                              type="button"
                              className={`btn w-100 ${
                                selectedTime === slot
                                  ? 'btn-primary'
                                  : 'btn-outline-primary'
                              }`}
                              onClick={() => setSelectedTime(slot)}
                            >
                              {slot}
                            </button>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="alert alert-info">
                        No available slots for this date
                      </div>
                    )}
                  </div>
                )}

                <div className="mb-3">
                  <label htmlFor="symptoms" className="form-label">Describe your symptoms</label>
                  <textarea
                    className="form-control"
                    id="symptoms"
                    name="symptoms"
                    rows="4"
                    value={symptoms}
                    onChange={(e) => setSymptoms(e.target.value)}
                    placeholder="Please describe your symptoms in detail"
                    required
                  />
                </div>

                <div className="d-grid">
                  <button
                    type="submit"
                    className="btn btn-primary"
                    disabled={saving || !selectedTime}
                  >
                    {saving ? (
                      <>
                        <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true" />
                        Booking...
                      </>
                    ) : (
                      'Book Appointment'
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookAppointment; 