import React from 'react';

const DiagnosisResult = () => {
  const data = JSON.parse(localStorage.getItem('lastSymptoms')) || {
    age: '',
    gender: '',
    symptoms: '',
  };

  const fakeDiagnosis = "Possible Flu or Viral Infection. Recommended: rest, fluids, and paracetamol.";

  return (
    <div className="container mt-5">
      <h3 className="text-primary mb-4">AI Diagnosis Result</h3>
      <div className="card shadow-sm border-0">
        <div className="card-body">
          <h5 className="text-secondary">Submitted Info:</h5>
          <p><strong>Age:</strong> {data.age}</p>
          <p><strong>Gender:</strong> {data.gender}</p>
          <p><strong>Symptoms:</strong> {data.symptoms}</p>

          <hr />

          <h5 className="text-success">Diagnosis Result:</h5>
          <p>{fakeDiagnosis}</p>
        </div>
      </div>
    </div>
  );
};

export default DiagnosisResult;
