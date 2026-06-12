const BASE = 'http://localhost:5000/api'

const getToken = () => localStorage.getItem('rl_token')

const buildHeaders = (extra: Record<string, string> = {}) => ({
  'Content-Type': 'application/json',
  ...(getToken() ? { Authorization: `Bearer ${getToken()}` } : {}),
  ...extra,
})

const request = async (method: string, path: string, body?: unknown) => {
  const res = await fetch(`${BASE}${path}`, {
    method,
    headers: buildHeaders(),
    credentials: 'include',
    ...(body ? { body: JSON.stringify(body) } : {}),
  })
  const data = await res.json()
  if (!res.ok) throw new Error(data.message || 'Request failed')
  return data
}

export const api = {
  post: (path: string, body: unknown) => request('POST', path, body),
  get: (path: string) => request('GET', path),
  put: (path: string, body: unknown) => request('PUT', path, body),
  delete: (path: string) => request('DELETE', path),
}

export const authApi = {
  register: (data: unknown) => api.post('/auth/register', data),
  login: (data: unknown) => api.post('/auth/login', data),
  logout: () => api.post('/auth/logout', {}),
  forgotPassword: (email: string) => api.post('/auth/forgot-password', { email }),
  resetPassword: (data: unknown) => api.post('/auth/reset-password', data),
  verifyEmail: (email: string, code: string) => api.post('/auth/verify-email', { email, code }),
  getMe: () => api.get('/auth/me'),
  changePassword: (data: unknown) => api.put('/auth/change-password', data),
}

export default api
