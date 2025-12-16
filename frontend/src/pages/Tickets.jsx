import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { api } from '../lib/api'

const Tickets = () => {
  const [tickets, setTickets] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [creating, setCreating] = useState(false)

  const fetchTickets = async () => {
    setError('')
    setLoading(true)
    try {
      const data = await api.tickets()
      setTickets(Array.isArray(data) ? data : [])
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchTickets()
  }, [])

  const onCreate = async (e) => {
    e.preventDefault()
    if (!title || !description) return
    setCreating(true)
    try {
      await api.createTicket(title, description)
      setTitle('')
      setDescription('')
      fetchTickets()
    } catch (err) {
      setError(err.message)
    } finally {
      setCreating(false)
    }
  }

  return (
    <div className="grid gap-6 md:grid-cols-3">
      <section className="md:col-span-2">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-xl font-semibold">Tickets</h1>
          <button onClick={fetchTickets} className="text-sm px-3 py-2 rounded bg-gray-100 hover:bg-gray-200">Refresh</button>
        </div>
        {error && <div className="mb-3 text-sm text-red-600">{error}</div>}
        {loading ? (
          <div className="text-sm text-gray-500">Loading…</div>
        ) : (
          <ul className="space-y-2">
            {tickets.length === 0 && (
              <li className="text-sm text-gray-500">No tickets yet.</li>
            )}
            {tickets.map((t) => (
              <li key={t._id} className="bg-white border border-gray-200 rounded-lg p-4 flex items-start justify-between">
                <div>
                  <h3 className="font-medium">{t.title || 'Untitled'}</h3>
                  <p className="text-sm text-gray-600 line-clamp-2">{t.description}</p>
                  <p className="text-xs text-gray-400 mt-1">{new Date(t.createdAt || Date.now()).toLocaleString()}</p>
                </div>
                <div className="ml-4 shrink-0">
                  <Link className="text-sm px-3 py-2 rounded bg-gray-900 text-white hover:bg-black" to={`/tickets/${t._id}`}>View</Link>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
      <aside>
        <div className="bg-white border border-gray-200 rounded-lg p-4">
          <h2 className="font-semibold mb-2">Create Ticket</h2>
          <form onSubmit={onCreate} className="space-y-3">
            <div>
              <label className="block text-sm font-medium mb-1">Title</label>
              <input
                className="w-full rounded border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-gray-900"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Description</label>
              <textarea
                rows={5}
                className="w-full rounded border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-gray-900"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                required
              />
            </div>
            <button type="submit" disabled={creating} className="w-full rounded bg-gray-900 text-white py-2.5 hover:bg-black disabled:opacity-60">
              {creating ? 'Creating…' : 'Create Ticket'}
            </button>
          </form>
        </div>
      </aside>
    </div>
  )
}

export default Tickets  