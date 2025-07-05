import React, { useState, useEffect } from 'react';
import Sidebar from '../common/Sidebar';
import DashboardCard from './DashboardCard';
import { FaCalendarCheck, FaFileMedical, FaStethoscope } from 'react-icons/fa';
import { chatAPI, doctorAPI } from '../../services/api';
import './PatientChatAndReport.scss';

const PatientChatAndReport = () => {
  const [doctors, setDoctors] = useState([]);
  const [doctor, setDoctor] = useState(null);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [file, setFile] = useState(null);
  const [reports, setReports] = useState([]);

  // Fetch all doctors
  useEffect(() => {
    doctorAPI.getAllDoctors().then(res => {
      if (res.data && res.data.length > 0) {
        setDoctors(res.data);
        setDoctor(res.data[0]); // Default to first doctor
      }
    });
  }, []);

  // Fetch chat and reports when doctor is set
  useEffect(() => {
    if (doctor) {
      chatAPI.getChat(doctor._id).then(res => setMessages(res.data));
      chatAPI.getReports(doctor._id).then(res => setReports(res.data));
    }
  }, [doctor]);

  const sendMessage = (e) => {
    e.preventDefault();
    if (!input.trim() || !doctor) return;
    chatAPI.sendMessage(doctor._id, input, 'patient').then(res => {
      setMessages(prev => [...prev, res.data]);
      setInput('');
    });
  };

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleFileUpload = (e) => {
    e.preventDefault();
    if (file && doctor) {
      const formData = new FormData();
      formData.append('file', file);
      chatAPI.uploadReport(doctor._id, formData).then(res => {
        setReports(prev => [...prev, res.data]);
        setFile(null);
        e.target.reset();
      });
    }
  };

  return (
    <div className="patient-chat-report-container">
      <div className="patient-card">
        <div className="patient-card-header">Chat with Doctor</div>
        <div className="patient-card-body">
          {doctors.length > 1 && (
            <div className="mb-3">
              <label htmlFor="doctorSelect" className="form-label">Select Doctor</label>
              <select
                id="doctorSelect"
                className="form-select"
                value={doctor ? doctor._id : ''}
                onChange={e => setDoctor(doctors.find(d => d._id === e.target.value))}
              >
                {doctors.map(d => (
                  <option key={d._id} value={d._id}>{d.user?.name || d.name}</option>
                ))}
              </select>
            </div>
          )}
          {messages.length === 0 ? (
            <div className="no-messages">No messages yet.</div>
          ) : (
            <div className="messages-list">
              {messages.map((msg, idx) => (
                <div key={idx} className="message">{msg.text}</div>
              ))}
            </div>
          )}
        </div>
        <form className="patient-card-footer" onSubmit={sendMessage}>
          <input
            type="text"
            placeholder="Type a message..."
            value={input}
            onChange={e => setInput(e.target.value)}
          />
          <button type="submit">Send</button>
        </form>
      </div>
      <div className="patient-card">
        <div className="patient-card-header">Upload Medical Report</div>
        <form className="patient-card-body" onSubmit={handleFileUpload}>
          <input
            type="file"
            onChange={handleFileChange}
            style={{ marginBottom: 12 }}
          />
          <button type="submit" disabled={!file}>Upload</button>
        </form>
        <div className="patient-card-body">
          <h6>Uploaded Reports</h6>
          <ul>
            {reports.map(r => (
              <li key={r._id}>
                <a href={r.fileUrl} target="_blank" rel="noopener noreferrer">{r.fileName}</a> <span style={{ color: '#aaa', fontSize: 12 }}>{new Date(r.uploadedAt).toLocaleDateString()}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

const PatientDashboard = () => {
  return (
    <div className="container-fluid mt-4">
      <div className="row">
        {/* Sidebar */}
        <div className="col-md-3">
          <Sidebar role="Patient" />
        </div>

        {/* Main Content */}
        <div className="col-md-9">
          <h2 className="text-primary mb-4">Welcome, Patient!</h2>
          <div className="row">
            <div className="col-md-4">
              <DashboardCard
                title="Upcoming Appointments"
                icon={<FaCalendarCheck />}
                value="2"
                color="success"
              />
            </div>
            <div className="col-md-4">
              <DashboardCard
                title="Medical Records"
                icon={<FaFileMedical />}
                value="5"
                color="warning"
              />
            </div>
            <div className="col-md-4">
              <DashboardCard
                title="Consulted Doctors"
                icon={<FaStethoscope />}
                value="3"
                color="info"
              />
            </div>
          </div>

          <div className="mt-4">
            <button className="btn btn-primary me-3">Book Appointment</button>
            <button className="btn btn-outline-secondary">View EMR</button>
          </div>

          {/* Patient chat and report section */}
          <div className="mt-5">
            <PatientChatAndReport />
          </div>
        </div>
      </div>
    </div>
  );
};

export default PatientDashboard;
