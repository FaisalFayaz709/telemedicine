import React from 'react';

const FooterSection = () => {
  return (
    <footer className="bg-dark text-white py-4 mt-5">
      <div className="container text-center">
        <div className="mb-3">
          <a href="#" className="text-white text-decoration-none me-3">About</a>
          <a href="#" className="text-white text-decoration-none me-3">Contact</a>
          <a href="#" className="text-white text-decoration-none me-3">Privacy</a>
          <a href="#" className="text-white text-decoration-none me-3">Terms</a>
          <a href="#" className="text-white text-decoration-none">Help Center</a>
        </div>
        <p className="mb-0">&copy; 2025 MediAI. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default FooterSection;
