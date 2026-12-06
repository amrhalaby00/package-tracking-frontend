import { useEffect, useState } from 'react';
import { api, fmtDate, getUser } from '../api';
import StatusBadge from '../components/StatusBadge';

const NEXT = {
  accepted: { status: 'picked_up', label: 'Mark Picked Up' },
  picked_up: { status: 'in_transit', label: 'Mark In Transit' },
  in_transit: { status: 'delivered', label: 'Mark Delivered' },
};

// Feature #7 - Assigned Orders Page + Feature #8 - Update Order Status
export default function AssignedOrders() {
  const user = getUser();
  const [orders, setOrders] = useState([]);
  const [error, setError] = useState('');

  const load = () => api(`/courier/${user.id}/orders`).then(setOrders).catch((e) => setError(e.message));
  useEffect(() => { load(); }, []);

  const act = async (path, body) => {
    setError('');
    try { await api(path, { method: 'PUT', body }); load(); }
    catch (e) { setError(e.message); }
  };

  return (
    <div className="card">
      <h2>Assigned Orders</h2>
      {error && <p className="error">{error}</p>}
      {!orders.length ? <p>No orders assigned to you.</p> : (
        <table>
          <thead><tr><th>#</th><th>Customer</th><th>Pickup</th><th>Drop-off</th><th>Package</th><th>Delivery Time</th><th>Status</th><th>Actions</th></tr></thead>
          <tbody>
            {orders.map((o) => (
              <tr key={o.id}>
                <td>{o.id}</td><td>{o.customer_name}<br /><small>{o.customer_phone}</small></td>
                <td>{o.pickup_location}</td><td>{o.dropoff_location}</td><td>{o.package_details}</td>
                <td>{fmtDate(o.delivery_time)}</td><td><StatusBadge status={o.status} /></td>
                <td className="actions">
                  {o.status === 'pending' && (<>
                    <button onClick={() => act(`/courier/orders/${o.id}/accept`)}>Accept</button>
                    <button className="danger" onClick={() => act(`/courier/orders/${o.id}/decline`)}>Decline</button>
                  </>)}
                  {NEXT[o.status] && (
                    <button onClick={() => act(`/courier/orders/${o.id}/status`, { status: NEXT[o.status].status })}>
                      {NEXT[o.status].label}
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
