const mongoose = require('mongoose');

const doctorSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  workingStatus: {
    type: String,
    enum: ['Available', 'Busy', 'Offline'],
    default: 'Available'
  },
  hospital: {
    name: { type: String, required: true },
    address: { type: String, required: true },
    city: { type: String, required: true },
    latitude: { type: Number, required: true },
    longitude: { type: Number, required: true }
  },
  specialities: [{ type: String, required: true }],
  availability: [{
    day: { type: String, required: true },
    startTime: { type: String, required: true },
    endTime: { type: String, required: true },
    isAvailable: { type: Boolean, default: true }
  }],
  consultationFee: { type: Number, required: true, min: 0 },
  experience: { type: Number, required: true, min: 0 },
  education: [{
    degree: String,
    institution: String,
    year: Number
  }],
  bio: { type: String, maxlength: 1000 },
  profileImage: { type: String },
  rating: { type: Number, default: 0, min: 0, max: 5 },
  totalRatings: { type: Number, default: 0 },
  reviews: [{
    patient: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    rating: { type: Number, required: true, min: 1, max: 5 },
    comment: { type: String, required: true },
    createdAt: { type: Date, default: Date.now }
  }]
}, { timestamps: true });

doctorSchema.index({ 'hospital.city': 1, specialities: 1 });
doctorSchema.virtual('populatedReviews', {
  ref: 'User',
  localField: 'reviews.patient',
  foreignField: '_id'
});

module.exports = mongoose.model('Doctor', doctorSchema);



// const mongoose = require('mongoose');

// const doctorSchema = new mongoose.Schema({
//   user: {
//     type: mongoose.Schema.Types.ObjectId,
//     ref: 'User',
//     required: true
//   },
//   workingStatus: {
//     type: String,
//     enum: ['Available', 'Busy', 'Offline'],
//     default: 'Available'
//   },
//   hospital: {
//     name: {
//       type: String,
//       required: [true, 'Hospital name is required']
//     },
//     address: {
//       type: String,
//       required: [true, 'Hospital address is required']
//     },
//     city: {
//       type: String,
//       required: [true, 'Hospital city is required']
//     },
//     latitude: {
//       type: Number,
//       required: function() {
//         return this.isNew || this.isModified('hospital');
//       }
//     },
//     longitude: {
//       type: Number,
//       required: function() {
//         return this.isNew || this.isModified('hospital');
//       }
//     }
//   },
//   specialities: [{
//     type: String,
//     required: [true, 'At least one speciality is required']
//   }],
//   availability: [{
//     day: {
//       type: String,
//       enum: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
//       required: true
//     },
//     startTime: {
//       type: String,
//       required: true
//     },
//     endTime: {
//       type: String,
//       required: true
//     },
//     isAvailable: {
//       type: Boolean,
//       default: true
//     }
//   }],
//   consultationFee: {
//     type: Number,
//     required: [true, 'Consultation fee is required'],
//     min: [0, 'Consultation fee cannot be negative']
//   },
//   experience: {
//     type: Number,
//     required: [true, 'Experience is required'],
//     min: [0, 'Experience cannot be negative']
//   },
//   education: [{
//     degree: String,
//     institution: String,
//     year: Number
//   }],
//   bio: {
//     type: String,
//     maxlength: [1000, 'Bio cannot be more than 1000 characters']
//   },
//   profileImage: {
//     type: String
//   },
//   rating: {
//     type: Number,
//     default: 0,
//     min: 0,
//     max: 5
//   },
//   totalRatings: {
//     type: Number,
//     default: 0
//   },
//   reviews: [{
//     patient: {
//       type: mongoose.Schema.Types.ObjectId,
//       ref: 'User',
//       required: true
//     },
//     rating: {
//       type: Number,
//       required: true,
//       min: 1,
//       max: 5
//     },
//     comment: {
//       type: String,
//       required: true
//     },
//     createdAt: {
//       type: Date,
//       default: Date.now
//     }
//   }]
// }, {
//   timestamps: true,
//   toJSON: { virtuals: true },
//   toObject: { virtuals: true }
// });

// // Add index for searching doctors by city and speciality
// doctorSchema.index({ 'hospital.city': 1, specialities: 1 });

// // Add virtual populate for reviews
// doctorSchema.virtual('populatedReviews', {
//   ref: 'User',
//   localField: 'reviews.patient',
//   foreignField: '_id'
// });

// module.exports = mongoose.model('Doctor', doctorSchema); 