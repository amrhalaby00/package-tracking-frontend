// Minimal API client: adds the JWT and turns error responses into exceptions
const BASE = '/api';

export const getUser = () => JSON.parse(localStorage.getItem('user') || 'null');
export const saveSession = ({ token, user }) => {
  localStorage.setItem('token', token);
  localStorage.setItem('user', JSON.stringify(user));
};
export const logout = () => localStorage.clear();

export async function api(path, { method = 'GET', body } = {}) {
  const token = localStorage.getItem('token');
  let res;
  try {
    res = await fetch(BASE + path, {
      method,
      headers: {
        'Content-Type': 'application/json',
        ...(token && { Authorization: `Bearer ${token}` }),
      },
      body: body ? JSON.stringify(body) : undefined,
    });
  } catch {
    throw new Error('Cannot reach the server');
  }
  const data = await res.json().catch(() => ({}));
  if (res.status === 401 && token) { logout(); window.location.href = '/login'; }
  if (!res.ok) throw new Error(data.message || `Request failed (${res.status})`);
  return data;
}

export const STATUS_LABELS = {
  pending: 'Pending', accepted: 'Accepted', picked_up: 'Picked Up',
  in_transit: 'In Transit', delivered: 'Delivered', cancelled: 'Cancelled',
};
export const fmtDate = (d) => (d ? new Date(d).toLocaleString() : '-');
