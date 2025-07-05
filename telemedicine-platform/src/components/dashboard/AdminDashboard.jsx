import React from 'react';
import DashboardCard from './DashboardCard';
import { FaUserMd, FaUserInjured, FaCalendar } from 'react-icons/fa';

const AdminDashboard = () => {
  return (
    <div className="container mt-5">
      <h2 className="text-primary mb-4">Admin Dashboard</h2>
      <div className="row">
        <div className="col-md-4">
          <DashboardCard
            title="Total Doctors"
            icon={<FaUserMd />}
            value="18"
            color="info"
          />
        </div>
        <div className="col-md-4">
          <DashboardCard
            title="Total Patients"
            icon={<FaUserInjured />}
            value="150"
            color="success"
          />
        </div>
        <div className="col-md-4">
          <DashboardCard
            title="Total Appointments"
            icon={<FaCalendar />}
            value="210"
            color="primary"
          />
        </div>
      </div>

      <div className="mt-4">
        <button className="btn btn-warning me-3">Manage Users</button>
        <button className="btn btn-outline-dark">System Settings</button>
      </div>
    </div>
  );
};

export default AdminDashboard;
