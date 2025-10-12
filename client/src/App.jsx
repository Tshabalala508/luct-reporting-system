import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import axios from 'axios'
import Login from './components/Login'
import Dashboard from './components/Dashboard'
import Home from './components/Home'
import ReportForm from './components/ReportForm'
import ReportsList from './components/ReportsList'
import RatingForm from './components/RatingForm'
import PRLFeedbackForm from './components/PRLFeedbackForm'
import CourseList from './components/CourseList'
import ClassList from './components/ClassList'
import Monitoring from './components/Monitoring'
import Navigation from './components/Navigation'
import Footer from './components/Footer'
import './styles/App.css'

// Set axios base URL to point to the backend server
axios.defaults.baseURL = 'http://localhost:5000'

function App() {
  const [user, setUser] = React.useState(null)

  // Check for stored token on app load
  React.useEffect(() => {
    const token = localStorage.getItem('token')
    if (token) {
      // Validate token and get user info
      axios.get('/api/auth/me', {
        headers: { Authorization: `Bearer ${token}` }
      })
      .then(response => {
        setUser(response.data)
      })
      .catch(error => {
        console.error('Token validation failed:', error)
        localStorage.removeItem('token')
      })
    }
  }, [])

  const ProtectedRoute = ({ children }) => {
    return user ? children : <Navigate to="/login" />
  }

  const Layout = ({ children }) => (
    <>
      <div className="app-layout">
        <Navigation user={user} setUser={setUser} />
        <div className="container mt-4 app-content">
          {children}
        </div>
      </div>
      <Footer />
    </>
  )

  return (
    <div className="App">
      <Routes>
        <Route path="/login" element={<Login setUser={setUser} />} />
        <Route path="/" element={
          user ? <Layout><Dashboard user={user} /></Layout> : <Layout><Dashboard user={user} /></Layout>
        } />
        <Route path="/home" element={<Layout><Home /></Layout>} />
        <Route path="/dashboard" element={
          <ProtectedRoute>
            <Layout>
              <Dashboard user={user} />
            </Layout>
          </ProtectedRoute>
        } />
        <Route path="/report" element={
          <ProtectedRoute>
            <Layout>
              <ReportForm user={user} />
            </Layout>
          </ProtectedRoute>
        } />
        <Route path="/reports" element={
          <ProtectedRoute>
            <Layout>
              <ReportsList user={user} />
            </Layout>
          </ProtectedRoute>
        } />
        <Route path="/rate" element={
          <ProtectedRoute>
            <Layout>
              <RatingForm user={user} />
            </Layout>
          </ProtectedRoute>
        } />
        <Route path="/feedback" element={
          <ProtectedRoute>
            <Layout>
              <PRLFeedbackForm user={user} />
            </Layout>
          </ProtectedRoute>
        } />
        <Route path="/courses" element={
          <ProtectedRoute>
            <Layout>
              <CourseList user={user} />
            </Layout>
          </ProtectedRoute>
        } />
        <Route path="/classes" element={
          <ProtectedRoute>
            <Layout>
              <ClassList user={user} />
            </Layout>
          </ProtectedRoute>
        } />
        <Route path="/monitoring" element={
          <ProtectedRoute>
            <Layout>
              <Monitoring user={user} />
            </Layout>
          </ProtectedRoute>
        } />
        <Route path="/lecturers" element={
          <ProtectedRoute>
            <Layout>
              <div>Lecturer Management - Coming Soon</div>
            </Layout>
          </ProtectedRoute>
        } />
      </Routes>
    </div>
  )
}

export default App
