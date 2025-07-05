import React from 'react';

const DashboardCard = ({ title, icon, value, color = 'primary' }) => {
  return (
    <div className="card shadow-sm border-0 mb-4">
      <div className="card-body d-flex align-items-center justify-content-between">
        <div>
          <h6 className="text-muted">{title}</h6>
          <h4 className={`text-${color} fw-bold`}>{value}</h4>
        </div>
        <div className={`display-5 text-${color}`}>{icon}</div>
      </div>
    </div>
  );
};

export default DashboardCard;
