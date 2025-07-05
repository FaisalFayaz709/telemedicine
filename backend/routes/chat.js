const express = require('express');
const ChatMessage = require('../models/ChatMessage');
const MedicalReport = require('../models/MedicalReport');
const User = require('../models/User');
const { protect } = require('../middleware/auth');
const router = express.Router();

// Get all patients who have chatted or sent a report to this doctor
router.get('/patients', protect, async (req, res) => {
  const doctorId = req.user.id;
  const chatPatients = await ChatMessage.find({ doctorId }).distinct('patientId');
  const reportPatients = await MedicalReport.find({ doctorId }).distinct('patientId');
  const patientIds = Array.from(new Set([...chatPatients, ...reportPatients]));
  const patients = await User.find({ _id: { $in: patientIds } }, 'name email');
  res.json(patients);
});

// Get chat history with a patient
router.get('/chat/:patientId', protect, async (req, res) => {
  const doctorId = req.user.id;
  const patientId = req.params.patientId;
  const messages = await ChatMessage.find({ doctorId, patientId }).sort('time');
  res.json(messages);
});

// Send a message
router.post('/chat/:patientId', protect, async (req, res) => {
  const doctorId = req.user.id;
  const patientId = req.params.patientId;
  const { text, from } = req.body;
  const message = await ChatMessage.create({ doctorId, patientId, text, from });
  res.json(message);
});

// Get medical reports for a patient
router.get('/reports/:patientId', protect, async (req, res) => {
  const doctorId = req.user.id;
  const patientId = req.params.patientId;
  const reports = await MedicalReport.find({ doctorId, patientId });
  res.json(reports);
});

// Upload a new report for a patient (assume file upload middleware is set up)
router.post('/reports/:patientId', protect, async (req, res) => {
  const doctorId = req.user.id;
  const patientId = req.params.patientId;
  // Assume file is uploaded and available as req.file
  const { originalname, path } = req.file;
  const report = await MedicalReport.create({
    doctorId,
    patientId,
    fileUrl: path,
    fileName: originalname
  });
  res.json(report);
});

module.exports = router; 