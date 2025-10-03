import React, { useState, useEffect } from 'react';
import axios from 'axios';

const FeedbackForm = ({ user }) => {
  const [classes, setClasses] = useState([]);
  const [selectedClass, setSelectedClass] = useState('');
  const [formData, setFormData] = useState({
    feedback_type: 'general',
    content: ''
  });
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    fetchClasses();
  }, []);

  const fetchClasses = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.get('/api/classes', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setClasses(response.data);
    } catch (err) {
      console.error('Error fetching classes:', err);
    }
  };

  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleClassChange = (e) => {
    setSelectedClass(e.target.value);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    setError('');

    try {
      const payload = {
        user_id: user.id,
        class_id: selectedClass,
        feedback_type: formData.feedback_type,
        content: formData.content
      };

      const token = localStorage.getItem('token');
      await axios.post('/api/feedback', payload, {
        headers: { Authorization: `Bearer ${token}` }
      });

      setMessage('Feedback submitted successfully');
      setFormData({
        feedback_type: 'general',
        content: ''
      });
      setSelectedClass('');
    } catch (err) {
      setError('Failed to submit feedback');
      console.error(err);
    }
  };

  return (
    <div className="container mt-4">
      <h2>Submit Feedback</h2>
      {message && <div className="alert alert-success">{message}</div>}
      {error && <div className="alert alert-danger">{error}</div>}

      <form onSubmit={handleSubmit}>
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

        <div className="mb-3">
          <label>Feedback Type</label>
          <select
            className="form-control"
            name="feedback_type"
            value={formData.feedback_type}
            onChange={handleChange}
            required
          >
            <option value="general">General</option>
            <option value="teaching">Teaching</option>
            <option value="course">Course</option>
            <option value="facilities">Facilities</option>
          </select>
        </div>

        <div className="mb-3">
          <label>Content</label>
          <textarea
            className="form-control"
            name="content"
            value={formData.content}
            onChange={handleChange}
            required
          />
        </div>

        <button type="submit" className="btn btn-primary w-100">
          Submit Feedback
        </button>
      </form>
    </div>
  );
};

export default FeedbackForm;
