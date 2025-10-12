import React, { useState, useEffect } from 'react';
import axios from 'axios';

const CourseList = ({ user }) => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);
  const [newCourse, setNewCourse] = useState({
    course_name: '',
    course_code: '',
    faculty: user.faculty || ''
  });

  useEffect(() => {
    fetchCourses();
  }, []);

  const fetchCourses = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.get('/api/courses', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setCourses(response.data);
    } catch (error) {
      console.error('Error fetching courses:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem('token');
      const response = await axios.get(`/api/courses/search?query=${searchTerm}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setCourses(response.data);
    } catch (error) {
      console.error('Error searching courses:', error);
    }
  };

  const handleExportExcel = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.get('/api/courses/export/excel', {
        headers: { Authorization: `Bearer ${token}` },
        responseType: 'blob'
      });

      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', 'courses.xlsx');
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (error) {
      console.error('Error exporting courses:', error);
    }
  };

  const handleAddCourse = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem('token');
      await axios.post('/api/courses', newCourse, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setNewCourse({ course_name: '', course_code: '', faculty: user.faculty || '' });
      setShowAddForm(false);
      fetchCourses();
    } catch (error) {
      console.error('Error adding course:', error);
    }
  };

  const filteredCourses = courses.filter(course =>
    course.course_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    course.course_code.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>Course Management</h2>
        {user.role === 'pl' && (
          <button
            className="btn btn-primary"
            onClick={() => setShowAddForm(!showAddForm)}
          >
            {showAddForm ? 'Cancel' : 'Add New Course'}
          </button>
        )}
      </div>

      {showAddForm && user.role === 'pl' && (
        <div className="card mb-4">
          <div className="card-body">
            <h5>Add New Course</h5>
            <form onSubmit={handleAddCourse}>
              <div className="row">
                <div className="col-md-4">
                  <div className="mb-3">
                    <label>Course Name</label>
                    <input
                      type="text"
                      className="form-control"
                      value={newCourse.course_name}
                      onChange={(e) => setNewCourse({...newCourse, course_name: e.target.value})}
                      required
                    />
                  </div>
                </div>
                <div className="col-md-4">
                  <div className="mb-3">
                    <label>Course Code</label>
                    <input
                      type="text"
                      className="form-control"
                      value={newCourse.course_code}
                      onChange={(e) => setNewCourse({...newCourse, course_code: e.target.value})}
                      required
                    />
                  </div>
                </div>
                <div className="col-md-4">
                  <div className="mb-3">
                    <label>Faculty</label>
                    <input
                      type="text"
                      className="form-control"
                      value={newCourse.faculty}
                      onChange={(e) => setNewCourse({...newCourse, faculty: e.target.value})}
                      required
                    />
                  </div>
                </div>
              </div>
              <button type="submit" className="btn btn-success">Add Course</button>
            </form>
          </div>
        </div>
      )}

      <div className="card">
        <div className="card-body">
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h5>All Courses</h5>
            <div className="d-flex align-items-center">
              {(user.role === 'pl' || user.role === 'prl') && (
                <button className="btn btn-success me-2" onClick={handleExportExcel}>
                  Export to Excel
                </button>
              )}
              <form onSubmit={handleSearch} className="d-flex">
                <input
                  type="text"
                  className="form-control me-2"
                  placeholder="Search courses..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
                <button type="submit" className="btn btn-outline-primary">Search</button>
              </form>
            </div>
          </div>

          {loading ? (
            <p>Loading courses...</p>
          ) : filteredCourses.length === 0 ? (
            <div className="alert alert-warning">No courses found. Please check your backend or data.</div>
          ) : (
            <div className="table-responsive">
              <table className="table table-striped">
                <thead>
                  <tr>
                    <th>Course Code</th>
                    <th>Course Name</th>
                    <th>Faculty</th>
                    <th>Created</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredCourses.map(course => (
                    <tr key={course.id}>
                      <td>{course.course_code}</td>
                      <td>{course.course_name}</td>
                      <td>{course.faculty}</td>
                      <td>{new Date(course.created_at).toLocaleDateString()}</td>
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

export default CourseList;
