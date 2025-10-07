import React, { useState, useEffect } from 'react';
import axios from 'axios';

const ClassList = ({ user }) => {
  const [classes, setClasses] = useState([]);
  const [courses, setCourses] = useState([]);
  const [lecturers, setLecturers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);
  const [newClass, setNewClass] = useState({
    class_name: '',
    course_id: '',
    lecturer_id: '',
    venue: '',
    scheduled_time: ''
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const token = localStorage.getItem('token');
      const classesUrl = user.role === 'lecturer' ? `/api/classes/lecturer/${user.id}` : '/api/classes';
      const [classesRes, coursesRes, lecturersRes] = await Promise.all([
        axios.get(classesUrl, { headers: { Authorization: `Bearer ${token}` } }),
        axios.get('/api/courses', { headers: { Authorization: `Bearer ${token}` } }),
        axios.get('/api/users/lecturers', { headers: { Authorization: `Bearer ${token}` } })
      ]);
      setClasses(classesRes.data);
      setCourses(coursesRes.data);
      setLecturers(lecturersRes.data);
    } catch (error) {
      console.error('Error fetching data:', error);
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

  const handleExportExcel = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.get('/api/classes/export/excel', {
        headers: { Authorization: `Bearer ${token}` },
        responseType: 'blob'
      });

      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', 'classes.xlsx');
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (error) {
      console.error('Error exporting classes:', error);
    }
  };

  const handleAddClass = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem('token');
      await axios.post('/api/classes', newClass, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setNewClass({ class_name: '', course_id: '', lecturer_id: '', venue: '', scheduled_time: '' });
      setShowAddForm(false);
      fetchData();
    } catch (error) {
      console.error('Error adding class:', error);
    }
  };

  const filteredClasses = classes.filter(cls =>
    cls.class_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    cls.course_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    cls.lecturer_name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>{user.role === 'lecturer' ? 'My Classes' : 'Class Management'}</h2>
        {(user.role === 'pl' || user.role === 'prl') && (
          <button
            className="btn btn-primary"
            onClick={() => setShowAddForm(!showAddForm)}
          >
            {showAddForm ? 'Cancel' : 'Add New Class'}
          </button>
        )}
      </div>

      {showAddForm && (user.role === 'pl' || user.role === 'prl') && (
        <div className="card mb-4">
          <div className="card-body">
            <h5>Add New Class</h5>
            <form onSubmit={handleAddClass}>
              <div className="row">
                <div className="col-md-6">
                  <div className="mb-3">
                    <label>Class Name</label>
                    <input
                      type="text"
                      className="form-control"
                      value={newClass.class_name}
                      onChange={(e) => setNewClass({...newClass, class_name: e.target.value})}
                      required
                    />
                  </div>
                </div>
                <div className="col-md-6">
                  <div className="mb-3">
                    <label>Course</label>
                    <select
                      className="form-control"
                      value={newClass.course_id}
                      onChange={(e) => setNewClass({...newClass, course_id: e.target.value})}
                      required
                    >
                      <option value="">Select Course</option>
                      {courses.map(course => (
                        <option key={course.id} value={course.id}>
                          {course.course_name} ({course.course_code})
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>
              <div className="row">
                <div className="col-md-6">
                  <div className="mb-3">
                    <label>Lecturer</label>
                    <select
                      className="form-control"
                      value={newClass.lecturer_id}
                      onChange={(e) => setNewClass({...newClass, lecturer_id: e.target.value})}
                      required
                    >
                      <option value="">Select Lecturer</option>
                      {lecturers.map(lecturer => (
                        <option key={lecturer.id} value={lecturer.id}>
                          {lecturer.full_name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
                <div className="col-md-6">
                  <div className="mb-3">
                    <label>Venue</label>
                    <input
                      type="text"
                      className="form-control"
                      value={newClass.venue}
                      onChange={(e) => setNewClass({...newClass, venue: e.target.value})}
                      required
                    />
                  </div>
                </div>
              </div>
              <div className="row">
                <div className="col-md-6">
                  <div className="mb-3">
                    <label>Scheduled Time</label>
                    <input
                      type="time"
                      className="form-control"
                      value={newClass.scheduled_time}
                      onChange={(e) => setNewClass({...newClass, scheduled_time: e.target.value})}
                      required
                    />
                  </div>
                </div>
              </div>
              <button type="submit" className="btn btn-success">Add Class</button>
            </form>
          </div>
        </div>
      )}

      <div className="card">
        <div className="card-body">
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h5>All Classes</h5>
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
                  placeholder="Search classes..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
                <button type="submit" className="btn btn-outline-primary">Search</button>
              </form>
            </div>
          </div>

          {loading ? (
            <p>Loading classes...</p>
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
                  {filteredClasses.map(cls => (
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
