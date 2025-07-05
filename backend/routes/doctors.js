const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const { upload, handleMulterError } = require('../config/cloudinary');
const {
  updateProfile,
  getProfile,
  getAllDoctors,
  getDoctorById,
  uploadProfileImage
} = require('../controllers/doctors');

// @route   POST /api/doctors/profile
// @desc    Create or update doctor profile
// @access  Private
router.post('/profile', protect, updateProfile);

// @route   POST /api/doctors/profile/image
// @desc    Upload doctor profile image
// @access  Private
router.post('/profile/image', protect, upload.single('profileImage'), handleMulterError, uploadProfileImage);

// @route   GET /api/doctors/profile
// @desc    Get doctor profile
// @access  Private
router.get('/profile', protect, getProfile);

// @route   GET /api/doctors
// @desc    Get all doctors
// @access  Public
router.get('/', getAllDoctors);

// Search doctors by name
router.get('/search', async (req, res) => {
  try {
    const name = req.query.name;
    if (!name) return res.status(400).json({ message: 'Name query required' });
    // Find doctors whose user.name matches the query (case-insensitive)
    const doctors = await require('../models/Doctor').find()
      .populate({
        path: 'user',
        match: { name: { $regex: name, $options: 'i' } },
        select: 'name email'
      });
    // Filter out doctors where user is null (no match)
    const filtered = doctors.filter(doc => doc.user);
    res.json(filtered);
  } catch (err) {
    console.error('Error in /api/doctors/search:', err);
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// @route   GET /api/doctors/:id
// @desc    Get doctor by ID
// @access  Public
router.get('/:id', getDoctorById);

module.exports = router; 