import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { appointmentsAPI } from '../services/api';
import { toast } from 'react-toastify';
import axios from 'axios';

const AppointmentList = () => {
  const { user } = useAuth();
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [formData, setFormData] = useState({
    doctorId: '',
    date: '',
    time: '',
    symptoms: '',
  });
  const [doctorQuery, setDoctorQuery] = useState('');
  const [doctorOptions, setDoctorOptions] = useState([]);
  const [doctorSearchLoading, setDoctorSearchLoading] = useState(false);

  useEffect(() => {
    if (user) {
    loadAppointments();
    }
  }, [user]);

  const loadAppointments = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await appointmentsAPI.getAll();
      if (response.data && Array.isArray(response.data.data)) {
      setAppointments(response.data.data);
      } else {
        setAppointments([]);
      }
    } catch (error) {
      console.error('Error loading appointments:', error);
      setError('Failed to load appointments');
      toast.error('Failed to load appointments');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await appointmentsAPI.create({ ...formData, doctorId: formData.doctorId });
      toast.success('Appointment created successfully');
      loadAppointments();
      setFormData({
        doctorId: '',
        date: '',
        time: '',
        symptoms: '',
      });
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to create appointment');
    }
  };

  const handleStatusUpdate = async (id, status) => {
    try {
      await appointmentsAPI.update(id, { status });
      toast.success('Appointment status updated');
      loadAppointments();
    } catch (error) {
      toast.error('Failed to update appointment status');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this appointment?')) {
      try {
        await appointmentsAPI.delete(id);
        toast.success('Appointment deleted successfully');
        loadAppointments();
      } catch (error) {
        toast.error('Failed to delete appointment');
      }
    }
  };

  // Doctor search handler
  const handleDoctorSearch = async (query) => {
    setDoctorQuery(query);
    setFormData({ ...formData, doctorId: '' });
    if (query.length < 2) {
      setDoctorOptions([]);
      return;
    }
    setDoctorSearchLoading(true);
    try {
      const res = await axios.get(`/api/doctors/search?name=${encodeURIComponent(query)}`);
      setDoctorOptions(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      setDoctorOptions([]);
    } finally {
      setDoctorSearchLoading(false);
    }
  };

  const handleDoctorSelect = (doctor) => {
    setFormData({ ...formData, doctorId: doctor._id });
    setDoctorQuery(doctor.user.name);
    setDoctorOptions([]);
  };

  // Helper to split appointments
  const splitAppointments = (appointments) => {
    const now = new Date();
    const upcoming = [];
    const past = [];
    appointments.forEach(app => {
      if (new Date(app.date) >= now) {
        upcoming.push(app);
      } else {
        past.push(app);
      }
    });
    return { upcoming, past };
  };

  const { upcoming, past } = splitAppointments(appointments);

  if (!user) {
    return (
      <div className="alert alert-warning" role="alert">
        Please log in to view appointments
      </div>
    );
  }

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ minHeight: '200px' }}>
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="alert alert-danger" role="alert">
        {error}
      </div>
    );
  }

  return (
    <div className="appointment-list">
      <h1 className="mb-4">Appointments</h1>

      {user.role === 'patient' && (
        <div className="card mb-4">
          <div className="card-body">
            <h5 className="card-title">Book New Appointment</h5>
            <form onSubmit={handleSubmit} autoComplete="off">
              <div className="row">
                <div className="col-md-6 mb-3 position-relative">
                  <label htmlFor="doctorId" className="form-label">
                    Doctor
                  </label>
                  <input
                    type="text"
                    className="form-control"
                    id="doctorId"
                    name="doctorId"
                    value={doctorQuery}
                    onChange={e => handleDoctorSearch(e.target.value)}
                    placeholder="Search doctor by name"
                    autoComplete="off"
                    required
                  />
                  {doctorSearchLoading && (
                    <div className="position-absolute bg-white border w-100 p-2" style={{zIndex: 10}}>
                      Searching...
                    </div>
                  )}
                  {Array.isArray(doctorOptions) && doctorOptions.length > 0 && (
                    <ul className="list-group position-absolute w-100" style={{zIndex: 10, maxHeight: 200, overflowY: 'auto'}}>
                      {doctorOptions.map(doc => (
                        <li
                          key={doc._id}
                          className="list-group-item list-group-item-action"
                          style={{ cursor: 'pointer' }}
                          onClick={() => handleDoctorSelect(doc)}
                        >
                          {doc.user.name} ({doc.user.email})
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
                <div className="col-md-6 mb-3">
                  <label htmlFor="date" className="form-label">
                    Date
                  </label>
                  <input
                    type="date"
                    className="form-control"
                    id="date"
                    name="date"
                    value={formData.date}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="col-md-6 mb-3">
                  <label htmlFor="time" className="form-label">
                    Time
                  </label>
                  <input
                    type="time"
                    className="form-control"
                    id="time"
                    name="time"
                    value={formData.time}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="col-md-6 mb-3">
                  <label htmlFor="symptoms" className="form-label">
                    Symptoms
                  </label>
                  <textarea
                    className="form-control"
                    id="symptoms"
                    name="symptoms"
                    value={formData.symptoms}
                    onChange={handleChange}
                    rows="3"
                  />
                </div>
              </div>
              <button type="submit" className="btn btn-primary">
                Book Appointment
              </button>
            </form>
          </div>
        </div>
      )}

      <div className="card">
        <div className="card-body">
          <h5 className="card-title">Upcoming Appointments</h5>
          {upcoming.length > 0 ? (
          <div className="table-responsive">
            <table className="table">
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Time</th>
                  <th>Status</th>
                  <th>
                    {user.role === 'doctor' ? 'Patient' : 'Doctor'}
                  </th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {upcoming.map((appointment) => (
                  <tr key={appointment._id}>
                    <td>
                      {new Date(appointment.date).toLocaleDateString()}
                    </td>
                      <td>{appointment.time || 'Not specified'}</td>
                    <td>
                      <span
                        className={`badge bg-${
                          appointment.status === 'confirmed'
                            ? 'success'
                            : appointment.status === 'pending'
                            ? 'warning'
                            : 'secondary'
                        }`}
                      >
                          {appointment.status || 'Pending'}
                      </span>
                    </td>
                    <td>
                      {user.role === 'doctor'
                          ? appointment.patient?.name || 'Unknown Patient'
                          : appointment.doctor?.name || 'Unknown Doctor'}
                    </td>
                    <td>
                      {user.role === 'doctor' && (
                        <div className="btn-group">
                          <button
                              className="btn btn-sm btn-success me-2"
                              onClick={() => handleStatusUpdate(appointment._id, 'confirmed')}
                            disabled={appointment.status === 'confirmed'}
                          >
                            Confirm
                          </button>
                          <button
                            className="btn btn-sm btn-danger"
                              onClick={() => handleDelete(appointment._id)}
                          >
                              Delete
                          </button>
                        </div>
                      )}
                      {user.role === 'patient' && (
                        <button
                          className="btn btn-sm btn-danger"
                          onClick={() => handleDelete(appointment._id)}
                        >
                            Cancel
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          ) : (
            <p className="text-muted">No upcoming appointments found</p>
          )}
        </div>
      </div>

      <div className="card mt-4">
        <div className="card-body">
          <h5 className="card-title">Past Appointments</h5>
          {past.length > 0 ? (
            <div className="table-responsive">
              <table className="table">
                <thead>
                  <tr>
                    <th>Date</th>
                    <th>Time</th>
                    <th>Status</th>
                    <th>{user.role === 'doctor' ? 'Patient' : 'Doctor'}</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {past.map((appointment) => (
                    <tr key={appointment._id}>
                      <td>{new Date(appointment.date).toLocaleDateString()}</td>
                      <td>{appointment.time || 'Not specified'}</td>
                      <td>
                        <span className={`badge bg-${appointment.status === 'confirmed' ? 'success' : appointment.status === 'pending' ? 'warning' : 'secondary'}`}>{appointment.status || 'Pending'}</span>
                      </td>
                      <td>{user.role === 'doctor' ? appointment.patient?.name || 'Unknown Patient' : appointment.doctor?.name || 'Unknown Doctor'}</td>
                      <td>
                        {user.role === 'doctor' && (
                          <div className="btn-group">
                            <button className="btn btn-sm btn-success me-2" onClick={() => handleStatusUpdate(appointment._id, 'confirmed')} disabled={appointment.status === 'confirmed'}>Confirm</button>
                            <button className="btn btn-sm btn-danger" onClick={() => handleDelete(appointment._id)}>Delete</button>
                          </div>
                        )}
                        {user.role === 'patient' && (
                          <button className="btn btn-sm btn-danger" onClick={() => handleDelete(appointment._id)}>Cancel</button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p className="text-muted">No past appointments found</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default AppointmentList; 