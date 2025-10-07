import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Monitoring = ({ user }) => {
  const [reports, setReports] = useState([]);
  const [ratings, setRatings] = useState([]);
  const [feedback, setFeedback] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('reports');

  useEffect(() => {
    fetchData();
  }, [user]);

  const fetchData = async () => {
    try {
      const token = localStorage.getItem('token');
      let reportsRes, ratingsRes, feedbackRes;

      if (user.role === 'lecturer') {
        reportsRes = await axios.get(`/api/reports/lecturer/${user.id}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        ratingsRes = await axios.get(`/api/ratings/lecturer/${user.id}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
      } else if (user.role === 'prl' || user.role === 'pl') {
        reportsRes = await axios.get(`/api/reports/faculty/${user.faculty}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        ratingsRes = await axios.get(`/api/ratings/faculty/${user.faculty}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        feedbackRes = await axios.get(`/api/feedback/faculty/${user.faculty}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
      } else if (user.role === 'student') {
        ratingsRes = await axios.get(`/api/ratings/student/${user.id}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
      }

      if (reportsRes) setReports(reportsRes.data);
      if (ratingsRes) setRatings(ratingsRes.data);
      if (feedbackRes) setFeedback(feedbackRes.data);
    } catch (error) {
      console.error('Error fetching monitoring data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleExportReports = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.get(`/api/reports/export/excel?faculty=${user.faculty}`, {
        headers: { Authorization: `Bearer ${token}` },
        responseType: 'blob'
      });
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', 'reports.xlsx');
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (error) {
      console.error('Error exporting reports:', error);
    }
  };

  const handleExportRatings = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.get(`/api/ratings/export/excel?faculty=${user.faculty}`, {
        headers: { Authorization: `Bearer ${token}` },
        responseType: 'blob'
      });
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', 'ratings.xlsx');
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (error) {
      console.error('Error exporting ratings:', error);
    }
  };

  const handleExportFeedback = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.get(`/api/feedback/export/excel?faculty=${user.faculty}`, {
        headers: { Authorization: `Bearer ${token}` },
        responseType: 'blob'
      });
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', 'feedback.xlsx');
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (error) {
      console.error('Error exporting feedback:', error);
    }
  };

  const renderReportsTab = () => (
    <div>
      <h4>Reports Overview</h4>
      <div className="mb-3">
        <button className="btn btn-success" onClick={handleExportReports}>
          Download Excel
        </button>
      </div>
      {loading ? (
        <p>Loading...</p>
      ) : (
        <div className="table-responsive">
          <table className="table table-striped">
            <thead>
              <tr>
                <th>Class</th>
                <th>Course</th>
                <th>Lecturer</th>
                <th>Week</th>
                <th>Date</th>
                <th>Students Present</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {reports.map(report => (
                <tr key={report.id}>
                  <td>{report.class_name}</td>
                  <td>{report.course_name}</td>
                  <td>{report.lecturer_name}</td>
                  <td>{report.week_of_reporting}</td>
                  <td>{new Date(report.date_of_lecture).toLocaleDateString()}</td>
                  <td>{report.actual_students_present}/{report.total_registered_students}</td>
                  <td>
                    <span className="badge bg-success">Submitted</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );

  const renderRatingsTab = () => (
    <div>
      <h4>Ratings Overview</h4>
      <div className="mb-3">
        <button className="btn btn-success" onClick={handleExportRatings}>
          Download Excel
        </button>
      </div>
      {loading ? (
        <p>Loading...</p>
      ) : (
        <div className="table-responsive">
          <table className="table table-striped">
            <thead>
              <tr>
                <th>Student</th>
                <th>Class</th>
                <th>Course</th>
                <th>Rating</th>
                <th>Comments</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {ratings.map(rating => (
                <tr key={rating.id}>
                  <td>{rating.student_name}</td>
                  <td>{rating.class_name}</td>
                  <td>{rating.course_name}</td>
                  <td>
                    <span className={`badge ${rating.rating >= 4 ? 'bg-success' : rating.rating >= 3 ? 'bg-warning' : 'bg-danger'}`}>
                      {rating.rating}/5
                    </span>
                  </td>
                  <td>{rating.comments || 'No comments'}</td>
                  <td>{new Date(rating.created_at).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );

  const renderFeedbackTab = () => (
    <div>
      <h4>Feedback Overview</h4>
      <div className="mb-3">
        <button className="btn btn-success" onClick={handleExportFeedback}>
          Download Excel
        </button>
      </div>
      {loading ? (
        <p>Loading...</p>
      ) : (
        <div className="table-responsive">
          <table className="table table-striped">
            <thead>
              <tr>
                <th>Report</th>
                <th>PRL</th>
                <th>Feedback</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {feedback.map(fb => (
                <tr key={fb.id}>
                  <td>{fb.topic_taught}</td>
                  <td>{fb.prl_name}</td>
                  <td>{fb.feedback_text}</td>
                  <td>{new Date(fb.created_at).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );

  const renderStatistics = () => {
    const totalReports = reports.length;
    const averageRating = ratings.length > 0
      ? (ratings.reduce((sum, r) => sum + r.rating, 0) / ratings.length).toFixed(1)
      : 0;
    const totalFeedback = feedback.length;

    return (
      <div className="row mb-4">
        <div className="col-md-4">
          <div className="card text-center">
            <div className="card-body">
              <h5 className="card-title">Total Reports</h5>
              <h2 className="text-primary">{totalReports}</h2>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card text-center">
            <div className="card-body">
              <h5 className="card-title">Average Rating</h5>
              <h2 className="text-warning">{averageRating}/5</h2>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card text-center">
            <div className="card-body">
              <h5 className="card-title">Total Feedback</h5>
              <h2 className="text-info">{totalFeedback}</h2>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div>
      <h2>Monitoring Dashboard</h2>
      {renderStatistics()}

      <ul className="nav nav-tabs mb-4">
        <li className="nav-item">
          <button
            className={`nav-link ${activeTab === 'reports' ? 'active' : ''}`}
            onClick={() => setActiveTab('reports')}
          >
            Reports
          </button>
        </li>
        <li className="nav-item">
          <button
            className={`nav-link ${activeTab === 'ratings' ? 'active' : ''}`}
            onClick={() => setActiveTab('ratings')}
          >
            Ratings
          </button>
        </li>
        {(user.role === 'prl' || user.role === 'pl') && (
          <li className="nav-item">
            <button
              className={`nav-link ${activeTab === 'feedback' ? 'active' : ''}`}
              onClick={() => setActiveTab('feedback')}
            >
              Feedback
            </button>
          </li>
        )}
      </ul>

      <div className="tab-content">
        {activeTab === 'reports' && renderReportsTab()}
        {activeTab === 'ratings' && renderRatingsTab()}
        {activeTab === 'feedback' && renderFeedbackTab()}
      </div>
    </div>
  );
};

export default Monitoring;
