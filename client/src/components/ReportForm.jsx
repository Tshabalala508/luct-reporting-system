import React, { useState, useEffect } from 'react';
import axios from 'axios';

const ReportForm = ({ user }) => {
  const [classes, setClasses] = useState([]);
  const [selectedClass, setSelectedClass] = useState('');
  const [selectedClassData, setSelectedClassData] = useState(null);
  const [formData, setFormData] = useState({
    weekOfReporting: '',
    dateOfLecture: '',
    actualStudentsPresent: '',
    totalRegisteredStudents: '',
    topicTaught: '',
    learningOutcomes: '',
    lecturerRecommendations: ''
  });

  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    fetchClasses();
  }, []);

  const fetchClasses = async () => {
    try {
      const token = localStorage.getItem('token');
      console.log('Current user:', user);
      console.log('User ID:', user.id);
      console.log('Token:', token);
      const response = await axios.get(`/api/classes/lecturer/${user.id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      console.log('Classes response:', response.data);
      setClasses(response.data);
    } catch (err) {
      console.error('Error fetching classes:', err);
      console.error('Error response:', err.response);
    }
  };

  const handleChange = (e) => {
    console.log('Form change:', e.target.name, e.target.value);
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleClassChange = (e) => {
    const classId = e.target.value;
    setSelectedClass(classId);
    const classData = classes.find(cls => cls.id == classId);
    setSelectedClassData(classData);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    setError('');

    try {
      // Prepare data for backend
      const payload = {
        class_id: selectedClass,
        week_of_reporting: formData.weekOfReporting,
        date_of_lecture: formData.dateOfLecture,
        topic_taught: formData.topicTaught,
        learning_outcomes: formData.learningOutcomes,
        lecturer_recommendations: formData.lecturerRecommendations,
        actual_students_present: formData.actualStudentsPresent,
        total_registered_students: formData.totalRegisteredStudents
      };

      const token = localStorage.getItem('token');
      await axios.post('/api/reports', payload, {
        headers: { Authorization: `Bearer ${token}` }
      });

      setMessage('Report submitted successfully');
      setFormData(prev => ({
        ...prev,
        weekOfReporting: '',
        dateOfLecture: '',
        actualStudentsPresent: '',
        totalRegisteredStudents: '',
        topicTaught: '',
        learningOutcomes: '',
        lecturerRecommendations: ''
      }));
      setSelectedClass('');
      setSelectedClassData(null);
    } catch (err) {
      setError('Failed to submit report');
      console.error(err);
    }
  };

  return (
    <div>
      <h2>Lecturer Reporting Form</h2>
      <div className="alert alert-info">
        <strong>Instructions:</strong> Select a class from the dropdown to auto-populate course details.
        You can edit the fields with white backgrounds (Week, Date, Student counts, and text areas).
        Gray fields are automatically filled when you select a class.
      </div>
      {message && <div className="alert alert-success">{message}</div>}
      {error && <div className="alert alert-danger">{error}</div>}

      <form onSubmit={handleSubmit}>
        <div className="row">
          <div className="col-md-6">
            <div className="mb-3">
              <label>Class</label>
              <select
                className="form-control"
                value={selectedClass}
                onChange={handleClassChange}
                required
              >
                <option value="">Select a class</option>
                {classes.map(cls => (
                  <option key={cls.id} value={cls.id}>
                    {cls.class_name} - {cls.course_name} ({cls.course_code})
                  </option>
                ))}
              </select>
            </div>
          </div>
          <div className="col-md-6">
            <div className="mb-3">
              <label>Week of Reporting</label>
              <input
                type="number"
                className="form-control"
                name="weekOfReporting"
                value={formData.weekOfReporting}
                onChange={handleChange}
                required
                min="1"
                max="52"
                placeholder="Enter week number (1-52)"
              />
            </div>
          </div>
        </div>

        <div className="row">
          <div className="col-md-6">
            <div className="mb-3">
              <label>Faculty Name</label>
              <input
                type="text"
                className="form-control"
                value={selectedClassData?.faculty || ''}
                readOnly
                placeholder="Select a class to auto-populate"
                style={{ backgroundColor: '#f8f9fa', cursor: 'not-allowed' }}
              />
            </div>
          </div>
          <div className="col-md-6">
            <div className="mb-3">
              <label>Class Name</label>
              <input
                type="text"
                className="form-control"
                value={selectedClassData?.class_name || ''}
                readOnly
                placeholder="Select a class to auto-populate"
                style={{ backgroundColor: '#f8f9fa', cursor: 'not-allowed' }}
              />
            </div>
          </div>
        </div>

        <div className="row">
          <div className="col-md-6">
            <div className="mb-3">
              <label>Date of Lecture</label>
              <input
                type="date"
                className="form-control"
                name="dateOfLecture"
                value={formData.dateOfLecture}
                onChange={handleChange}
                required
              />
            </div>
          </div>
          <div className="col-md-6">
            <div className="mb-3">
              <label>Course Name</label>
              <input
                type="text"
                className="form-control"
                value={selectedClassData?.course_name || ''}
                readOnly
                placeholder="Select a class to auto-populate"
                style={{ backgroundColor: '#f8f9fa', cursor: 'not-allowed' }}
              />
            </div>
          </div>
        </div>

        <div className="row">
          <div className="col-md-6">
            <div className="mb-3">
              <label>Course Code</label>
              <input
                type="text"
                className="form-control"
                value={selectedClassData?.course_code || ''}
                readOnly
                placeholder="Select a class to auto-populate"
                style={{ backgroundColor: '#f8f9fa', cursor: 'not-allowed' }}
              />
            </div>
          </div>
          <div className="col-md-6">
            <div className="mb-3">
              <label>Lecturer's Name</label>
              <input
                type="text"
                className="form-control"
                value={user.full_name}
                readOnly
                style={{ backgroundColor: '#f8f9fa', cursor: 'not-allowed' }}
              />
            </div>
          </div>
        </div>

        <div className="row">
          <div className="col-md-6">
            <div className="mb-3">
              <label>Venue of the Class</label>
              <input
                type="text"
                className="form-control"
                value={selectedClassData?.venue || ''}
                readOnly
                placeholder="Select a class to auto-populate"
                style={{ backgroundColor: '#f8f9fa', cursor: 'not-allowed' }}
              />
            </div>
          </div>
          <div className="col-md-6">
            <div className="mb-3">
              <label>Scheduled Lecture Time</label>
              <input
                type="time"
                className="form-control"
                value={selectedClassData?.scheduled_time || ''}
                readOnly
                placeholder="Select a class to auto-populate"
                style={{ backgroundColor: '#f8f9fa', cursor: 'not-allowed' }}
              />
            </div>
          </div>
        </div>

        <div className="row">
          <div className="col-md-6">
            <div className="mb-3">
              <label>Actual Number of Students Present</label>
              <input
                type="number"
                className="form-control"
                name="actualStudentsPresent"
                value={formData.actualStudentsPresent}
                onChange={handleChange}
                required
                min="0"
                placeholder="Enter number of students present"
              />
            </div>
          </div>
          <div className="col-md-6">
            <div className="mb-3">
              <label>Total Number of Registered Students</label>
              <input
                type="number"
                className="form-control"
                name="totalRegisteredStudents"
                value={formData.totalRegisteredStudents}
                onChange={handleChange}
                required
                min="0"
                placeholder="Enter total registered students"
              />
            </div>
          </div>
        </div>

        <div className="mb-3">
          <label>Topic Taught</label>
          <textarea
            className="form-control"
            name="topicTaught"
            value={formData.topicTaught}
            onChange={handleChange}
            required
            rows="3"
            placeholder="Describe the topic that was taught in this lecture"
          />
        </div>

        <div className="mb-3">
          <label>Learning Outcomes of the Topic</label>
          <textarea
            className="form-control"
            name="learningOutcomes"
            value={formData.learningOutcomes}
            onChange={handleChange}
            required
            rows="3"
            placeholder="List the learning outcomes achieved"
          />
        </div>

        <div className="mb-3">
          <label>Lecturer's Recommendations</label>
          <textarea
            className="form-control"
            name="lecturerRecommendations"
            value={formData.lecturerRecommendations}
            onChange={handleChange}
            required
            rows="3"
            placeholder="Any recommendations or observations"
          />
        </div>

        <button type="submit" className="btn btn-primary w-100">
          Submit Report
        </button>
      </form>
    </div>
  );
};

export default ReportForm;
