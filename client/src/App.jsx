import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Login from './components/Login'
import Dashboard from './components/Dashboard'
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

function App() {
  const [user, setUser] = React.useState(null)

  // Check for stored token on app load
  React.useEffect(() => {
    const token = localStorage.getItem('token')
    if (token) {
      // You could validate the token here or just assume it's valid
      // For now, we'll keep it simple
    }
  }, [])

  const ProtectedRoute = ({ children }) => {
    return user ? children : <Navigate to="/login" />
  }

  const Layout = ({ children }) => (
    <>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        <Navigation user={user} setUser={setUser} />
        <div className="container mt-4" style={{ flex: 1 }}>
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
        <Route path="/" element={<Navigate to="/dashboard" />} />
        <Route path="/dashboard" element={
          <ProtectedRoute>
            <Layout>
              <Dashboard user={user} setUser={setUser} />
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
