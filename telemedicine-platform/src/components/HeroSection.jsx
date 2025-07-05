import React from 'react';

const HeroSection = () => {
  return (
    <section className="hero-section bg-light text-center py-5">
      <div className="container">
        <h1 className="display-4 text-primary fw-bold">Connect with Doctors Instantly</h1>
        <p className="lead text-secondary">
          Get AI-powered diagnoses and expert advice from certified doctors.
        </p>

        {/* Search bar area */}
        <div className="row justify-content-center my-4">
          <div className="col-md-4 mb-2">
            <input type="text" className="form-control" placeholder="Search for doctors..." />
          </div>
          <div className="col-md-3 mb-2">
            <select className="form-select">
              <option>Select Location</option>
              <option>Lahore</option>
              <option>Islamabad</option>
              <option>Karachi</option>
            </select>
          </div>
          <div className="col-md-2 mb-2">
            <button className="btn btn-primary w-100">Search</button>
          </div>
        </div>

        {/* Call-to-action buttons */}
        <div className="d-flex justify-content-center gap-3">
          <button className="btn btn-success">Book Appointment</button>
          <button className="btn btn-outline-primary">Use AI Symptom Checker</button>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
