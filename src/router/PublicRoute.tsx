import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '@/hooks';

interface PublicRouteProps {
  children: React.ReactNode;
}

/**
 * Componente que protege rutas públicas (login, register)
 * Redirige a /dashboard si el usuario ya está autenticado
 */
export const PublicRoute: React.FC<PublicRouteProps> = ({ children }) => {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Cargando...</p>
      </div>
    );
  }

  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  return <>{children}</>;
};
