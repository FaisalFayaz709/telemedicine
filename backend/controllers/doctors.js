const Doctor = require('../models/Doctor');
const User = require('../models/User');

// @desc    Upload doctor profile image
// @route   POST /api/doctors/profile/image
// @access  Private
exports.uploadProfileImage = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'No image file provided' });
    }

    const doctor = await Doctor.findOne({ user: req.user.id });
    if (!doctor) {
      return res.status(404).json({ message: 'Doctor profile not found' });
    }

    // Update only the profile image field using findOneAndUpdate
    const updatedDoctor = await Doctor.findOneAndUpdate(
      { user: req.user.id },
      { $set: { profileImage: req.file.path } },
      { 
        new: true,
        runValidators: false,
        context: 'query'
      }
    );

    if (!updatedDoctor) {
      return res.status(404).json({ message: 'Doctor profile not found' });
    }

    res.json({
      success: true,
      data: {
        profileImage: updatedDoctor.profileImage
      }
    });
  } catch (err) {
    console.error('Error uploading profile image:', err);
    res.status(500).json({ 
      message: 'Server error',
      error: err.message 
    });
  }
};

// @desc    Create or update doctor profile
// @route   POST /api/doctors/profile
// @access  Private
exports.updateProfile = async (req, res) => {
  try {
    const {
      specialization,
      experience,
      education,
      hospital,
      consultationFee,
      availability,
      profileImage,
      bio,
      workingStatus,
      specialities
    } = req.body;

    // Check if user is a doctor
    const user = await User.findById(req.user.id);
    if (!user || user.role !== 'doctor') {
      return res.status(403).json({ message: 'Not authorized to create doctor profile' });
    }

    // Check if profile already exists
    let doctor = await Doctor.findOne({ user: req.user.id });

    if (doctor) {
      // Update existing profile
      doctor = await Doctor.findOneAndUpdate(
        { user: req.user.id },
        {
          specialization,
          experience,
          education,
          hospital,
          consultationFee,
          availability,
          profileImage,
          bio,
          workingStatus,
          specialities
        },
        { new: true }
      );
    } else {
      // Create new profile
      doctor = await Doctor.create({
        user: req.user.id,
        specialization,
        experience,
        education,
        hospital,
        consultationFee,
        availability,
        profileImage,
        bio,
        workingStatus,
        specialities
      });
    }

    res.json(doctor);
  } catch (err) {
    console.error('Error updating doctor profile:', err);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Get doctor profile
// @route   GET /api/doctors/profile
// @access  Private
exports.getProfile = async (req, res) => {
  try {
    const doctor = await Doctor.findOne({ user: req.user.id })
      .populate('user', 'name email');

    if (!doctor) {
      return res.status(404).json({ message: 'Doctor profile not found' });
    }

    res.json(doctor);
  } catch (err) {
    console.error('Error getting doctor profile:', err);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Get all doctors
// @route   GET /api/doctors
// @access  Public
exports.getAllDoctors = async (req, res) => {
  try {
    const doctors = await Doctor.find()
      .populate('user', 'name email')
      .select('-reviews');

    res.json(doctors);
  } catch (err) {
    console.error('Error getting all doctors:', err);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Get doctor by ID
// @route   GET /api/doctors/:id
// @access  Public
exports.getDoctorById = async (req, res) => {
  try {
    const doctor = await Doctor.findById(req.params.id)
      .populate('user', 'name email');

    if (!doctor) {
      return res.status(404).json({ message: 'Doctor not found' });
    }

    res.json({ success: true, data: doctor });
  } catch (err) {
    console.error('Error getting doctor by ID:', err);
    res.status(500).json({ message: 'Server error' });
  }
}; 