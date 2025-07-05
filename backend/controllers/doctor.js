const Doctor = require('../models/Doctor');
const User = require('../models/User');

// @desc    Create or update doctor profile
// @route   POST /api/doctors/profile
// @access  Private (Doctor only)
exports.createOrUpdateProfile = async (req, res) => {
  try {
    const {
      workingStatus,
      hospital,
      specialities,
      availability,
      consultationFee,
      experience,
      education,
      bio,
      profileImage
    } = req.body;

    let doctor = await Doctor.findOne({ user: req.user.id });

    if (doctor) {
      // Update
      doctor = await Doctor.findOneAndUpdate(
        { user: req.user.id },
        {
          workingStatus,
          hospital,
          specialities,
          availability,
          consultationFee,
          experience,
          education,
          bio,
          profileImage
        },
        { new: true }
      );
    } else {
      // Create
      doctor = await Doctor.create({
        user: req.user.id,
        workingStatus,
        hospital,
        specialities,
        availability,
        consultationFee,
        experience,
        education,
        bio,
        profileImage
      });
    }

    res.json({
      success: true,
      data: doctor
    });
  } catch (err) {
    console.error('Error in createOrUpdateProfile:', err);
    res.status(500).json({
      success: false,
      message: 'Server Error'
    });
  }
};

// @desc    Get doctor profile
// @route   GET /api/doctors/profile
// @access  Private (Doctor only)
exports.getProfile = async (req, res) => {
  try {
    const doctor = await Doctor.findOne({ user: req.user.id });
    
    if (!doctor) {
      return res.json({
        success: true,
        data: {
          workingStatus: 'Available',
          hospital: {
            name: '',
            address: '',
            city: ''
          },
          specialities: [''],
          availability: [
            { day: 'Monday', startTime: '09:00', endTime: '17:00', isAvailable: true },
            { day: 'Tuesday', startTime: '09:00', endTime: '17:00', isAvailable: true },
            { day: 'Wednesday', startTime: '09:00', endTime: '17:00', isAvailable: true },
            { day: 'Thursday', startTime: '09:00', endTime: '17:00', isAvailable: true },
            { day: 'Friday', startTime: '09:00', endTime: '17:00', isAvailable: true },
            { day: 'Saturday', startTime: '09:00', endTime: '17:00', isAvailable: true },
            { day: 'Sunday', startTime: '09:00', endTime: '17:00', isAvailable: true }
          ],
          consultationFee: 0,
          experience: 0,
          education: [{ degree: '', institution: '', year: new Date().getFullYear() }],
          bio: ''
        }
      });
    }

    res.json({
      success: true,
      data: doctor
    });
  } catch (err) {
    console.error('Error in getProfile:', err);
    res.status(500).json({
      success: false,
      message: 'Server Error'
    });
  }
};

// @desc    Get all doctors
// @route   GET /api/doctors
// @access  Public
exports.getAllDoctors = async (req, res) => {
  try {
    const { city, speciality, rating } = req.query;
    let query = {};

    if (city) query['hospital.city'] = city;
    if (speciality) query.specialities = speciality;
    if (rating) query.rating = { $gte: rating };

    const doctors = await Doctor.find(query)
      .populate('user', 'name email')
      .select('-availability');

    res.json({
      success: true,
      data: doctors
    });
  } catch (err) {
    console.error('Error in getAllDoctors:', err);
    res.status(500).json({
      success: false,
      message: 'Server Error'
    });
  }
};

// @desc    Get doctor availability
// @route   GET /api/doctors/:id/availability
// @access  Public
exports.getDoctorAvailability = async (req, res) => {
  try {
    const doctor = await Doctor.findById(req.params.id)
      .select('availability workingStatus');

    if (!doctor) {
      return res.status(404).json({
        success: false,
        message: 'Doctor not found'
      });
    }

    res.json({
      success: true,
      data: {
        availability: doctor.availability,
        workingStatus: doctor.workingStatus
      }
    });
  } catch (err) {
    console.error('Error in getDoctorAvailability:', err);
    res.status(500).json({
      success: false,
      message: 'Server Error'
    });
  }
};

// @desc    Update doctor availability
// @route   PUT /api/doctors/availability
// @access  Private (Doctor only)
exports.updateAvailability = async (req, res) => {
  try {
    const { availability, workingStatus } = req.body;

    const doctor = await Doctor.findOneAndUpdate(
      { user: req.user.id },
      { availability, workingStatus },
      { new: true }
    );

    res.json({
      success: true,
      data: doctor
    });
  } catch (err) {
    console.error('Error in updateAvailability:', err);
    res.status(500).json({
      success: false,
      message: 'Server Error'
    });
  }
}; 