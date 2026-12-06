import { Link, useNavigate } from 'react-router-dom';
import { getUser, logout } from '../api';

export default function Navbar() {
  const user = getUser();
  const navigate = useNavigate();
  const onLogout = () => { logout(); navigate('/login'); };

  return (
    <nav className="navbar">
      <span className="brand">📦 Package Tracker</span>
      {user?.role === 'user' && (<>
        <Link to="/orders">My Orders</Link>
        <Link to="/orders/new">Create Order</Link>
      </>)}
      {user?.role === 'courier' && <Link to="/courier">Assigned Orders</Link>}
      {user?.role === 'admin' && (<>
        <Link to="/admin/orders">Manage Orders</Link>
        <Link to="/admin/assignments">Courier Assignments</Link>
      </>)}
      <span className="spacer" />
      {user ? (<>
        <span>{user.name} ({user.role})</span>
        <button className="link" onClick={onLogout}>Logout</button>
      </>) : (<>
        <Link to="/login">Login</Link>
        <Link to="/register">Register</Link>
      </>)}
    </nav>
  );
}
