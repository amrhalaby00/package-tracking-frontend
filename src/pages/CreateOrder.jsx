import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../api';

// Feature #3 - Create Order Page
export default function CreateOrder() {
  const [form, setForm] = useState({ pickup_location: '', dropoff_location: '', package_details: '', delivery_time: '' });
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const order = await api('/orders', { method: 'POST', body: form });
      navigate(`/orders/${order.id}`);
    } catch (err) { setError(err.message); }
  };

  return (
    <form className="card form" onSubmit={submit}>
      <h2>Create Order</h2>
      {error && <p className="error">{error}</p>}
      <label>Pickup Location<input name="pickup_location" value={form.pickup_location} onChange={change} required /></label>
      <label>Drop-off Location<input name="dropoff_location" value={form.dropoff_location} onChange={change} required /></label>
      <label>Package Details<textarea name="package_details" value={form.package_details} onChange={change} required placeholder="e.g. 2 shirts, 1 kg, fragile" /></label>
      <label>Delivery Time<input name="delivery_time" type="datetime-local" value={form.delivery_time} onChange={change} required /></label>
      <button type="submit">Create Order</button>
    </form>
  );
}
