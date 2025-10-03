import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const Dashboard = ({ user, setUser }) => {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchReports();
  }, [user]);

  const fetchReports = async () => {
    try {
      let response;
      if (user.role === 'lecturer') {
        response = await axios.get(`/api/reports/lecturer/${user.id}`, {
          headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
        });
      } else if (user.role === 'prl' || user.role === 'pl') {
        response = await axios.get(`/api/reports/faculty/${user.faculty}`, {
          headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
        });
      }
      setReports(response.data);
    } catch (error) {
      console.error('Error fetching reports:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    setUser(null);
    navigate('/login');
  };

  const renderRoleSpecificContent = () => {
    switch (user.role) {
      case 'student':
        return (
          <div>
            <h3>Student Dashboard</h3>
            <p>Welcome, {user.full_name}!</p>
            <div className="row mb-4">
              <div className="col-md-4">
                <button className="btn btn-primary w-100" onClick={() => navigate('/rate')}>
                  Rate Classes
                </button>
              </div>
              <div className="col-md-4">
                <button className="btn btn-secondary w-100">
                  View Ratings
                </button>
              </div>
              <div className="col-md-4">
                <button className="btn btn-info w-100">
                  Monitoring
                </button>
              </div>
            </div>
          </div>
        );

      case 'lecturer':
        return (
          <div>
            <h3>Lecturer Dashboard</h3>
            <p>Welcome, {user.full_name}!</p>
            <div className="row mb-4">
              <div className="col-md-4">
                <button className="btn btn-primary w-100" onClick={() => navigate('/report')}>
                  Create New Report
                </button>
              </div>
              <div className="col-md-4">
                <button className="btn btn-secondary w-100" onClick={() => navigate('/reports')}>
                  View My Reports
                </button>
              </div>
              <div className="col-md-4">
                <button className="btn btn-info w-100">
                  View Ratings
                </button>
              </div>
            </div>
            <h4>My Recent Reports</h4>
            {loading ? (
              <p>Loading...</p>
            ) : (
              <div className="list-group">
                {reports.slice(0, 5).map(report => (
                  <div key={report.id} className="list-group-item">
                    <h5>{report.course_name} - {report.class_name}</h5>
                    <p>Week {report.week_of_reporting} - {report.date_of_lecture}</p>
                    <small>Topic: {report.topic_taught}</small>
                  </div>
                ))}
              </div>
            )}
          </div>
        );

      case 'prl':
        return (
          <div>
            <h3>Principal Lecturer Dashboard</h3>
            <p>Welcome, {user.full_name}!</p>
            <div className="row mb-4">
              <div className="col-md-3">
                <button className="btn btn-primary w-100" onClick={() => navigate('/courses')}>
                  View Courses
                </button>
              </div>
              <div className="col-md-3">
                <button className="btn btn-secondary w-100" onClick={() => navigate('/reports')}>
                  View Reports
                </button>
              </div>
              <div className="col-md-3">
                <button className="btn btn-info w-100" onClick={() => navigate('/feedback')}>
                  Add Feedback
                </button>
              </div>
              <div className="col-md-3">
                <button className="btn btn-success w-100">
                  View Ratings
                </button>
              </div>
            </div>
            <h4>Recent Reports in {user.faculty}</h4>
            {loading ? (
              <p>Loading...</p>
            ) : (
              <div className="list-group">
                {reports.slice(0, 5).map(report => (
                  <div key={report.id} className="list-group-item">
                    <h5>{report.course_name} - {report.lecturer_name}</h5>
                    <p>Week {report.week_of_reporting} - {report.date_of_lecture}</p>
                    <small>Topic: {report.topic_taught}</small>
                  </div>
                ))}
              </div>
            )}
          </div>
        );

      case 'pl':
        return (
          <div>
            <h3>Program Leader Dashboard</h3>
            <p>Welcome, {user.full_name}!</p>
            <div className="row mb-4">
              <div className="col-md-3">
                <button className="btn btn-primary w-100">
                  Manage Courses
                </button>
              </div>
              <div className="col-md-3">
                <button className="btn btn-secondary w-100" onClick={() => navigate('/reports')}>
                  View Reports
                </button>
              </div>
              <div className="col-md-3">
                <button className="btn btn-info w-100">
                  Monitoring
                </button>
              </div>
              <div className="col-md-3">
                <button className="btn btn-success w-100">
                  View Ratings
                </button>
              </div>
            </div>
            <h4>All Reports</h4>
            {loading ? (
              <p>Loading...</p>
            ) : (
              <div className="list-group">
                {reports.slice(0, 5).map(report => (
                  <div key={report.id} className="list-group-item">
                    <h5>{report.course_name} - {report.lecturer_name}</h5>
                    <p>Week {report.week_of_reporting} - {report.date_of_lecture}</p>
                    <small>Topic: {report.topic_taught}</small>
                  </div>
                ))}
              </div>
            )}
          </div>
        );

      default:
        return <p>Unknown role</p>;
    }
  };

  return (
    <div>
      <div className="row">
        <div className="col-12">
          <div className="card">
            <div className="card-body">
              <h2 className="card-title">Welcome to LUCT Reporting System</h2>
              <p className="card-text">Hello, {user.full_name}! You are logged in as {user.role.toUpperCase()}.</p>
            </div>
          </div>
        </div>
      </div>
      <div className="row mt-4">
        <div className="col-12">
          {renderRoleSpecificContent()}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
