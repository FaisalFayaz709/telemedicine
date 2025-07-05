import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import api from '../services/api';

const Dashboard = () => {
  const { user, loading: authLoading } = useAuth();
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
    loadAppointments();
    }
  }, [user]);

  const loadAppointments = async () => {
    try {
      const response = await api.get('/appointments');
      if (response.data.success) {
      setAppointments(response.data.data);
      }
    } catch (error) {
      console.error('Error loading appointments:', error);
      if (error.response?.status === 401) {
        toast.error('Please log in to view appointments');
      } else {
      toast.error('Failed to load appointments');
      }
    } finally {
      setLoading(false);
    }
  };

  if (authLoading || loading) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ minHeight: '200px' }}>
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="container py-4">
        <div className="alert alert-warning">
          Please log in to view your dashboard.
        </div>
      </div>
    );
  }

  return (
    <div className="container py-4">
      <div className="row mb-4">
        <div className="col-md-12">
          <div className="card">
            <div className="card-body">
              <h2 className="card-title">
                {user.role === 'doctor' ? (
                  <>Welcome, Dr. {user.name}</>
                ) : user.role === 'patient' ? (
                  <>Welcome, {user.name}</>
                ) : (
                  <>Welcome, {user.name}</>
                )}
              </h2>
              <p className="card-text">
                {user.role === 'doctor' ? (
                  'Manage your appointments and profile from here.'
                ) : user.role === 'patient' ? (
                  'Book appointments and manage your health from here.'
                ) : (
                  'Welcome to the admin dashboard.'
                )}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="row mb-4">
        <div className="col-md-12">
          <div className="card">
            <div className="card-body">
              <h5 className="card-title">Quick Actions</h5>
              <div className="d-flex gap-2">
                {user.role === 'doctor' && (
                  <>
                    <Link to="/doctor-profile" className="btn btn-primary">
                      Manage Profile
                    </Link>
                    <Link to="/appointments" className="btn btn-outline-primary">
                      View Appointments
                    </Link>
                    <Link to="/dashboard/doctor" className="btn btn-success">
                      Chat with Patients
                    </Link>
                  </>
                )}
                {user.role === 'patient' && (
                  <>
                    <Link to="/find-doctors" className="btn btn-primary">
                      Find Doctors
                    </Link>
                    <Link to="/appointments" className="btn btn-outline-primary">
                      My Appointments
                </Link>
                  </>
                )}
                {user.role === 'admin' && (
                  <Link to="/admin" className="btn btn-primary">
                    Admin Panel
                </Link>
                )}
              </div>
              </div>
            </div>
          </div>
        </div>

      <div className="row">
        <div className="col-md-12">
          <div className="card">
            <div className="card-body">
              <h5 className="card-title">Recent Appointments</h5>
              {appointments.length > 0 ? (
                <div className="table-responsive">
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Date</th>
                        <th>Time</th>
                        <th>Type</th>
                        <th>Status</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {appointments.slice(0, 5).map((appointment) => (
                        <tr key={appointment._id}>
                          <td>{new Date(appointment.date).toLocaleDateString()}</td>
                          <td>{appointment.time}</td>
                          <td>{appointment.type}</td>
                          <td>
                            <span className={`badge bg-${appointment.status === 'completed' ? 'success' : appointment.status === 'cancelled' ? 'danger' : 'warning'}`}>
                              {appointment.status}
                            </span>
                          </td>
                          <td>
                            <Link to={`/appointments/${appointment._id}`} className="btn btn-sm btn-outline-primary">
                              View Details
                          </Link>
                          </td>
                        </tr>
                  ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <p className="text-muted">No appointments found.</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard; 