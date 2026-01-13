import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/auth/Login';
import Signup from './pages/auth/Signup';
import AuthLayout from './layouts/AuthLayout';
import AppRoutes from './routes/AppRoutes';
import NotFound from './pages/common/NotFound';
import { useAppContext } from './context/AppContext';

export default function App() {
  const { currentUser } = useAppContext();

  return (
    <Routes>
      <Route element={<AuthLayout />}>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
      </Route>
      <Route path="/app/*" element={<AppRoutes />} />
      <Route path="/" element={<Navigate to={currentUser ? '/app' : '/login'} replace />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
