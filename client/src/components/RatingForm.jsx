import React, { useState, useEffect } from 'react';
import axios from 'axios';

const RatingForm = ({ user }) => {
  const [classes, setClasses] = useState([]);
  const [selectedClass, setSelectedClass] = useState('');
  const [formData, setFormData] = useState({
    rating: '',
    comments: ''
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
        student_id: user.id,
        class_id: selectedClass,
        rating: formData.rating,
        comments: formData.comments
      };

      const token = localStorage.getItem('token');
      await axios.post('/api/ratings', payload, {
        headers: { Authorization: `Bearer ${token}` }
      });

      setMessage('Rating submitted successfully');
      setFormData({
        rating: '',
        comments: ''
      });
      setSelectedClass('');
    } catch (err) {
      setError('Failed to submit rating');
      console.error(err);
    }
  };

  return (
    <div className="container mt-4">
      <h2>Rate a Class</h2>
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
          <label>Rating (1-5)</label>
          <input
            type="number"
            className="form-control"
            name="rating"
            value={formData.rating}
            onChange={handleChange}
            required
            min="1"
            max="5"
          />
        </div>

        <div className="mb-3">
          <label>Comments</label>
          <textarea
            className="form-control"
            name="comments"
            value={formData.comments}
            onChange={handleChange}
            required
          />
        </div>

        <button type="submit" className="btn btn-primary w-100">
          Submit Rating
        </button>
      </form>
    </div>
  );
};

export default RatingForm;
