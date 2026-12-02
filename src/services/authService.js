const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8081'

async function postAuth(endpoint, { user_name, password }) {
  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ user_name, password }),
  })

  const data = await response.json().catch(() => ({}))
  if (!response.ok) {
    throw new Error(data.error || `Request failed with status ${response.status}`)
  }
  return data
}

export function loginUser({ user_name, password }) {
  return postAuth('/login', { user_name, password })
}

export function registerUser({ user_name, password }) {
  return postAuth('/register', { user_name, password })
}

export async function fetchUsers() {
  const response = await fetch(`${API_BASE_URL}/users`)
  const data = await response.json().catch(() => ({}))
  if (!response.ok) {
    throw new Error(data.error || `Request failed with status ${response.status}`)
  }
  return Array.isArray(data) ? data : []
}
