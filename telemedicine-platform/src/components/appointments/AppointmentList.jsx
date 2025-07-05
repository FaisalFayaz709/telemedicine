import React from 'react';
import AppointmentCard from './AppointmentCard';

const mockAppointments = [
  { doctor: 'Dr. Sara Ahmad', date: '2025-05-10 – 10:00 AM', status: 'Confirmed' },
  { doctor: 'Dr. Ali Raza', date: '2025-05-12 – 2:00 PM', status: 'Pending' },
];

const AppointmentList = () => {
  return (
    <div className="container mt-5">
      <h3 className="text-primary mb-4">Your Appointments</h3>
      {mockAppointments.map((appt, index) => (
        <AppointmentCard
          key={index}
          doctor={appt.doctor}
          date={appt.date}
          status={appt.status}
        />
      ))}
    </div>
  );
};

export default AppointmentList;
