import React from 'react';
import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { readSession } from '../config/auth';

export default function ProtectedRoute() {
  const location = useLocation();
  const { token, user } = readSession();

  if (!token || !user) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  return <Outlet />;
}
