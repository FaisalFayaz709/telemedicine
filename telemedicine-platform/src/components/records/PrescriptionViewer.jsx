import React from 'react';

const prescriptions = [
  {
    doctor: 'Dr. Sarah Malik',
    date: '2025-03-15',
    medicines: ['Paracetamol 500mg', 'Vitamin D3'],
    notes: 'Take for 5 days after meals.',
  },
  {
    doctor: 'Dr. Imran Bashir',
    date: '2025-02-10',
    medicines: ['Ibuprofen 400mg'],
    notes: 'Take only if pain persists.',
  },
];

const PrescriptionViewer = () => {
  return (
    <div className="container mt-5">
      <h3 className="text-primary mb-4">Past Prescriptions</h3>
      {prescriptions.map((presc, index) => (
        <div className="card mb-3 shadow-sm border-0" key={index}>
          <div className="card-body">
            <h5 className="mb-1">{presc.doctor}</h5>
            <small className="text-muted">{presc.date}</small>
            <p className="mt-3"><strong>Medicines:</strong> {presc.medicines.join(', ')}</p>
            <p><strong>Notes:</strong> {presc.notes}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default PrescriptionViewer;
