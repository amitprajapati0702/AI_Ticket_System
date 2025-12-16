const BASE_URL = import.meta?.env?.VITE_API_URL || 'http://localhost:3000'

async function request(method, path, body, auth = true) {
  const headers = { 'Content-Type': 'application/json' }
  const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null
  if (auth && token) headers['Authorization'] = `Bearer ${token}`

  const res = await fetch(`${BASE_URL}${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  })

  if (!res.ok) {
    let msg = 'Request failed'
    try {
      const data = await res.json()
      msg = data?.error || data?.message || msg
    } catch {}
    throw new Error(msg)
  }
  try {
    return await res.json()
  } catch {
    return null
  }
}

export const api = {
  login: (email, password) => request('POST', '/api/auth/login', { email, password }, false),
  signup: (email, password, skills = []) => request('POST', '/api/auth/signup', { email, password, skills }, false),
  logout: () => request('POST', '/api/auth/logout', {}),
  users: () => request('GET', '/api/auth/users'),
  updateUser: (payload) => request('POST', '/api/auth/update-user', payload),
  tickets: () => request('GET', '/api/tickets'),
  ticket: (id) => request('GET', `/api/tickets/${id}`),
  createTicket: (title, description) => request('POST', '/api/tickets', { title, description }),
}

export default api
