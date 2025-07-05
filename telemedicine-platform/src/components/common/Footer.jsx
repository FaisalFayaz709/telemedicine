import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-dark text-center text-white py-4 mt-5 border-top">
      <div className="container">
        <p className="mb-1">
          &copy; {new Date().getFullYear()} <strong>MediAI</strong>. All rights reserved.
        </p>
        <div className="small">
          <a href="#" className="text-white text-decoration-none me-3">Privacy Policy</a>
          <a href="#" className="text-white text-decoration-none me-3">Terms</a>
          <a href="#" className="text-white text-decoration-none">Help Center</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
