import { useEffect, useState } from 'react';
import { api, fmtDate } from '../api';
import StatusBadge from '../components/StatusBadge';

// Feature #10 - Assigned Orders to Courier (admin): view and reassign
export default function CourierAssignments() {
  const [orders, setOrders] = useState([]);
  const [couriers, setCouriers] = useState([]);
  const [error, setError] = useState('');
  const [info, setInfo] = useState('');

  const load = () => api('/admin/assignments').then(setOrders).catch((e) => setError(e.message));
  useEffect(() => {
    load();
    api('/admin/couriers').then(setCouriers).catch((e) => setError(e.message));
  }, []);

  const assign = async (id, courier_id) => {
    if (!courier_id) return;
    setError(''); setInfo('');
    try {
      const r = await api(`/admin/orders/${id}/assign`, { method: 'PUT', body: { courier_id } });
      setInfo(r.message); load();
    } catch (e) { setError(e.message); }
  };

  return (
    <div className="card">
      <h2>Courier Assignments</h2>
      {error && <p className="error">{error}</p>}
      {info && <p className="success">{info}</p>}
      <table>
        <thead><tr><th>#</th><th>Customer</th><th>Pickup</th><th>Drop-off</th><th>Delivery Time</th><th>Status</th><th>Courier</th><th>Assign / Reassign</th></tr></thead>
        <tbody>
          {orders.map((o) => (
            <tr key={o.id}>
              <td>{o.id}</td><td>{o.customer_name}</td><td>{o.pickup_location}</td><td>{o.dropoff_location}</td>
              <td>{fmtDate(o.delivery_time)}</td><td><StatusBadge status={o.status} /></td>
              <td>{o.courier_name || <i>Unassigned</i>}</td>
              <td>
                <select value="" onChange={(e) => assign(o.id, Number(e.target.value))}>
                  <option value="">Select courier...</option>
                  {couriers.filter((c) => c.id !== o.courier_id).map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
                </select>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {!orders.length && <p>No active orders.</p>}
    </div>
  );
}
