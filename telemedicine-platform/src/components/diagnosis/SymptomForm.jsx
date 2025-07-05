import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const SymptomForm = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    age: '',
    gender: '',
    symptoms: '',
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate diagnosis and redirect
    localStorage.setItem('lastSymptoms', JSON.stringify(formData));
    navigate('/diagnosis/result');
  };

  return (
    <div className="container mt-5">
      <h3 className="text-primary mb-4">AI Symptom Checker</h3>
      <form onSubmit={handleSubmit} className="row g-3">
        <div className="col-md-4">
          <label htmlFor="age" className="form-label">Age</label>
          <input
            type="number"
            id="age"
            name="age"
            placeholder="Your Age"
            className="form-control"
            value={formData.age}
            onChange={handleChange}
            required
          />
        </div>
        <div className="col-md-4">
          <label htmlFor="gender" className="form-label">Gender</label>
          <select
            id="gender"
            name="gender"
            className="form-select"
            value={formData.gender}
            onChange={handleChange}
            required
          >
            <option value="">Select Gender</option>
            <option>Male</option>
            <option>Female</option>
            <option>Other</option>
          </select>
        </div>
        <div className="col-md-12">
          <label htmlFor="symptoms" className="form-label">Symptoms</label>
          <textarea
            id="symptoms"
            name="symptoms"
            placeholder="Describe your symptoms..."
            className="form-control"
            rows="4"
            value={formData.symptoms}
            onChange={handleChange}
            required
          ></textarea>
        </div>
        <div className="col-12">
          <button className="btn btn-success">Analyze Symptoms</button>
        </div>
      </form>
    </div>
  );
};

export default SymptomForm;
