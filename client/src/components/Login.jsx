import React, { useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import axios from 'axios'

const Login = ({ setUser }) => {
  const location = useLocation()
  const preselectedRole = location.state?.preselectedRole
  const [isRegister, setIsRegister] = useState(false)
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    full_name: '',
    role: preselectedRole || 'student',
    faculty: ''
  })
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const navigate = useNavigate()

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setSuccess('')

    try {
      if (isRegister) {
        await axios.post('/api/auth/register', formData)
        // Auto-login after successful registration
        const loginResponse = await axios.post('/api/auth/login', {
          email: formData.email,
          password: formData.password
        })
        setUser(loginResponse.data.user)
        localStorage.setItem('token', loginResponse.data.token)
        navigate('/dashboard')
      } else {
        const response = await axios.post('/api/auth/login', {
          email: formData.email,
          password: formData.password
        })
        setUser(response.data.user)
        localStorage.setItem('token', response.data.token)
        navigate('/dashboard')
      }
    } catch (error) {
      setError(error.response?.data?.error || 'An error occurred')
    }
  }

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-6">
          <div className="card">
            <div className="card-body">
              <h3 className="card-title text-center">LUCT Reporting System</h3>
              <h5 className="card-title text-center mb-4">Login</h5>

              {!preselectedRole && (
                <div className="mb-4">
                  <h6>Quick Login (for testing - select role):</h6>
                  <div className="d-flex justify-content-between flex-wrap">
                    <button
                      type="button"
                      className="btn btn-outline-primary btn-sm me-2 mb-2"
                      onClick={() => setFormData({ ...formData, email: 'student1@luct.edu', password: 'student123' })}
                    >
                      Student
                    </button>
                    <button
                      type="button"
                      className="btn btn-outline-secondary btn-sm me-2 mb-2"
                      onClick={() => setFormData({ ...formData, email: 'lecturer1@luct.edu', password: 'lecturer123' })}
                    >
                      Lecturer
                    </button>
                    <button
                      type="button"
                      className="btn btn-outline-info btn-sm me-2 mb-2"
                      onClick={() => setFormData({ ...formData, email: 'prl1@luct.edu', password: 'prl123' })}
                    >
                      PRL
                    </button>
                    <button
                      type="button"
                      className="btn btn-outline-success btn-sm mb-2"
                      onClick={() => setFormData({ ...formData, email: 'pl1@luct.edu', password: 'pl123' })}
                    >
                      PL
                    </button>
                  </div>
                </div>
              )}

              {error && <div className="alert alert-danger">{error}</div>}

              <form onSubmit={handleSubmit}>
                {isRegister && (
                  <>
                    <div className="mb-3">
                      <label className="form-label">Full Name</label>
                      <input
                        type="text"
                        className="form-control"
                        name="full_name"
                        value={formData.full_name}
                        onChange={handleChange}
                        required={isRegister}
                      />
                    </div>
                    <div className="mb-3">
                      <label className="form-label">Role</label>
                      <select
                        className="form-select"
                        name="role"
                        value={formData.role}
                        onChange={handleChange}
                        required={isRegister}
                      >
                        <option value="student">Student</option>
                        <option value="lecturer">Lecturer</option>
                        <option value="prl">PRL</option>
                        <option value="pl">PL</option>
                      </select>
                    </div>
                    <div className="mb-3">
                      <label className="form-label">Faculty</label>
                      <input
                        type="text"
                        className="form-control"
                        name="faculty"
                        value={formData.faculty}
                        onChange={handleChange}
                        required={isRegister}
                      />
                    </div>
                  </>
                )}
                <div className="mb-3">
                  <label className="form-label">Email</label>
                  <input
                    type="email"
                    className="form-control"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label">Password</label>
                  <input
                    type="password"
                    className="form-control"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                  />
                </div>
                <button type="submit" className="btn btn-primary w-100">
                  {isRegister ? 'Register' : 'Login'}
                </button>
              </form>
              {success && <div className="alert alert-success mt-3">{success}</div>}
              <div className="mt-3 text-center">
                <small>
                  {isRegister ? 'Already have an account?' : "Don't have an account?"}{' '}
                  <button className="btn btn-link p-0" onClick={() => setIsRegister(!isRegister)}>
                    {isRegister ? 'Login here' : 'Register here'}
                  </button>
                </small>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Login