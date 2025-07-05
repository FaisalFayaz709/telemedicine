import React, { useState, useEffect } from 'react';
import { chatAPI } from '../../services/api';
import './Dashboard.scss';

function PatientList({ onSelect, selectedPatient }) {
  const [patients, setPatients] = useState([]);
  useEffect(() => {
    chatAPI.getPatients().then(res => setPatients(res.data));
  }, []);
  return (
    <div>
      <h4>Patients</h4>
      {patients.map((p) => (
        <div
          key={p._id}
          onClick={() => onSelect(p)}
          className={`patient-list-item${selectedPatient?._id === p._id ? ' selected' : ''}`}
        >
          <div className="patient-avatar">
            {p.name.split(' ').map(n => n[0]).join('').toUpperCase()}
          </div>
          <div>
            <div style={{ fontWeight: 'bold' }}>{p.name}</div>
            <div style={{ fontSize: 12, color: '#aaa' }}>{p.email}</div>
          </div>
        </div>
      ))}
    </div>
  );
}

function ChatWindow({ patient }) {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  useEffect(() => {
    if (patient) {
      chatAPI.getChat(patient._id).then(res => setMessages(res.data));
    }
  }, [patient]);
  const sendMessage = (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    chatAPI.sendMessage(patient._id, input, 'doctor').then(res => {
      setMessages(prev => [...prev, res.data]);
      setInput('');
    });
  };
  return (
    <div className="chat-window">
      <div style={{ flex: 1, overflowY: 'auto', marginBottom: 8 }}>
        {messages.length === 0 ? (
          <div className="no-messages">No messages yet.</div>
        ) : (
          messages.map((msg, idx) => (
            <div key={idx} className={`chat-message-row ${msg.from}`}>
              <div className="chat-bubble">{msg.text}</div>
              <div className="chat-meta">{new Date(msg.time).toLocaleTimeString()}</div>
            </div>
          ))
        )}
      </div>
      <form className="chat-input-row" onSubmit={sendMessage}>
        <input
          value={input}
          onChange={e => setInput(e.target.value)}
          placeholder="Type a message..."
        />
        <button type="submit">Send</button>
      </form>
    </div>
  );
}

function MedicalReportPanel({ patient }) {
  const [reports, setReports] = useState([]);
  useEffect(() => {
    if (patient) {
      chatAPI.getReports(patient._id).then(res => setReports(res.data));
    }
  }, [patient]);
  const handleUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const formData = new FormData();
      formData.append('file', file);
      chatAPI.uploadReport(patient._id, formData).then(res => {
        setReports(prev => [...prev, res.data]);
      });
    }
  };
  return (
    <div className="medical-report-panel">
      <h5>Medical Reports</h5>
      <ul>
        {reports.map(r => (
          <li key={r._id}>
            <a href={r.fileUrl} target="_blank" rel="noopener noreferrer">{r.fileName}</a> <span style={{ color: '#aaa', fontSize: 12 }}>{new Date(r.uploadedAt).toLocaleDateString()}</span>
          </li>
        ))}
      </ul>
      <input type="file" onChange={handleUpload} />
    </div>
  );
}

const DoctorDashboard = () => {
  const [selectedPatient, setSelectedPatient] = useState(null);
  return (
    <div className="doctor-dashboard" style={{ display: 'flex', height: '100vh' }}>
      <div className="sidebar" style={{ width: 320, borderRight: '1px solid #eee', background: '#181818', color: '#fff', overflowY: 'auto' }}>
        <PatientList onSelect={setSelectedPatient} selectedPatient={selectedPatient} />
      </div>
      <div className="main-content" style={{ flex: 1, display: 'flex', flexDirection: 'column', background: '#222' }}>
        {selectedPatient ? (
          <>
            <ChatWindow patient={selectedPatient} />
            <MedicalReportPanel patient={selectedPatient} />
          </>
        ) : (
          <div style={{ color: '#fff', textAlign: 'center', marginTop: '40vh' }}>Select a patient to start</div>
        )}
      </div>
    </div>
  );
};

export default DoctorDashboard;
