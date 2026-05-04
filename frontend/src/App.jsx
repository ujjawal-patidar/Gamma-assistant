import { useState, useEffect } from 'react'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import Auth from './components/Auth'
import Chat from './components/Chat'
import Doc from './Doc'

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [userRole, setUserRole] = useState(null)
  const [username, setUsername] = useState(null)

  useEffect(() => {
    const savedToken = localStorage.getItem('token')
    const savedUser = localStorage.getItem('currentUser')
    const savedRole = localStorage.getItem('userRole')

    if (savedToken) {
      setIsAuthenticated(true)
      setUsername(savedUser)
      setUserRole(savedRole)
    }
  }, [])

  const handleAuthSuccess = (token, user, role) => {
    localStorage.setItem('token', token)
    localStorage.setItem('currentUser', user)
    localStorage.setItem('userRole', role)
    setIsAuthenticated(true)
    setUsername(user)
    setUserRole(role)
  }

  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('currentUser')
    localStorage.removeItem('userRole')
    setIsAuthenticated(false)
    setUsername(null)
    setUserRole(null)
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/docs" element={<Doc />} />
        <Route
          path="/"
          element={
            <div className="container">
              {isAuthenticated && (
                <div style={{position: 'fixed',left: 10, bottom: 420, zIndex: 60}}>
                  <Link
                    to="/docs"
                    style={{
                      color: '#ff8800',
                      fontWeight: 700,
                      background: 'rgba(151, 151, 151, 0.1)',
                      padding: '10px 35px',
                      borderRadius: '10px',
                      border: '1px solid rgba(151, 151, 151, 0.2)',
                      boxShadow: '0 10px 20px rgba(0,0,0,0.25)',
                      textDecoration: 'none',

                    }}
                  >
                    Project Report
                  </Link>
                </div>
              )}
              {!isAuthenticated ? (
                <Auth onAuthSuccess={handleAuthSuccess} />
              ) : (
                <Chat username={username} userRole={userRole} onLogout={handleLogout} />
              )}
            </div>
          }
        />
      </Routes>
    </BrowserRouter>
  )
}

export default App
