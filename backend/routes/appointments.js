const express = require('express');
const router = express.Router();
const { protect, authorize } = require('../middleware/auth');
const Appointment = require('../models/Appointment');
const Doctor = require('../models/Doctor');

// Create new appointment
router.post('/', protect, authorize('patient'), async (req, res) => {
  try {
    const { doctorId, date, time, type, symptoms } = req.body;

    // Find the doctor by doctorId
    const doctor = await Doctor.findById(doctorId);  // Corrected this line
    if (!doctor) {
      return res.status(404).json({
        success: false,
        message: 'Doctor not found'
      });
    }

    const appointment = await Appointment.create({
      doctor: doctorId,
      patient: req.user.id,
      date,
      time,
      type,
      symptoms
    });

    // Emit real-time event to the doctor
    const io = req.app.get('io');
    if (io) {
      io.to(doctorId).emit('newAppointment', appointment);
    }

    res.status(201).json({
      success: true,
      data: appointment
    });
  } catch (err) {
    console.error('Error creating appointment:', err);
    res.status(500).json({
      success: false,
      message: 'Server Error'
    });
  }
});

module.exports = router;


// const express = require('express');
// const router = express.Router();
// const { protect, authorize } = require('../middleware/auth');
// const Appointment = require('../models/Appointment');
// const Doctor = require('../models/Doctor');

// // Get all appointments for the logged-in user
// router.get('/', protect, async (req, res) => {
//   try {
//     let appointments;
//     if (req.user.role === 'doctor') {
//       appointments = await Appointment.find({ doctor: req.user.id })
//         .populate('patient', 'name email')
//         .sort('-date');
//     } else {
//       appointments = await Appointment.find({ patient: req.user.id })
//         .populate('doctor', 'name email')
//         .sort('-date');
//     }

//     res.json({
//       success: true,
//       data: appointments
//     });
//   } catch (err) {
//     console.error('Error fetching appointments:', err);
//     res.status(500).json({
//       success: false,
//       message: 'Server Error'
//     });
//   }
// });

// // Create new appointment
// router.post('/', protect, authorize('patient'), async (req, res) => {
//   try {
//     const { doctorId, date, time, type, symptoms } = req.body;

//     // Find the doctor
//     const doctor = await Doctor.findOne({ user: doctorId });
//     if (!doctor) {
//       return res.status(404).json({
//         success: false,
//         message: 'Doctor not found'
//       });
//     }

//     const appointment = await Appointment.create({
//       doctor: doctorId,
//       patient: req.user.id,
//       date,
//       time,
//       type,
//       symptoms
//     });

//     // Emit real-time event to the doctor
//     const io = req.app.get('io');
//     if (io) {
//       io.to(doctorId).emit('newAppointment', appointment);
//     }

//     res.status(201).json({
//       success: true,
//       data: appointment
//     });
//   } catch (err) {
//     console.error('Error creating appointment:', err);
//     res.status(500).json({
//       success: false,
//       message: 'Server Error'
//     });
//   }
// });

// // Update appointment status
// router.put('/:id', protect, authorize('doctor'), async (req, res) => {
//   try {
//     const { status } = req.body;
//     const appointment = await Appointment.findByIdAndUpdate(
//       req.params.id,
//       { status },
//       { new: true }
//     );

//     if (!appointment) {
//       return res.status(404).json({
//         success: false,
//         message: 'Appointment not found'
//       });
//     }

//     res.json({
//       success: true,
//       data: appointment
//     });
//   } catch (err) {
//     console.error('Error updating appointment:', err);
//     res.status(500).json({
//       success: false,
//       message: 'Server Error'
//     });
//   }
// });

// // Delete appointment
// router.delete('/:id', protect, async (req, res) => {
//   try {
//     const appointment = await Appointment.findById(req.params.id);

//     if (!appointment) {
//       return res.status(404).json({ message: 'Appointment not found' });
//     }

//     // Check if user is authorized to delete
//     if (req.user.role !== 'doctor' && appointment.patient.toString() !== req.user.id) {
//       return res.status(403).json({ message: 'Not authorized' });
//     }

//     await Appointment.deleteOne({ _id: req.params.id });
//     res.json({ message: 'Appointment removed' });
//   } catch (err) {
//     console.error('Error deleting appointment:', err);
//     res.status(500).json({ message: 'Server error' });
//   }
// });

// module.exports = router; 