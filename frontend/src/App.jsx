import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Tickets from './pages/Tickets.jsx'
import Ticket from './pages/Ticket.jsx'
import Login from './pages/Login.jsx'
import Signup from './pages/Signup.jsx'
import Admin from './pages/Admin.jsx'
import CheckAuth from './components/Check_auth.jsx'
import Navbar from './components/Navbar.jsx'

const App = () => {
  const isAuthed = Boolean(localStorage.getItem('token'))
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      {isAuthed && <Navbar />}
      <div className="container mx-auto px-4 py-6">
        <Routes>
          <Route path="/" element={<Navigate to="/tickets" replace />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route
            path="/tickets"
            element={
              <CheckAuth protected>
                <Tickets />
              </CheckAuth>
            }
          />
          <Route
            path="/tickets/:id"
            element={
              <CheckAuth protected>
                <Ticket />
              </CheckAuth>
            }
          />
          <Route
            path="/admin"
            element={
              <CheckAuth protected>
                <Admin />
              </CheckAuth>
            }
          />
          <Route path="*" element={<Navigate to={isAuthed ? "/tickets" : "/login"} replace />} />
        </Routes>
      </div>
    </div>
  )
}

export default App
