import React, { useEffect, useState } from 'react'
import { api } from '../lib/api'

const Admin = () => {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [updating, setUpdating] = useState(false)

  const fetchUsers = async () => {
    setError('')
    setLoading(true)
    try {
      const data = await api.users()
      setUsers(Array.isArray(data) ? data : [])
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchUsers()
  }, [])

  const onUpdate = async (email, role, skillsStr) => {
    setUpdating(true)
    try {
      const skills = skillsStr.split(',').map(s => s.trim()).filter(Boolean)
      await api.updateUser({ email, role, skills })
      await fetchUsers()
    } catch (err) {
      setError(err.message)
    } finally {
      setUpdating(false)
    }
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-xl font-semibold">Admin: Users</h1>
        <button onClick={fetchUsers} className="text-sm px-3 py-2 rounded bg-gray-100 hover:bg-gray-200">Refresh</button>
      </div>
      {error && <div className="mb-3 text-sm text-red-600">{error}</div>}
      {loading ? (
        <div className="text-sm text-gray-500">Loading…</div>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white border border-gray-200 rounded-lg overflow-hidden">
            <thead className="bg-gray-50 text-left text-sm">
              <tr>
                <th className="px-4 py-2 border-b">Email</th>
                <th className="px-4 py-2 border-b">Role</th>
                <th className="px-4 py-2 border-b">Skills</th>
                <th className="px-4 py-2 border-b">Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => {
                const key = u._id || u.email
                return (
                  <tr key={key} className="text-sm">
                    <td className="px-4 py-2 border-b">{u.email}</td>
                    <td className="px-4 py-2 border-b">
                      <select
                        defaultValue={u.role || 'user'}
                        className="border rounded px-2 py-1"
                        onChange={(e) => (u.role = e.target.value)}
                      >
                        <option value="user">user</option>
                        <option value="moderator">moderator</option>
                        <option value="admin">admin</option>
                      </select>
                    </td>
                    <td className="px-4 py-2 border-b w-[360px]">
                      <input
                        defaultValue={(u.skills || []).join(', ')}
                        className="w-full border rounded px-2 py-1"
                        onChange={(e) => (u._skillsStr = e.target.value)}
                        placeholder="comma, separated, skills"
                      />
                    </td>
                    <td className="px-4 py-2 border-b">
                      <button
                        disabled={updating}
                        className="text-xs px-3 py-2 rounded bg-gray-900 text-white hover:bg-black disabled:opacity-60"
                        onClick={() => onUpdate(u.email, u.role, u._skillsStr ?? (u.skills || []).join(','))}
                      >
                        {updating ? 'Saving…' : 'Save'}
                      </button>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}

export default Admin
