import React from 'react';
import { useNavigate } from 'react-router-dom';

const Home = () => {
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
};

export default Home;
