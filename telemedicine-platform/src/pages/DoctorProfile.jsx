import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-toastify';
import { doctorAPI } from '../services/api';
import { useNavigate } from 'react-router-dom';

const DoctorProfile = () => {
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [profile, setProfile] = useState({
    workingStatus: 'Available',
    hospital: {
      name: '',
      address: '',
      city: '',
      latitude: '',
      longitude: ''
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
    bio: '',
    profileImage: null
  });

  const navigate = useNavigate();

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    try {
      const response = await doctorAPI.getProfile();
      if (response.data) {
        // Ensure all required fields have default values
        const profileData = {
          workingStatus: response.data.workingStatus || 'Available',
          hospital: {
            name: response.data.hospital?.name || '',
            address: response.data.hospital?.address || '',
            city: response.data.hospital?.city || '',
            latitude: response.data.hospital?.latitude || '',
            longitude: response.data.hospital?.longitude || ''
          },
          specialities: response.data.specialities?.length ? response.data.specialities : [''],
          availability: (response.data.availability && response.data.availability.length > 0)
            ? response.data.availability
            : [
                { day: 'Monday', startTime: '09:00', endTime: '17:00', isAvailable: true },
                { day: 'Tuesday', startTime: '09:00', endTime: '17:00', isAvailable: true },
                { day: 'Wednesday', startTime: '09:00', endTime: '17:00', isAvailable: true },
                { day: 'Thursday', startTime: '09:00', endTime: '17:00', isAvailable: true },
                { day: 'Friday', startTime: '09:00', endTime: '17:00', isAvailable: true },
                { day: 'Saturday', startTime: '09:00', endTime: '17:00', isAvailable: true },
                { day: 'Sunday', startTime: '09:00', endTime: '17:00', isAvailable: true }
              ],
          consultationFee: response.data.consultationFee || 0,
          experience: response.data.experience || 0,
          education: response.data.education?.length ? response.data.education : [{ degree: '', institution: '', year: new Date().getFullYear() }],
          bio: response.data.bio || '',
          profileImage: response.data.profileImage || null
        };
        setProfile(profileData);
      }
    } catch (error) {
      console.error('Error loading profile:', error);
      toast.error(error.response?.data?.message || 'Failed to load profile');
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    if (name.includes('.')) {
      const [parent, child] = name.split('.');
      setProfile(prev => ({
        ...prev,
        [parent]: {
          ...prev[parent],
          [child]: value
        }
      }));
    } else {
      setProfile(prev => ({
        ...prev,
        [name]: value
      }));
    }
  };

  const handleImageChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // Validate file type
    if (!file.type.startsWith('image/')) {
      toast.error('Please select a valid image file');
      return;
    }

    // Validate file size (2MB limit)
    if (file.size > 2 * 1024 * 1024) {
      toast.error('Image size should be less than 2MB');
      return;
    }

        const formData = new FormData();
        formData.append('profileImage', file);

    try {
        const response = await doctorAPI.uploadProfileImage(formData);
        if (response.data.success) {
          toast.success('Profile image updated successfully');
        // Use replace instead of push for navigation
        navigate('/doctor/profile', { replace: true });
        }
      } catch (error) {
        console.error('Error uploading image:', error);
      toast.error(error.response?.data?.message || 'Error uploading image');
    }
  };

  const handleSpecialityChange = (index, value) => {
    const newSpecialities = [...profile.specialities];
    newSpecialities[index] = value;
    setProfile(prev => ({
      ...prev,
      specialities: newSpecialities
    }));
  };

  const addSpeciality = () => {
    setProfile(prev => ({
      ...prev,
      specialities: [...prev.specialities, '']
    }));
  };

  const removeSpeciality = (index) => {
    const newSpecialities = profile.specialities.filter((_, i) => i !== index);
    setProfile(prev => ({
      ...prev,
      specialities: newSpecialities
    }));
  };

  const handleAvailabilityChange = (index, field, value) => {
    const newAvailability = [...profile.availability];
    newAvailability[index] = {
      ...newAvailability[index],
      [field]: value
    };
    setProfile(prev => ({
      ...prev,
      availability: newAvailability
    }));
  };

  const handleEducationChange = (index, field, value) => {
    const newEducation = [...profile.education];
    newEducation[index] = {
      ...newEducation[index],
      [field]: value
    };
    setProfile(prev => ({
      ...prev,
      education: newEducation
    }));
  };

  const addEducation = () => {
    setProfile(prev => ({
      ...prev,
      education: [...prev.education, { degree: '', institution: '', year: new Date().getFullYear() }]
    }));
  };

  const removeEducation = (index) => {
    const newEducation = profile.education.filter((_, i) => i !== index);
    setProfile(prev => ({
      ...prev,
      education: newEducation
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      // Format the data to match backend expectations
      const profileData = {
        workingStatus: profile.workingStatus,
        hospital: {
          name: profile.hospital.name,
          address: profile.hospital.address,
          city: profile.hospital.city,
          latitude: profile.hospital.latitude,
          longitude: profile.hospital.longitude
        },
        specialities: profile.specialities.filter(s => s.trim() !== ''),
        availability: profile.availability,
        consultationFee: Number(profile.consultationFee),
        experience: Number(profile.experience),
        education: profile.education.map(edu => ({
          degree: edu.degree,
          institution: edu.institution,
          year: Number(edu.year)
        })),
        bio: profile.bio
      };

      const response = await doctorAPI.updateProfile(profileData);
      if (response.data) {
        toast.success('Profile updated successfully');
        // Update the local state with the response data
        setProfile(response.data);
      }
    } catch (error) {
      console.error('Error saving profile:', error);
      toast.error(error.response?.data?.message || 'Failed to save profile');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ minHeight: '200px' }}>
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="container py-4">
      <h1 className="mb-4">Doctor Profile</h1>
      <form onSubmit={handleSubmit}>
        <div className="row">
          <div className="col-md-6">
            <div className="card mb-4">
              <div className="card-body">
                <h5 className="card-title">Profile Image</h5>
                <div className="mb-3">
                  <div className="d-flex align-items-center mb-3">
                    {profile.profileImage ? (
                      <img
                        src={profile.profileImage}
                        alt="Profile"
                        className="rounded-circle me-3"
                        style={{ width: '100px', height: '100px', objectFit: 'cover' }}
                      />
                    ) : (
                      <div
                        className="rounded-circle me-3 bg-secondary d-flex align-items-center justify-content-center"
                        style={{ width: '100px', height: '100px' }}
                      >
                        <i className="fas fa-user fa-3x text-white"></i>
                      </div>
                    )}
                    <div>
                      <label htmlFor="profileImage" className="form-label">Profile Image</label>
                      <input
                        id="profileImage"
                        name="profileImage"
                        type="file"
                        className="form-control"
                        accept="image/*"
                        onChange={handleImageChange}
                      />
                      <small className="text-muted">Upload a profile image (max 2MB)</small>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="card mb-4">
              <div className="card-body">
                <h5 className="card-title">Basic Information</h5>
                <div className="mb-3">
                  <label htmlFor="workingStatus" className="form-label">Working Status</label>
                  <select
                    id="workingStatus"
                    className="form-select"
                    name="workingStatus"
                    value={profile.workingStatus}
                    onChange={handleInputChange}
                  >
                    <option value="Available">Available</option>
                    <option value="Busy">Busy</option>
                    <option value="On Leave">On Leave</option>
                  </select>
                </div>

                <div className="mb-3">
                  <label htmlFor="hospitalName" className="form-label">Hospital Name</label>
                  <input
                    id="hospitalName"
                    name="hospital.name"
                    type="text"
                    className="form-control"
                    value={profile.hospital.name}
                    onChange={handleInputChange}
                  />
                </div>

                <div className="mb-3">
                  <label htmlFor="hospitalAddress" className="form-label">Hospital Address</label>
                  <input
                    id="hospitalAddress"
                    name="hospital.address"
                    type="text"
                    className="form-control"
                    value={profile.hospital.address}
                    onChange={handleInputChange}
                  />
                </div>

                <div className="mb-3">
                  <label htmlFor="hospitalCity" className="form-label">City</label>
                  <input
                    id="hospitalCity"
                    name="hospital.city"
                    type="text"
                    className="form-control"
                    value={profile.hospital.city}
                    onChange={handleInputChange}
                  />
                </div>

                <div className="mb-3">
                  <label htmlFor="hospitalLatitude" className="form-label">Latitude</label>
                  <input
                    type="number"
                    step="any"
                    className="form-control"
                    id="hospitalLatitude"
                    name="hospital.latitude"
                    value={profile.hospital.latitude}
                    onChange={handleInputChange}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label htmlFor="hospitalLongitude" className="form-label">Longitude</label>
                  <input
                    type="number"
                    step="any"
                    className="form-control"
                    id="hospitalLongitude"
                    name="hospital.longitude"
                    value={profile.hospital.longitude}
                    onChange={handleInputChange}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label htmlFor="consultationFee" className="form-label">Consultation Fee</label>
                  <input
                    id="consultationFee"
                    name="consultationFee"
                    type="number"
                    className="form-control"
                    value={profile.consultationFee}
                    onChange={handleInputChange}
                  />
                </div>

                <div className="mb-3">
                  <label htmlFor="experience" className="form-label">Years of Experience</label>
                  <input
                    id="experience"
                    name="experience"
                    type="number"
                    className="form-control"
                    value={profile.experience}
                    onChange={handleInputChange}
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="col-md-6">
            <div className="card mb-4">
              <div className="card-body">
                <h5 className="card-title">Specialities</h5>
                {profile.specialities.map((speciality, index) => (
                  <div key={index} className="mb-3">
                    <div className="input-group">
                      <input
                        type="text"
                        className="form-control"
                        id={`speciality-${index}`}
                        name={`speciality-${index}`}
                        value={speciality}
                        onChange={(e) => handleSpecialityChange(index, e.target.value)}
                        required
                      />
                      <button
                        type="button"
                        className="btn btn-outline-danger"
                        onClick={() => removeSpeciality(index)}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ))}
                <button
                  type="button"
                  className="btn btn-outline-primary"
                  onClick={addSpeciality}
                >
                  Add Speciality
                </button>
              </div>
            </div>

            <div className="card mb-4">
              <div className="card-body">
                <h5 className="card-title">Education</h5>
                {profile.education.map((edu, index) => (
                  <div key={index} className="mb-3">
                    <div className="row">
                      <div className="col-md-4">
                        <input
                          type="text"
                          className="form-control"
                          id={`degree-${index}`}
                          name={`degree-${index}`}
                          placeholder="Degree"
                          value={edu.degree}
                          onChange={(e) => handleEducationChange(index, 'degree', e.target.value)}
                          required
                        />
                      </div>
                      <div className="col-md-4">
                        <input
                          type="text"
                          className="form-control"
                          id={`institution-${index}`}
                          name={`institution-${index}`}
                          placeholder="Institution"
                          value={edu.institution}
                          onChange={(e) => handleEducationChange(index, 'institution', e.target.value)}
                          required
                        />
                      </div>
                      <div className="col-md-3">
                        <input
                          type="number"
                          className="form-control"
                          id={`year-${index}`}
                          name={`year-${index}`}
                          placeholder="Year"
                          value={edu.year}
                          onChange={(e) => handleEducationChange(index, 'year', e.target.value)}
                          required
                        />
                      </div>
                      <div className="col-md-1">
                        <button
                          type="button"
                          className="btn btn-outline-danger"
                          onClick={() => removeEducation(index)}
                        >
                          ×
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
                <button
                  type="button"
                  className="btn btn-outline-primary"
                  onClick={addEducation}
                >
                  Add Education
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="card mb-4">
          <div className="card-body">
            <h5 className="card-title">Weekly Availability</h5>
            <div className="row">
              {profile.availability.map((slot, index) => (
                <div key={index} className="col-md-6 mb-3">
                  <div className="card">
                    <div className="card-body">
                      <h6 className="card-title">{slot.day}</h6>
                      <div className="form-check mb-2">
                        <input
                          id={`available-${index}`}
                          name={`available-${index}`}
                          type="checkbox"
                          className="form-check-input"
                          checked={slot.isAvailable}
                          onChange={(e) => handleAvailabilityChange(index, 'isAvailable', e.target.checked)}
                        />
                        <label htmlFor={`available-${index}`} className="form-check-label">Available</label>
                      </div>
                      <div className="row">
                        <div className="col">
                          <label htmlFor={`startTime-${index}`} className="form-label">Start Time</label>
                          <input
                            id={`startTime-${index}`}
                            name={`startTime-${index}`}
                            type="time"
                            className="form-control"
                            value={slot.startTime}
                            onChange={(e) => handleAvailabilityChange(index, 'startTime', e.target.value)}
                            disabled={!slot.isAvailable}
                          />
                        </div>
                        <div className="col">
                          <label htmlFor={`endTime-${index}`} className="form-label">End Time</label>
                          <input
                            id={`endTime-${index}`}
                            name={`endTime-${index}`}
                            type="time"
                            className="form-control"
                            value={slot.endTime}
                            onChange={(e) => handleAvailabilityChange(index, 'endTime', e.target.value)}
                            disabled={!slot.isAvailable}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="card mb-4">
          <div className="card-body">
            <h5 className="card-title">Bio</h5>
            <textarea
              id="bio"
              name="bio"
              className="form-control"
              rows="4"
              value={profile.bio}
              onChange={handleInputChange}
            ></textarea>
          </div>
        </div>

        <div className="d-grid">
          <button
            type="submit"
            className="btn btn-primary btn-lg"
            disabled={saving}
          >
            {saving ? 'Saving...' : 'Save Profile'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default DoctorProfile; 