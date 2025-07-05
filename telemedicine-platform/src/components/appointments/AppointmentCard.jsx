import React from 'react';

const AppointmentCard = ({ doctor, date, status }) => {
  return (
    <div className="card shadow-sm mb-3 border-0">
      <div className="card-body d-flex justify-content-between align-items-center">
        <div>
          <h5 className="mb-1">{doctor}</h5>
          <small className="text-muted">{date}</small>
        </div>
        <span className={`badge bg-${status === 'Confirmed' ? 'success' : 'secondary'}`}>
          {status}
        </span>
      </div>
    </div>
  );
};

export default AppointmentCard;
