import React, { useState } from 'react';

const FileSharing = () => {
  const [fileName, setFileName] = useState(null);

  const handleUpload = (e) => {
    const file = e.target.files[0];
    if (file) setFileName(file.name);
  };

  return (
    <div className="card shadow-sm border-0 mt-3">
      <div className="card-header bg-secondary text-white">File Sharing</div>
      <div className="card-body">
        <input 
          type="file" 
          className="form-control" 
          id="fileUpload"
          name="fileUpload"
          onChange={handleUpload} 
        />
        {fileName && <p className="mt-2">Uploaded: <strong>{fileName}</strong></p>}
      </div>
    </div>
  );
};

export default FileSharing;
