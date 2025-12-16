import React, { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { api } from '../lib/api'

function Ticket() {
  const { id } = useParams()
  const [ticket, setTicket] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const run = async () => {
      setError('')
      setLoading(true)
      try {
        const data = await api.ticket(id)
        setTicket(data)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }
    run()
  }, [id])

  return (
    <div className="max-w-3xl mx-auto">
      <div className="mb-4"><Link to="/tickets" className="text-sm text-gray-600 underline">← Back to tickets</Link></div>
      {error && <div className="mb-3 text-sm text-red-600">{error}</div>}
      {loading ? (
        <div className="text-sm text-gray-500">Loading…</div>
      ) : ticket ? (
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <h1 className="text-xl font-semibold">{ticket.title || 'Untitled'}</h1>
          <p className="mt-2 text-gray-700 whitespace-pre-wrap">{ticket.description}</p>
          <div className="mt-4 grid gap-2 sm:grid-cols-2">
            <div className="text-sm text-gray-600">Status: <span className="font-medium">{ticket.status || ticket.Status || 'TODO'}</span></div>
            <div className="text-sm text-gray-600">Priority: <span className="font-medium">{ticket.priority || '—'}</span></div>
            <div className="text-sm text-gray-600">Deadline: <span className="font-medium">{ticket.deadline ? new Date(ticket.deadline).toLocaleString() : '—'}</span></div>
            <div className="text-sm text-gray-600">Created: <span className="font-medium">{new Date(ticket.createdAt || Date.now()).toLocaleString()}</span></div>
          </div>
          {(ticket.helpfulNotes || ticket.helpfullnotes) && (
            <div className="mt-4">
              <h2 className="font-medium">Helpful Notes</h2>
              <p className="text-gray-700 text-sm whitespace-pre-wrap">{ticket.helpfulNotes || ticket.helpfullnotes}</p>
            </div>
          )}
          {Array.isArray(ticket.relatedSkills || ticket.relatedskills) && (ticket.relatedSkills || ticket.relatedskills).length > 0 && (
            <div className="mt-4">
              <h2 className="font-medium">Related Skills</h2>
              <div className="mt-1 flex flex-wrap gap-2">
                {(ticket.relatedSkills || ticket.relatedskills).map((s, i) => (
                  <span key={i} className="px-2 py-1 text-xs rounded bg-gray-100 border border-gray-200">{s}</span>
                ))}
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="text-sm text-gray-500">Ticket not found.</div>
      )}
    </div>
  )
}

export default Ticket
