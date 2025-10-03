import React, { useState, useEffect } from 'react';
import axios from 'axios';

const PRLFeedbackForm = ({ user }) => {
  const [reports, setReports] = useState([]);
  const [selectedReport, setSelectedReport] = useState('');
  const [formData, setFormData] = useState({
    feedback_text: ''
  });
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    fetchReports();
  }, []);

  const fetchReports = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.get(`/api/reports/faculty/${user.faculty}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setReports(response.data);
    } catch (err) {
      console.error('Error fetching reports:', err);
    }
  };

  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleReportChange = (e) => {
    setSelectedReport(e.target.value);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    setError('');

    try {
      const payload = {
        report_id: selectedReport,
        prl_id: user.id,
        feedback_text: formData.feedback_text
      };

      const token = localStorage.getItem('token');
      await axios.post('/api/feedback', payload, {
        headers: { Authorization: `Bearer ${token}` }
      });

      setMessage('Feedback submitted successfully');
      setFormData({
        feedback_text: ''
      });
      setSelectedReport('');
    } catch (err) {
      setError('Failed to submit feedback');
      console.error(err);
    }
  };

  return (
    <div className="container mt-4">
      <h2>Add Feedback to Report</h2>
      {message && <div className="alert alert-success">{message}</div>}
      {error && <div className="alert alert-danger">{error}</div>}

      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label>Report</label>
          <select
            className="form-control"
            value={selectedReport}
            onChange={handleReportChange}
            required
          >
            <option value="">Select a report</option>
            {reports.map(report => (
              <option key={report.id} value={report.id}>
                {report.course_name} - {report.class_name} - Week {report.week_of_reporting} - {report.lecturer_name}
              </option>
            ))}
          </select>
        </div>

        <div className="mb-3">
          <label>Feedback</label>
          <textarea
            className="form-control"
            name="feedback_text"
            value={formData.feedback_text}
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

export default PRLFeedbackForm;
