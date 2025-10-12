import React, { useState, useEffect } from 'react';
import axios from 'axios';

const ClassList = ({ user }) => {
  const [classes, setClasses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchClasses();
  }, []);

  const fetchClasses = async () => {
    try {
      const token = localStorage.getItem('token');
      let url = '/api/classes';
      if (user.role === 'lecturer') {
        url = `/api/classes/lecturer/${user.id}`;
      }
      const response = await axios.get(url, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setClasses(response.data);
    } catch (error) {
      console.error('Error fetching classes:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem('token');
      const response = await axios.get(`/api/classes/search?query=${searchTerm}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setClasses(response.data);
    } catch (error) {
      console.error('Error searching classes:', error);
    }
  };



  return (
    <div>
      <h2>{user.role === 'lecturer' ? 'My Classes' : 'Class Management'}</h2>

      <div className="card">
        <div className="card-body">
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h5>All Classes</h5>
            <form onSubmit={handleSearch} className="d-flex">
              <input
                type="text"
                className="form-control me-2"
                placeholder="Search classes..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <button type="submit" className="btn btn-outline-primary">Search</button>
            </form>
          </div>

          {loading ? (
            <p>Loading classes...</p>
          ) : classes.length === 0 ? (
            <div className="alert alert-warning">No classes found. Please check your backend or data.</div>
          ) : (
            <div className="table-responsive">
              <table className="table table-striped">
                <thead>
                  <tr>
                    <th>Class Name</th>
                    <th>Course</th>
                    <th>Lecturer</th>
                    <th>Venue</th>
                    <th>Time</th>
                    <th>Created</th>
                  </tr>
                </thead>
                <tbody>
                  {classes.map(cls => (
                    <tr key={cls.id}>
                      <td>{cls.class_name}</td>
                      <td>{cls.course_name} ({cls.course_code})</td>
                      <td>{cls.lecturer_name}</td>
                      <td>{cls.venue}</td>
                      <td>{cls.scheduled_time}</td>
                      <td>{new Date(cls.created_at).toLocaleDateString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ClassList;
