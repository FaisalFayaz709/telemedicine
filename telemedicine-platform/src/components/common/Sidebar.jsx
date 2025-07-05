import React from 'react';
import { Link } from 'react-router-dom';

const Sidebar = ({ role }) => {
  return (
    <div className="bg-light p-3 h-100 shadow-sm" style={{ minHeight: '100vh' }}>
      <h5 className="text-primary mb-4">{role} Panel</h5>
      <ul className="nav flex-column gap-2">
        <li className="nav-item">
          <Link to={`/dashboard/${role.toLowerCase()}`} className="nav-link">Dashboard</Link>
        </li>
        <li className="nav-item">
          <Link to="/appointments/list" className="nav-link">Appointments</Link>
        </li>
        <li className="nav-item">
          <Link to="/records/view" className="nav-link">EMR Viewer</Link>
        </li>
        <li className="nav-item">
          <Link to="/diagnosis" className="nav-link">AI Diagnosis</Link>
        </li>
        <li className="nav-item">
          <Link to="/diagnosis/history" className="nav-link">Diagnosis History</Link>
        </li>
        <li className="nav-item">
          <Link to="/login" className="nav-link text-danger">Logout</Link>
        </li>
      </ul>
    </div>
  );
};

export default Sidebar;
