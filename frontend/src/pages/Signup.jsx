import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { api } from '../lib/api'

const Signup = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [skills, setSkills] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const onSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const skillsArr = skills
        .split(',')
        .map(s => s.trim())
        .filter(Boolean)
      const data = await api.signup(email, password, skillsArr)
      if (data?.token) {
        localStorage.setItem('token', data.token)
        if (data?.user) localStorage.setItem('user', JSON.stringify(data.user))
        navigate('/tickets')
      } else {
        setError('Invalid response from server')
      }
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-md mx-auto bg-white shadow-sm border border-gray-200 rounded-lg p-6">
      <h1 className="text-2xl font-semibold mb-1">Create account</h1>
      <p className="text-sm text-gray-500 mb-6">Sign up to get started</p>
      {error && <div className="mb-4 text-sm text-red-600">{error}</div>}
      <form onSubmit={onSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-1">Email</label>
          <input
            type="email"
            className="w-full rounded border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-gray-900"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Password</label>
          <input
            type="password"
            className="w-full rounded border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-gray-900"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Skills (comma separated)</label>
          <input
            type="text"
            className="w-full rounded border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-gray-900"
            value={skills}
            onChange={(e) => setSkills(e.target.value)}
            placeholder="e.g. Node.js, React, MongoDB"
          />
        </div>
        <button
          type="submit"
          disabled={loading}
          className="w-full rounded bg-gray-900 text-white py-2.5 hover:bg-black disabled:opacity-60"
        >
          {loading ? 'Creating…' : 'Create account'}
        </button>
      </form>
      <p className="mt-4 text-sm text-gray-600">
        Already have an account? <Link to="/login" className="text-gray-900 underline">Sign in</Link>
      </p>
    </div>
  )
}

export default Signup
