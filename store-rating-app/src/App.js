import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Sidebar from './components/Sidebar';

// Auth
import Login from './pages/auth/Login';
import Signup from './pages/auth/Signup';

// Admin
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminUsers from './pages/admin/AdminUsers';
import AdminStores from './pages/admin/AdminStores';
import AddUser from './pages/admin/AddUser';
import AddStore from './pages/admin/AddStore';
import UserDetail from './pages/admin/UserDetail';

// User
import UserStores from './pages/user/UserStores';
import UpdatePassword from './pages/user/UpdatePassword';

// Owner
import OwnerDashboard from './pages/owner/OwnerDashboard';

// Layout wrapper for authenticated pages
const AppLayout = ({ children }) => (
  <div className="layout">
    <Sidebar />
    <main className="main-content">{children}</main>
  </div>
);

// Root redirect based on role
const RootRedirect = () => {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  const map = { admin: '/admin/dashboard', user: '/user/stores', owner: '/owner/dashboard' };
  return <Navigate to={map[user.role] || '/login'} replace />;
};

const AppRoutes = () => (
  <Routes>
    {/* Public */}
    <Route path="/login" element={<Login />} />
    <Route path="/signup" element={<Signup />} />
    <Route path="/" element={<RootRedirect />} />

    {/* Admin */}
    <Route path="/admin/dashboard" element={
      <ProtectedRoute allowedRoles={['admin']}>
        <AppLayout><AdminDashboard /></AppLayout>
      </ProtectedRoute>
    } />
    <Route path="/admin/users" element={
      <ProtectedRoute allowedRoles={['admin']}>
        <AppLayout><AdminUsers /></AppLayout>
      </ProtectedRoute>
    } />
    <Route path="/admin/users/:id" element={
      <ProtectedRoute allowedRoles={['admin']}>
        <AppLayout><UserDetail /></AppLayout>
      </ProtectedRoute>
    } />
    <Route path="/admin/stores" element={
      <ProtectedRoute allowedRoles={['admin']}>
        <AppLayout><AdminStores /></AppLayout>
      </ProtectedRoute>
    } />
    <Route path="/admin/add-user" element={
      <ProtectedRoute allowedRoles={['admin']}>
        <AppLayout><AddUser /></AppLayout>
      </ProtectedRoute>
    } />
    <Route path="/admin/add-store" element={
      <ProtectedRoute allowedRoles={['admin']}>
        <AppLayout><AddStore /></AppLayout>
      </ProtectedRoute>
    } />

    {/* Normal User */}
    <Route path="/user/stores" element={
      <ProtectedRoute allowedRoles={['user']}>
        <AppLayout><UserStores /></AppLayout>
      </ProtectedRoute>
    } />
    <Route path="/user/password" element={
      <ProtectedRoute allowedRoles={['user']}>
        <AppLayout><UpdatePassword /></AppLayout>
      </ProtectedRoute>
    } />

    {/* Store Owner */}
    <Route path="/owner/dashboard" element={
      <ProtectedRoute allowedRoles={['owner']}>
        <AppLayout><OwnerDashboard /></AppLayout>
      </ProtectedRoute>
    } />
    <Route path="/owner/password" element={
      <ProtectedRoute allowedRoles={['owner']}>
        <AppLayout><UpdatePassword /></AppLayout>
      </ProtectedRoute>
    } />

    {/* Fallback */}
    <Route path="*" element={<Navigate to="/" replace />} />
  </Routes>
);

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
