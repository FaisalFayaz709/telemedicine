import React from 'react';

const EMRViewer = () => {
  const mockEMR = {
    name: 'Ahmed Ali',
    age: 35,
    gender: 'Male',
    conditions: ['Diabetes', 'Hypertension'],
    allergies: ['Penicillin'],
    lastVisit: '2025-04-20',
  };

  return (
    <div className="container mt-5">
      <h3 className="text-primary mb-4">Electronic Medical Record</h3>
      <ul className="list-group">
        <li className="list-group-item"><strong>Name:</strong> {mockEMR.name}</li>
        <li className="list-group-item"><strong>Age:</strong> {mockEMR.age}</li>
        <li className="list-group-item"><strong>Gender:</strong> {mockEMR.gender}</li>
        <li className="list-group-item"><strong>Conditions:</strong> {mockEMR.conditions.join(', ')}</li>
        <li className="list-group-item"><strong>Allergies:</strong> {mockEMR.allergies.join(', ')}</li>
        <li className="list-group-item"><strong>Last Visit:</strong> {mockEMR.lastVisit}</li>
      </ul>
    </div>
  );
};

export default EMRViewer;
