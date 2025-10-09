import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Navigation = ({ user, setUser }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('token');
    setUser(null);
    navigate('/login');
  };

  if (!user) {
    return (
      <nav className="navbar navbar-expand-lg navbar-dark bg-primary">
        <div className="container">
          <Link className="navbar-brand" to="/dashboard">
            LUCT Reporting System
          </Link>
        </div>
      </nav>
    );
  }

  const getNavigationItems = () => {
    switch (user.role) {
      case 'student':
        return [
          { path: '/dashboard', label: 'Dashboard' },
          { path: '/rate', label: 'Rate Classes' },
          { path: '/monitoring', label: 'Monitoring' }
        ];
      case 'lecturer':
        return [
          { path: '/dashboard', label: 'Dashboard' },
          { path: '/report', label: 'Create Report' },
          { path: '/reports', label: 'My Reports' },
          { path: '/classes', label: 'My Classes' },
          { path: '/monitoring', label: 'Monitoring' }
        ];
      case 'prl':
        return [
          { path: '/dashboard', label: 'Dashboard' },
          { path: '/courses', label: 'Courses' },
          { path: '/reports', label: 'Reports' },
          { path: '/feedback', label: 'Add Feedback' },
          { path: '/classes', label: 'Classes' },
          { path: '/monitoring', label: 'Monitoring' }
        ];
      case 'pl':
        return [
          { path: '/dashboard', label: 'Dashboard' },
          { path: '/courses', label: 'Manage Courses' },
          { path: '/reports', label: 'Reports' },
          { path: '/classes', label: 'Classes' },
          { path: '/lecturers', label: 'Lecturers' },
          { path: '/monitoring', label: 'Monitoring' }
        ];
      default:
        return [];
    }
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary">
      <div className="container">
        <Link className="navbar-brand" to="/dashboard">
          LUCT Reporting System
        </Link>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav me-auto">
            {getNavigationItems().map((item, index) => (
              <li key={index} className="nav-item">
                <Link className="nav-link" to={item.path}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <ul className="navbar-nav">
            <li className="nav-item dropdown">
              <a
                className="nav-link dropdown-toggle"
                href="#"
                id="navbarDropdown"
                role="button"
                data-bs-toggle="dropdown"
                aria-expanded="false"
              >
                {user.full_name} ({user.role.toUpperCase()})
              </a>
              <ul className="dropdown-menu" aria-labelledby="navbarDropdown">
                <li><a className="dropdown-item" href="#">Profile</a></li>
                <li><hr className="dropdown-divider" /></li>
                <li><button className="dropdown-item" onClick={handleLogout}>Logout</button></li>
              </ul>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
