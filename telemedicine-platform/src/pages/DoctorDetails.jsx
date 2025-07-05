import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { doctorAPI } from '../services/api';
import { toast } from 'react-toastify';

const DoctorDetails = () => {
  const { id } = useParams();
  const [doctor, setDoctor] = useState(null);
  const [loading, setLoading] = useState(true);
  const [chatMessages, setChatMessages] = useState([]);
  const [chatInput, setChatInput] = useState('');
  const [file, setFile] = useState(null);

  useEffect(() => {
    const fetchDoctor = async () => {
      try {
        const response = await doctorAPI.getDoctorById(id);
        setDoctor(response.data.data || response.data); // handle both formats
      } catch (error) {
        toast.error('Failed to load doctor details');
      } finally {
        setLoading(false);
      }
    };
    fetchDoctor();
  }, [id]);

  const handleChatSend = (e) => {
    e.preventDefault();
    if (chatInput.trim()) {
      setChatMessages([...chatMessages, { sender: 'You', text: chatInput }]);
      setChatInput('');
    }
  };

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleFileUpload = (e) => {
    e.preventDefault();
    if (file) {
      toast.success('File uploaded (mock)!');
      setFile(null);
    }
  };

  if (loading) return <div>Loading...</div>;
  if (!doctor) return <div>Doctor not found.</div>;

  return (
    <div className="container py-4">
      <div className="card mb-4">
        <div className="card-body d-flex align-items-center">
          {doctor.profileImage ? (
            <img src={doctor.profileImage} alt={doctor.user?.name} className="rounded-circle me-3" style={{ width: 80, height: 80, objectFit: 'cover' }} />
          ) : (
            <div className="rounded-circle me-3 bg-secondary d-flex align-items-center justify-content-center" style={{ width: 80, height: 80 }}>
              <i className="fas fa-user fa-2x text-white"></i>
            </div>
          )}
          <div>
            <h3>{doctor.user?.name}</h3>
            <p className="mb-1">{doctor.specialities?.join(', ')}</p>
            <p className="mb-1">{doctor.hospital?.name}, {doctor.hospital?.city}</p>
            <p className="mb-1">Experience: {doctor.experience} years</p>
            <p className="mb-1">Fee: PKR {doctor.consultationFee}</p>
            <p className="mb-1">Status: {doctor.workingStatus}</p>
            <p className="mb-1">Rating: {doctor.rating?.toFixed(1)} ({doctor.totalRatings} reviews)</p>
            <p className="mb-1">Bio: {doctor.bio}</p>
          </div>
        </div>
      </div>
      <div className="mb-4 d-flex gap-3">
        <Link to={`/book-appointment/${doctor._id}`} className="btn btn-success">Book Appointment</Link>
        <Link to={`/consultation?doctorId=${doctor._id}`} className="btn btn-primary">Start Consultation</Link>
      </div>
      <div className="row">
        <div className="col-md-6 mb-4">
          <div className="card">
            <div className="card-header">Chat with Doctor</div>
            <div className="card-body" style={{ maxHeight: 250, overflowY: 'auto' }}>
              {chatMessages.length === 0 && <div className="text-muted">No messages yet.</div>}
              {chatMessages.map((msg, idx) => (
                <div key={idx}><b>{msg.sender}:</b> {msg.text}</div>
              ))}
            </div>
            <form className="card-footer d-flex" onSubmit={handleChatSend}>
              <input type="text" className="form-control me-2" value={chatInput} onChange={e => setChatInput(e.target.value)} placeholder="Type a message..." name="chatMessage" />
              <button className="btn btn-primary" type="submit">Send</button>
            </form>
          </div>
        </div>
        <div className="col-md-6 mb-4">
          <div className="card">
            <div className="card-header">Upload Medical Report</div>
            <form className="card-body" onSubmit={handleFileUpload}>
              <input type="file" className="form-control mb-2" onChange={handleFileChange} name="medicalReport" />
              <button className="btn btn-secondary" type="submit" disabled={!file}>Upload</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DoctorDetails; 