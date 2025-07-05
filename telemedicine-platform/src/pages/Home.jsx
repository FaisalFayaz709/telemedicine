import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Home = () => {
  const { user } = useAuth();

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero-section text-white text-center py-5">
        <div className="container">
          <h1 className="display-4 fw-bold mb-4">Welcome to TeleMed</h1>
          <p className="lead mb-4">
            Your trusted platform for online medical consultations and healthcare services
          </p>
          {!user ? (
            <div className="d-flex justify-content-center gap-3">
              <Link to="/register" className="btn btn-light btn-lg">
                Get Started
              </Link>
              <Link to="/login" className="btn btn-outline-light btn-lg">
                Sign In
              </Link>
            </div>
          ) : (
            <div className="d-flex justify-content-center gap-3">
              <Link to="/appointments" className="btn btn-light btn-lg">
                View Appointments
              </Link>
              <Link to="/symptom-analysis" className="btn btn-outline-light btn-lg">
                Symptom Analysis
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section py-5">
        <div className="container">
          <h2 className="text-center mb-5">Our Services</h2>
          <div className="row g-4">
            <div className="col-md-4">
              <div className="card h-100">
                <div className="card-body text-center">
                  <i className="bi bi-camera-video fs-1 text-primary mb-3"></i>
                  <h3 className="card-title h5">Video Consultations</h3>
                  <p className="card-text">
                    Connect with healthcare professionals through secure video calls
                  </p>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card h-100">
                <div className="card-body text-center">
                  <i className="bi bi-calendar-check fs-1 text-primary mb-3"></i>
                  <h3 className="card-title h5">Easy Scheduling</h3>
                  <p className="card-text">
                    Book appointments at your convenience with our online scheduling system
                  </p>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card h-100">
                <div className="card-body text-center">
                  <i className="bi bi-robot fs-1 text-primary mb-3"></i>
                  <h3 className="card-title h5">AI Symptom Analysis</h3>
                  <p className="card-text">
                    Get instant preliminary analysis of your symptoms using our AI technology
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section py-5">
        <div className="container text-center">
          <h2 className="mb-4">Ready to Get Started?</h2>
          <p className="lead mb-4">
            Join thousands of patients who trust TeleMed for their healthcare needs
          </p>
          {!user && (
            <Link to="/register" className="btn btn-primary btn-lg">
              Create an Account
            </Link>
          )}
        </div>
      </section>
    </div>
  );
};

export default Home; 