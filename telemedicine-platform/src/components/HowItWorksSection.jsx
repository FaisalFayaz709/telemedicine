import React from 'react';
import { FaSearch, FaVideo, FaFileMedical } from 'react-icons/fa';

const steps = [
  {
    icon: <FaSearch />,
    title: 'Search',
    description: 'Find the right doctor for your symptoms.',
  },
  {
    icon: <FaVideo />,
    title: 'Consult Online',
    description: 'Talk to a certified doctor from anywhere.',
  },
  {
    icon: <FaFileMedical />,
    title: 'Get AI Report',
    description: 'Receive a smart diagnosis and prescription.',
  },
];

const HowItWorksSection = () => {
  return (
    <section className="how-it-works-section py-5 bg-light">
      <div className="container text-center">
        <h2 className="text-primary mb-4">How It Works</h2>
        <div className="row">
          {steps.map((step, index) => (
            <div className="col-md-4 mb-4" key={index}>
              <div className="card border-0 shadow-sm h-100">
                <div className="card-body">
                  <div className="display-4 text-primary mb-3">{step.icon}</div>
                  <h5 className="fw-bold">{step.title}</h5>
                  <p className="text-muted">{step.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
