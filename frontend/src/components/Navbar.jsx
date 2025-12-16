import React from 'react'
import { Link, useNavigate } from 'react-router-dom'

const Navbar = () => {
  const navigate = useNavigate()

  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    navigate('/login')
  }

  return (
    <nav className="bg-white border-b border-gray-200">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        <Link to="/tickets" className="font-semibold text-lg">
          Ticketing App
        </Link>
        <div className="flex items-center gap-3">
          <Link className="text-sm px-3 py-2 rounded hover:bg-gray-100" to="/tickets">Tickets</Link>
          <Link className="text-sm px-3 py-2 rounded hover:bg-gray-100" to="/admin">Admin</Link>
          <button onClick={handleLogout} className="text-sm px-3 py-2 rounded bg-gray-900 text-white hover:bg-black">
            Logout
          </button>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
