import React from 'react';

const VideoCall = () => {
  return (
    <div className="container-fluid p-4 bg-dark text-white" style={{ height: '90vh' }}>
      <div className="row h-100">
        {/* Main video feed */}
        <div className="col-md-9 d-flex justify-content-center align-items-center bg-secondary rounded">
          <h4>Video Call (Doctor)</h4>
        </div>

        {/* Sidebar for chat and file sharing */}
        <div className="col-md-3 d-flex flex-column gap-3">
          <div className="bg-light text-dark p-3 rounded">
            <h6>Chat</h6>
            <p className="small text-muted">Coming soon...</p>
          </div>
          <div className="bg-light text-dark p-3 rounded">
            <h6>File Sharing</h6>
            <p className="small text-muted">Coming soon...</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VideoCall;
