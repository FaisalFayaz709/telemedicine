import { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { toast } from 'react-toastify';
import { doctorAPI } from '../../services/api';

const DoctorProfile = () => {
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [profile, setProfile] = useState({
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
  });

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    try {
      const response = await doctorAPI.getProfile();
      if (response.data) {
        setProfile(response.data);
      }
    } catch (error) {
      console.error('Error loading profile:', error);
      toast.error('Failed to load profile');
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
      const response = await doctorAPI.updateProfile(profile);
      if (response.data) {
        toast.success('Profile updated successfully');
      }
    } catch (error) {
      console.error('Error saving profile:', error);
      toast.error('Failed to save profile');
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
                    type="text"
                    className="form-control"
                    name="hospital.name"
                    value={profile.hospital.name}
                    onChange={handleInputChange}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label htmlFor="hospitalAddress" className="form-label">Hospital Address</label>
                  <input
                    id="hospitalAddress"
                    type="text"
                    className="form-control"
                    name="hospital.address"
                    value={profile.hospital.address}
                    onChange={handleInputChange}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label htmlFor="hospitalCity" className="form-label">Hospital City</label>
                  <input
                    id="hospitalCity"
                    type="text"
                    className="form-control"
                    name="hospital.city"
                    value={profile.hospital.city}
                    onChange={handleInputChange}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label htmlFor="consultationFee" className="form-label">Consultation Fee</label>
                  <input
                    id="consultationFee"
                    type="number"
                    className="form-control"
                    name="consultationFee"
                    value={profile.consultationFee}
                    onChange={handleInputChange}
                    min="0"
                    required
                  />
                </div>

                <div className="mb-3">
                  <label htmlFor="experience" className="form-label">Years of Experience</label>
                  <input
                    id="experience"
                    type="number"
                    className="form-control"
                    name="experience"
                    value={profile.experience}
                    onChange={handleInputChange}
                    min="0"
                    required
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
                          min="1900"
                          max={new Date().getFullYear()}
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
                          type="checkbox"
                          className="form-check-input"
                          id={`available-${index}`}
                          name={`available-${index}`}
                          checked={slot.isAvailable}
                          onChange={(e) => handleAvailabilityChange(index, 'isAvailable', e.target.checked)}
                        />
                        <label className="form-check-label">Available</label>
                      </div>
                      <div className="row">
                        <div className="col">
                          <label className="form-label">Start Time</label>
                          <input
                            type="time"
                            className="form-control"
                            id={`startTime-${index}`}
                            name={`startTime-${index}`}
                            value={slot.startTime}
                            onChange={(e) => handleAvailabilityChange(index, 'startTime', e.target.value)}
                            disabled={!slot.isAvailable}
                          />
                        </div>
                        <div className="col">
                          <label className="form-label">End Time</label>
                          <input
                            type="time"
                            className="form-control"
                            id={`endTime-${index}`}
                            name={`endTime-${index}`}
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
              className="form-control"
              id="bio"
              name="bio"
              value={profile.bio}
              onChange={handleInputChange}
              rows="4"
              maxLength="1000"
            />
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