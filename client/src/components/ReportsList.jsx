import React, { useState, useEffect } from 'react';
import axios from 'axios';

const ReportsList = ({ user }) => {
  const [reports, setReports] = useState([]);
  const [filteredReports, setFilteredReports] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchReports();
  }, [user]);

  useEffect(() => {
    filterReports();
  }, [reports, searchQuery]);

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
    } catch (err) {
      setError('Failed to fetch reports');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const filterReports = () => {
    if (!searchQuery) {
      setFilteredReports(reports);
    } else {
      const filtered = reports.filter(report =>
        report.topic_taught.toLowerCase().includes(searchQuery.toLowerCase()) ||
        report.course_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        report.course_code.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (report.lecturer_name && report.lecturer_name.toLowerCase().includes(searchQuery.toLowerCase()))
      );
      setFilteredReports(filtered);
    }
  };

  const handleExportExcel = async () => {
    try {
      const response = await axios.get('/api/reports/export/excel', {
        params: { faculty: user.faculty },
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
        responseType: 'blob'
      });

      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', 'reports.xlsx');
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (err) {
      setError('Failed to export reports');
      console.error(err);
    }
  };

  if (loading) return <div className="container mt-4"><p>Loading reports...</p></div>;
  if (error) return <div className="container mt-4"><div className="alert alert-danger">{error}</div></div>;

  return (
    <div className="container mt-4">
      <h2>Reports</h2>

      <div className="d-flex justify-content-between align-items-center mb-3">
        <div className="input-group" style={{ maxWidth: '400px' }}>
          <input
            type="text"
            className="form-control"
            placeholder="Search reports..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <button className="btn btn-outline-secondary" type="button">
            <i className="bi bi-search"></i>
          </button>
        </div>

        {(user.role === 'prl' || user.role === 'pl') && (
          <button className="btn btn-success" onClick={handleExportExcel}>
            Export to Excel
          </button>
        )}
      </div>

      {filteredReports.length === 0 ? (
        <p>No reports found.</p>
      ) : (
        <div className="row">
          {filteredReports.map(report => (
            <div key={report.id} className="col-md-6 mb-4">
              <div className="card">
                <div className="card-body">
                  <h5 className="card-title">{report.course_name} ({report.course_code})</h5>
                  <h6 className="card-subtitle mb-2 text-muted">{report.class_name}</h6>

                  <div className="row">
                    <div className="col-sm-6">
                      <p><strong>Week:</strong> {report.week_of_reporting}</p>
                      <p><strong>Date:</strong> {report.date_of_lecture}</p>
                      <p><strong>Venue:</strong> {report.venue || 'N/A'}</p>
                    </div>
                    <div className="col-sm-6">
                      <p><strong>Students Present:</strong> {report.actual_students_present}</p>
                      <p><strong>Total Registered:</strong> {report.total_registered_students}</p>
                      <p><strong>Lecturer:</strong> {report.lecturer_name || user.full_name}</p>
                    </div>
                  </div>

                  <p><strong>Topic:</strong> {report.topic_taught}</p>
                  <p><strong>Learning Outcomes:</strong> {report.learning_outcomes}</p>
                  <p><strong>Recommendations:</strong> {report.lecturer_recommendations}</p>

                  {user.role === 'lecturer' && (
                    <button className="btn btn-primary btn-sm me-2">Edit</button>
                  )}

                  {(user.role === 'prl' || user.role === 'pl') && (
                    <button className="btn btn-secondary btn-sm">Add Feedback</button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ReportsList;
