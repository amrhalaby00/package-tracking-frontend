import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api, fmtDate } from '../api';
import StatusBadge from '../components/StatusBadge';

// Feature #5 - My Orders Page
export default function MyOrders() {
  const [orders, setOrders] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => { api('/orders/my').then(setOrders).catch((e) => setError(e.message)); }, []);

  return (
    <div className="card">
      <h2>My Orders</h2>
      {error && <p className="error">{error}</p>}
      {!orders.length ? <p>No orders yet. <Link to="/orders/new">Create one</Link></p> : (
        <table>
          <thead><tr><th>#</th><th>Pickup</th><th>Drop-off</th><th>Delivery Time</th><th>Status</th><th></th></tr></thead>
          <tbody>
            {orders.map((o) => (
              <tr key={o.id}>
                <td>{o.id}</td><td>{o.pickup_location}</td><td>{o.dropoff_location}</td>
                <td>{fmtDate(o.delivery_time)}</td><td><StatusBadge status={o.status} /></td>
                <td><Link to={`/orders/${o.id}`}>Details</Link></td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
