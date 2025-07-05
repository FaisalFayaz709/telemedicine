// Styles
import './styles/main.scss';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import 'react-toastify/dist/ReactToastify.css';

// React and routing
import React, { StrictMode } from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

// Context providers
import { AuthProvider } from './context/AuthContext';

// Components
import { ToastContainer } from 'react-toastify';
import Layout from './components/common/Layout';
import ProtectedRoute from './components/ProtectedRoute';

// Pages
import App from './App';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import AppointmentList from './pages/AppointmentList';
import VideoConsultation from './pages/VideoConsultation';
import SymptomAnalysis from './pages/SymptomAnalysis';
import Unauthorized from './pages/Unauthorized';
import PatientDashboard from './components/dashboard/PatientDashboard';
import DoctorDashboard from './components/dashboard/DoctorDashboard';
import AdminDashboard from './components/dashboard/AdminDashboard';
import AppointmentBooking from './components/appointments/AppointmentBooking';
import SymptomForm from './components/diagnosis/SymptomForm';
import DiagnosisResult from './components/diagnosis/DiagnosisResult';
import AIAnalysisHistory from './components/diagnosis/AIAnalysisHistory';
import EMRViewer from './components/records/EMRViewer';
import EMREditor from './components/records/EMREditor';
import PrescriptionViewer from './components/records/PrescriptionViewer';
import Consultation from './pages/Consultation';
import FindDoctors from './pages/FindDoctors';
import About from './pages/About';
import AdminLogin from './pages/AdminLogin';
import DoctorProfile from './pages/DoctorProfile';
import DoctorDetails from './pages/DoctorDetails';
import Admin from './pages/Admin';

// Create a custom history object
const createHistory = () => {
  const history = window.history;
  return {
    push: (path) => {
      history.pushState(null, '', path);
      window.dispatchEvent(new PopStateEvent('popstate'));
    },
    replace: (path) => {
      history.replaceState(null, '', path);
      window.dispatchEvent(new PopStateEvent('popstate'));
    }
  };
};

ReactDOM.createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider>
      <BrowserRouter>
        <ToastContainer position="top-right" autoClose={3000} />
        <Routes>
          {/* Public routes */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/unauthorized" element={<Unauthorized />} />
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin" element={<Admin />} />

          {/* Protected routes with navbar */}
          <Route element={<Layout />}>
            <Route path="/" element={<Home />} />
            
            {/* Dashboard routes */}
            <Route path="/dashboard" element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            } />
            <Route path="/dashboard/patient" element={
              <ProtectedRoute>
                <PatientDashboard />
              </ProtectedRoute>
            } />
            <Route path="/dashboard/doctor" element={
              <ProtectedRoute>
                <DoctorDashboard />
              </ProtectedRoute>
            } />
            <Route path="/dashboard/admin" element={
              <ProtectedRoute>
                <AdminDashboard />
              </ProtectedRoute>
            } />

            {/* Appointment routes */}
            <Route path="/appointments" element={
              <ProtectedRoute>
                <AppointmentList />
              </ProtectedRoute>
            } />
            <Route path="/appointments/book" element={
              <ProtectedRoute>
                <AppointmentBooking />
              </ProtectedRoute>
            } />
            <Route path="/book-appointment/:doctorId" element={
              <ProtectedRoute roles={['patient']}>
                <AppointmentBooking />
              </ProtectedRoute>
            } />

            {/* Diagnosis routes */}
            <Route path="/symptom-analysis" element={
              <ProtectedRoute>
                <SymptomAnalysis />
              </ProtectedRoute>
            } />
            <Route path="/diagnosis" element={
              <ProtectedRoute>
                <SymptomForm />
              </ProtectedRoute>
            } />
            <Route path="/diagnosis/result" element={
              <ProtectedRoute>
                <DiagnosisResult />
              </ProtectedRoute>
            } />
            <Route path="/diagnosis/history" element={
              <ProtectedRoute>
                <AIAnalysisHistory />
              </ProtectedRoute>
            } />

            {/* Medical records routes */}
            <Route path="/records/view" element={
              <ProtectedRoute>
                <EMRViewer />
              </ProtectedRoute>
            } />
            <Route path="/records/edit" element={
              <ProtectedRoute>
                <EMREditor />
              </ProtectedRoute>
            } />
            <Route path="/records/prescriptions" element={
              <ProtectedRoute>
                <PrescriptionViewer />
              </ProtectedRoute>
            } />

            {/* Consultation routes */}
            <Route path="/consultation" element={
              <ProtectedRoute>
                <Consultation />
              </ProtectedRoute>
            } />
            <Route path="/consultation/:appointmentId" element={
              <ProtectedRoute>
                <VideoConsultation />
              </ProtectedRoute>
            } />

            {/* Other routes */}
            <Route path="/find-doctors" element={
              <ProtectedRoute roles={['patient']}>
                <FindDoctors />
              </ProtectedRoute>
            } />
            <Route path="/about" element={<About />} />
            <Route path="/doctor-profile" element={
              <ProtectedRoute roles={['doctor']}>
                <DoctorProfile />
              </ProtectedRoute>
            } />
            <Route path="/doctors/:id" element={
              <ProtectedRoute roles={['patient']}>
                <DoctorDetails />
              </ProtectedRoute>
            } />
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  </StrictMode>
);
