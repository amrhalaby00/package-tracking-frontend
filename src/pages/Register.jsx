import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api } from '../api';

// Feature #1 - User Registration Page
export default function Register() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '' });
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await api('/auth/register', { method: 'POST', body: form });
      navigate('/login', { state: { message: 'Account created. Please log in.' } });
    } catch (err) { setError(err.message); }
  };

  return (
    <form className="card form" onSubmit={submit}>
      <h2>Register</h2>
      {error && <p className="error">{error}</p>}
      <label>Name<input name="name" value={form.name} onChange={change} required /></label>
      <label>Email<input name="email" type="email" value={form.email} onChange={change} required /></label>
      <label>Phone<input name="phone" value={form.phone} onChange={change} required placeholder="01xxxxxxxxx" /></label>
      <label>Password<input name="password" type="password" value={form.password} onChange={change} required minLength={6} /></label>
      <button type="submit">Register</button>
      <p>Already have an account? <Link to="/login">Login</Link></p>
    </form>
  );
}
