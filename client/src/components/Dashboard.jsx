import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import ClassList from './ClassList';

const Dashboard = ({ user }) => {
  if (!user) {
    const navigate = useNavigate();

    const roles = [
      { key: 'student', label: 'Student' },
      { key: 'lecturer', label: 'Lecturer' },
      { key: 'prl', label: 'Principal Lecturer (PRL)' },
      { key: 'pl', label: 'Program Leader (PL)' }
    ];

    return (
      <div className="container mt-5">
        <h2>Select Your Role to Login</h2>
        <div className="d-flex flex-wrap gap-3 mt-3">
          {roles.map(role => (
            <button
              key={role.key}
              className="btn btn-primary"
              onClick={() => navigate('/login', { state: { preselectedRole: role.key } })}
            >
              {role.label}
            </button>
          ))}
        </div>
      </div>
    );
  }

  const roles = {
    student: {
      label: 'Student',
      description: 'Welcome to your student dashboard.',
      links: [
        { path: '/rate', label: 'Rate Classes' },
        { path: '/monitoring', label: 'Monitoring' }
      ]
    },
    lecturer: {
      label: 'Lecturer',
      description: 'Welcome to your lecturer dashboard.',
      links: [
        { path: '/report', label: 'Create Report' },
        { path: '/reports', label: 'My Reports' },
        { path: '/classes', label: 'My Classes' },
        { path: '/monitoring', label: 'Monitoring' }
      ]
    },
    prl: {
      label: 'Principal Lecturer (PRL)',
      description: 'Welcome to your PRL dashboard.',
      links: [
        { path: '/courses', label: 'Courses' },
        { path: '/reports', label: 'Reports' },
        { path: '/feedback', label: 'Add Feedback' },
        { path: '/classes', label: 'Classes' },
        { path: '/monitoring', label: 'Monitoring' }
      ]
    },
    pl: {
      label: 'Program Leader (PL)',
      description: 'Welcome to your PL dashboard.',
      links: [
        { path: '/courses', label: 'Manage Courses' },
        { path: '/reports', label: 'Reports' },
        { path: '/classes', label: 'Classes' },
        { path: '/lecturers', label: 'Lecturers' },
        { path: '/monitoring', label: 'Monitoring' }
      ]
    }
  };

  const roleInfo = roles[user.role];

  if (!roleInfo) {
    return (
      <div className="container mt-5">
        <h2>Unknown role: {user.role}</h2>
      </div>
    );
  }

  return (
    <div className="container mt-5">
      <h2>{roleInfo.label} Dashboard</h2>
      <p>Welcome, {user.full_name}!</p>
      <p>{roleInfo.description}</p>
      <div className="list-group">
        {roleInfo.links.map(link => (
          <Link key={link.path} to={link.path} className="list-group-item list-group-item-action">
            {link.label}
          </Link>
        ))}
      </div>
      {(user.role === 'lecturer' || user.role === 'prl' || user.role === 'pl') && (
        <div className="mt-4">
          <ClassList user={user} />
        </div>
      )}
    </div>
  );
};

export default Dashboard;
