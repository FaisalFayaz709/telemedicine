import React, { useState } from 'react';

const EMREditor = () => {
  const [form, setForm] = useState({
    name: 'Ahmed Ali',
    age: 35,
    gender: 'Male',
    conditions: 'Diabetes, Hypertension',
    allergies: 'Penicillin',
  });

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = e => {
    e.preventDefault();
    alert('EMR updated!');
  };

  return (
    <div className="container mt-5">
      <h3 className="text-primary mb-4">Edit Medical Record</h3>
      <form onSubmit={handleSubmit} className="row g-3">
        <div className="col-md-6">
          <label htmlFor="name" className="form-label">Name</label>
          <input 
            type="text" 
            className="form-control" 
            id="name"
            name="name" 
            value={form.name} 
            onChange={handleChange} 
            required 
          />
        </div>
        <div className="col-md-3">
          <label htmlFor="age" className="form-label">Age</label>
          <input 
            type="number" 
            className="form-control" 
            id="age"
            name="age" 
            value={form.age} 
            onChange={handleChange} 
            required 
          />
        </div>
        <div className="col-md-3">
          <label htmlFor="gender" className="form-label">Gender</label>
          <select 
            className="form-select" 
            id="gender"
            name="gender" 
            value={form.gender} 
            onChange={handleChange}
          >
            <option>Male</option>
            <option>Female</option>
            <option>Other</option>
          </select>
        </div>
        <div className="col-12">
          <label htmlFor="conditions" className="form-label">Medical Conditions</label>
          <textarea 
            className="form-control" 
            id="conditions"
            name="conditions" 
            rows="2" 
            value={form.conditions} 
            onChange={handleChange}
          ></textarea>
        </div>
        <div className="col-12">
          <label htmlFor="allergies" className="form-label">Allergies</label>
          <textarea 
            className="form-control" 
            id="allergies"
            name="allergies" 
            rows="2" 
            value={form.allergies} 
            onChange={handleChange}
          ></textarea>
        </div>
        <div className="col-12">
          <button className="btn btn-success">Save Changes</button>
        </div>
      </form>
    </div>
  );
};

export default EMREditor;
