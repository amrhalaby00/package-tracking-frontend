import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { api, fmtDate, getUser, STATUS_LABELS } from '../api';
import StatusBadge from '../components/StatusBadge';

// Feature #6 - Order Details Page
export default function OrderDetails() {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [error, setError] = useState('');
  const user = getUser();

  const load = () => api(`/orders/${id}`).then(setOrder).catch((e) => setError(e.message));
  useEffect(() => { load(); }, [id]);

  const cancel = async () => {
    if (!window.confirm('Cancel this order?')) return;
    try { await api(`/orders/${id}/cancel`, { method: 'PUT' }); load(); }
    catch (e) { setError(e.message); }
  };

  if (error && !order) return <p className="error">{error}</p>;
  if (!order) return <p>Loading...</p>;

  return (
    <div className="card">
      <h2>Order #{order.id} <StatusBadge status={order.status} /></h2>
      {error && <p className="error">{error}</p>}
      <div className="details">
        <p><b>Pickup Location:</b> {order.pickup_location}</p>
        <p><b>Drop-off Location:</b> {order.dropoff_location}</p>
        <p><b>Package Details:</b> {order.package_details}</p>
        <p><b>Delivery Time:</b> {fmtDate(order.delivery_time)}</p>
        <p><b>Courier:</b> {order.courier_name
          ? `${order.courier_name} - ${order.courier_phone} - ${order.courier_email}`
          : 'Not assigned yet'}</p>
      </div>
      <h3>Status History</h3>
      <ul>
        {order.history.map((h, i) => <li key={i}>{STATUS_LABELS[h.status]} - {fmtDate(h.changed_at)}</li>)}
      </ul>
      {user.role === 'user' && order.status === 'pending' && (
        <button className="danger" onClick={cancel}>Cancel Order</button>
      )}
    </div>
  );
}
