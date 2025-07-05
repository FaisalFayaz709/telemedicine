import React from 'react';
import ChatBox from '../components/consultation/ChatBox';
import FileSharing from '../components/consultation/FileSharing';

const Consultation = () => {
  return (
    <div className="container mt-4">
      <h3 className="text-primary mb-3">Live Consultation</h3>
      <div className="row">
        <div className="col-md-8">
          <div className="bg-dark text-white p-5 rounded mb-4">Video Feed Placeholder</div>
        </div>
        <div className="col-md-4">
          <ChatBox />
          <FileSharing />
        </div>
      </div>
    </div>
  );
};

export default Consultation;
