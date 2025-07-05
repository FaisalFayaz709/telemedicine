import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

// Components
import Navbar from './components/layout/Navbar';
import PrivateRoute from './components/routing/PrivateRoute';

// Pages
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import AppointmentList from './pages/AppointmentList';
import AdminPanel from './pages/AdminPanel';
import AdminLogin from './pages/AdminLogin';
import DoctorProfile from './pages/DoctorProfile';
import FindDoctors from './pages/FindDoctors';
import BookAppointment from './pages/BookAppointment';

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="App">
      <Navbar />
          <div className="container mt-4">
            <Routes>
              <Route path="/admin/login" element={<AdminLogin />} />
              <Route
                path="/admin"
                element={
                  <PrivateRoute adminOnly>
                    <AdminPanel />
                  </PrivateRoute>
                }
              />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route
                path="/dashboard"
                element={
                  <PrivateRoute>
                    <Dashboard />
                  </PrivateRoute>
                }
              />
              <Route
                path="/appointments"
                element={
                  <PrivateRoute>
                    <AppointmentList />
                  </PrivateRoute>
                }
              />
              <Route
                path="/doctor-profile"
                element={
                  <PrivateRoute doctorOnly>
                    <DoctorProfile />
                  </PrivateRoute>
                }
              />
              <Route
                path="/find-doctors"
                element={
                  <PrivateRoute patientOnly>
                    <FindDoctors />
                  </PrivateRoute>
                }
              />
              <Route
                path="/book-appointment/:doctorId"
                element={
                  <PrivateRoute patientOnly>
                    <BookAppointment />
                  </PrivateRoute>
                }
              />
              <Route path="/" element={<Navigate to="/dashboard" replace />} />
            </Routes>
          </div>
          <ToastContainer />
    </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
