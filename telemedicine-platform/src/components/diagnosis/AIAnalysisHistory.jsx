import React from 'react';

const mockHistory = [
  {
    date: '2025-04-21',
    symptoms: 'Fever, cough, fatigue',
    result: 'Flu (mild). Take rest & fluids.',
  },
  {
    date: '2025-03-10',
    symptoms: 'Chest pain, short breath',
    result: 'Consult Cardiologist – Possible Angina.',
  },
];

const AIAnalysisHistory = () => {
  return (
    <div className="container mt-5">
      <h3 className="text-primary mb-4">Your AI Diagnosis History</h3>
      {mockHistory.map((entry, index) => (
        <div className="card mb-3 shadow-sm border-0" key={index}>
          <div className="card-body">
            <h6 className="text-muted">{entry.date}</h6>
            <p><strong>Symptoms:</strong> {entry.symptoms}</p>
            <p><strong>Diagnosis:</strong> {entry.result}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default AIAnalysisHistory;
