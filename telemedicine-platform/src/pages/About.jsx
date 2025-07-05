import React from 'react';
import './about.scss';
// import female from '../assets/female.png'
import female from '../assets/female.png'

const About = () => {
  return (
    <div className="about-container">
      <section className="about-intro">
        <div className="intro-text">
          <h1>Welcome to MediAI</h1>
          <p className="lead">
            Revolutionizing healthcare with AI-powered solutions and certified medical professionals.
          </p>
        </div>
        <div className="intro-image">
          <img src={female} alt="Doctor and AI" />
        </div>
      </section>

      <section className="about-mission">
        <h2>Our Mission</h2>
        <p>
          At MediAI, our mission is to make healthcare accessible and efficient for everyone through the power of artificial intelligence and telemedicine. We believe that technology and human expertise can work together to provide quality care anytime, anywhere.
        </p>
      </section>

      <section className="about-services">
        <h2>What We Offer</h2>
        <div className="services-grid">
          <div className="service-card">
            <h3>AI-Powered Diagnostics</h3>
            <p>Utilizing cutting-edge AI to analyze symptoms and provide preliminary diagnosis suggestions.</p>
          </div>
          <div className="service-card">
            <h3>Video Consultations</h3>
            <p>Connect with certified doctors instantly through secure video calls for your medical needs.</p>
          </div>
          <div className="service-card">
            <h3>Patient Records</h3>
            <p>Easy access to your medical history and prescriptions through a secure, cloud-based platform.</p>
          </div>
        </div>
      </section>

      <section className="about-footer">
        <div className="footer-content">
          <p>© 2025 MediAI. All Rights Reserved.</p>
          <p><strong>Contact:</strong> support@mediai.com</p>
        </div>
      </section>
    </div>
  );
};

export default About;

