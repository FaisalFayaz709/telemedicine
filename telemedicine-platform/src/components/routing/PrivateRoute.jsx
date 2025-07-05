import { Navigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import Spinner from "../layout/Spinner";

const PrivateRoute = ({ children, adminOnly, doctorOnly, patientOnly }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ minHeight: '200px' }}>
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" />;
  }

  if (adminOnly && user.role !== 'admin') {
    return <Navigate to="/dashboard" />;
  }

  if (doctorOnly && user.role !== 'doctor') {
    return <Navigate to="/dashboard" />;
  }

  if (patientOnly && user.role !== 'patient') {
    return <Navigate to="/dashboard" />;
  }

  return children;
};

export default PrivateRoute; 