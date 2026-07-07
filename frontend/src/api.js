export const API_BASE = 'http://localhost:5000/api';
export const API_ORIGIN = 'http://localhost:5000';

export async function apiFetch(endpoint, options = {}) {
  const headers = {};
  const isFormData = options.body instanceof FormData;

  if (!isFormData) {
    headers['Content-Type'] = 'application/json';
  }

  const token = localStorage.getItem('token');
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const res = await fetch(`${API_BASE}${endpoint}`, {
    ...options,
    headers: { ...headers, ...(options.headers || {}) }
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.message || 'Something went wrong');
  }
  return data;
}

export function isLoggedIn() {
  return !!localStorage.getItem('token');
}

export function setLoggedIn(token, user) {
  localStorage.setItem('token', token);
  localStorage.setItem('username', user.username);
}

export function logout() {
  localStorage.removeItem('token');
  localStorage.removeItem('username');
}