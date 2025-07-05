import React from 'react';
import { FaStethoscope, FaHeartbeat, FaChild, FaUserMd } from 'react-icons/fa'; // ✅ fixed

const specialties = [
  { icon: <FaStethoscope />, label: 'General Physician' },
  { icon: <FaUserMd />, label: 'Dermatologist' },
  { icon: <FaHeartbeat />, label: 'Cardiologist' },
  { icon: <FaChild />, label: 'Pediatrician' },
];

const SpecialtiesSection = () => {
  return (
    <section className="specialties-section py-5 bg-white">
      <div className="container text-center">
        <h2 className="mb-4 text-primary">Top Specialties</h2>
        <div className="row justify-content-center">
          {specialties.map((item, index) => (
            <div className="col-6 col-md-3 mb-4" key={index}>
              <div className="card border-0 shadow-sm h-100">
                <div className="card-body d-flex flex-column align-items-center">
                  <div className="display-5 text-primary mb-3">{item.icon}</div>
                  <h6>{item.label}</h6>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SpecialtiesSection;
