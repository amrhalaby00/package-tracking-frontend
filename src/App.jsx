import { Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';
import { getUser } from './api';
import Register from './pages/Register';
import Login from './pages/Login';
import CreateOrder from './pages/CreateOrder';
import MyOrders from './pages/MyOrders';
import OrderDetails from './pages/OrderDetails';
import AssignedOrders from './pages/AssignedOrders';
import ManageOrders from './pages/ManageOrders';
import CourierAssignments from './pages/CourierAssignments';

const HOME = { user: '/orders', courier: '/courier', admin: '/admin/orders' };

function Home() {
  const user = getUser();
  return <Navigate to={user ? HOME[user.role] : '/login'} replace />;
}

export default function App() {
  return (
    <>
      <Navbar />
      <main className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/orders" element={<ProtectedRoute roles={['user']}><MyOrders /></ProtectedRoute>} />
          <Route path="/orders/new" element={<ProtectedRoute roles={['user']}><CreateOrder /></ProtectedRoute>} />
          <Route path="/orders/:id" element={<ProtectedRoute><OrderDetails /></ProtectedRoute>} />
          <Route path="/courier" element={<ProtectedRoute roles={['courier']}><AssignedOrders /></ProtectedRoute>} />
          <Route path="/admin/orders" element={<ProtectedRoute roles={['admin']}><ManageOrders /></ProtectedRoute>} />
          <Route path="/admin/assignments" element={<ProtectedRoute roles={['admin']}><CourierAssignments /></ProtectedRoute>} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
    </>
  );
}
