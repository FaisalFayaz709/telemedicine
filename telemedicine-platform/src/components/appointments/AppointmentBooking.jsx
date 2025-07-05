import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-toastify';

const AppointmentBooking = () => {
  const { doctorId } = useParams();
  const navigate = useNavigate();
  const [doctor, setDoctor] = useState(null);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({
    date: '',
    time: '',
    symptoms: ''
  });

  // Get token from localStorage
  const token = localStorage.getItem('token');

  // Configure axios with auth header
  const config = {
    headers: {
      'Authorization': `Bearer ${token}`
    }
  };

  useEffect(() => {
    const fetchDoctorDetails = async () => {
      try {
        const response = await axios.get(`/api/doctors/${doctorId}`, config);
        setDoctor(response.data);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching doctor details:', error);
        toast.error('Failed to load doctor details');
        setLoading(false);
      }
    };

    if (doctorId) {
      fetchDoctorDetails();
    }
  }, [doctorId]);

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async e => {
    e.preventDefault();
    try {
      const appointmentData = {
        doctorId,
        date: form.date,
        time: form.time,
        symptoms: form.symptoms,
        type: 'online' // Default to online consultation
      };
      
      const response = await axios.post('/api/appointments', appointmentData, config);
      
      if (response.data.success) {
        toast.success('Appointment booked successfully! The doctor will be notified.');
        navigate('/appointments');
      }
    } catch (error) {
      console.error('Error booking appointment:', error);
      if (error.response?.status === 401) {
        toast.error('Please login to book an appointment');
        navigate('/login');
      } else {
        toast.error(error.response?.data?.message || 'Failed to book appointment');
      }
    }
  };

  if (loading) {
    return <div className="container mt-5">Loading...</div>;
  }

  if (!doctor) {
    return <div className="container mt-5">Doctor not found</div>;
  }

  // Safely access doctor's name
  const doctorName = doctor.user?.name || 'Doctor';

  return (
    <div className="container mt-5">
      <h3 className="text-primary mb-4">Book an Appointment with Dr. {doctorName}</h3>
      <div className="card mb-4">
        <div className="card-body">
          <h5 className="card-title">Doctor Details</h5>
          <p className="card-text">
            <strong>Speciality:</strong> {doctor.specialities?.join(', ') || 'Not specified'}<br />
            <strong>Experience:</strong> {doctor.experience || 0} years<br />
            <strong>Consultation Fee:</strong> ${doctor.consultationFee || 0}
          </p>
        </div>
      </div>
      <form onSubmit={handleSubmit} className="row g-3">
        <div className="col-md-6">
          <label htmlFor="date" className="form-label">Appointment Date</label>
          <input
            id="date"
            name="date"
            value={form.date}
            onChange={handleChange}
            type="date"
            className="form-control"
            required
          />
        </div>
        <div className="col-md-6">
          <label htmlFor="time" className="form-label">Appointment Time</label>
          <input
            id="time"
            name="time"
            value={form.time}
            onChange={handleChange}
            type="time"
            className="form-control"
            required
          />
        </div>
        <div className="col-12">
          <label htmlFor="symptoms" className="form-label">Symptoms or Reason for Visit</label>
          <textarea
            id="symptoms"
            name="symptoms"
            value={form.symptoms}
            onChange={handleChange}
            className="form-control"
            rows="3"
            placeholder="Please describe your symptoms or reason for visit"
            required
          />
        </div>
        <div className="col-12">
          <button type="submit" className="btn btn-primary">Book Appointment</button>
        </div>
      </form>
    </div>
  );
};

export default AppointmentBooking;
