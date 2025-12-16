import React, { useEffect } from 'react'
import { useLocation, Navigate } from 'react-router-dom'

function Check_auth({ protected: isProtected = false, children }) {
  const location = useLocation()
  const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null

  // If visiting auth pages while already logged in, bounce to tickets
  const isAuthRoute = location.pathname === '/login' || location.pathname === '/signup'
  if (isAuthRoute && token) {
    return <Navigate to="/tickets" replace />
  }

  if (isProtected && !token) {
    return <Navigate to="/login" state={{ from: location }} replace />
  }

  return <>{children}</>
}

export default Check_auth
