import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api, fmtDate, STATUS_LABELS } from '../api';

// Feature #9 - Manage Orders Page (admin)
export default function ManageOrders() {
  const [orders, setOrders] = useState([]);
  const [error, setError] = useState('');

  const load = () => api('/admin/orders').then(setOrders).catch((e) => setError(e.message));
  useEffect(() => { load(); }, []);

  const updateStatus = async (id, status) => {
    setError('');
    try { await api(`/admin/orders/${id}`, { method: 'PUT', body: { status } }); load(); }
    catch (e) { setError(e.message); }
  };

  const remove = async (id) => {
    if (!window.confirm(`Delete order #${id}?`)) return;
    try { await api(`/admin/orders/${id}`, { method: 'DELETE' }); load(); }
    catch (e) { setError(e.message); }
  };

  return (
    <div className="card">
      <h2>Manage Orders</h2>
      {error && <p className="error">{error}</p>}
      <table>
        <thead><tr><th>#</th><th>Customer</th><th>Pickup</th><th>Drop-off</th><th>Delivery Time</th><th>Courier</th><th>Status</th><th></th></tr></thead>
        <tbody>
          {orders.map((o) => (
            <tr key={o.id}>
              <td><Link to={`/orders/${o.id}`}>{o.id}</Link></td><td>{o.customer_name}</td>
              <td>{o.pickup_location}</td><td>{o.dropoff_location}</td><td>{fmtDate(o.delivery_time)}</td>
              <td>{o.courier_name || '-'}</td>
              <td>
                <select value={o.status} onChange={(e) => updateStatus(o.id, e.target.value)}>
                  {Object.entries(STATUS_LABELS).map(([v, l]) => <option key={v} value={v}>{l}</option>)}
                </select>
              </td>
              <td><button className="danger" onClick={() => remove(o.id)}>Delete</button></td>
            </tr>
          ))}
        </tbody>
      </table>
      {!orders.length && <p>No orders.</p>}
    </div>
  );
}
