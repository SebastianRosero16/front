import React from 'react';
import { useAuth } from '@/hooks';
import { Card } from '@/components';
import './DashboardPage.css';

export const DashboardPage: React.FC = () => {
  const { user } = useAuth();

  return (
    <div className="dashboard-page">
      <div className="dashboard-container">
        <div className="dashboard-header">
          <h1 className="dashboard-title">
            Bienvenido, {user?.firstName || user?.username}! 👋
          </h1>
          <p className="dashboard-subtitle">
            Panel de control de Agrigo
          </p>
        </div>

        <div className="dashboard-grid">
          <Card title="Estadísticas">
            <div className="stat-item">
              <span className="stat-label">Pedidos totales</span>
              <span className="stat-value">12</span>
            </div>
            <div className="stat-item">
              <span className="stat-label">Productos</span>
              <span className="stat-value">45</span>
            </div>
            <div className="stat-item">
              <span className="stat-label">Ventas del mes</span>
              <span className="stat-value">$2,450</span>
            </div>
          </Card>

          <Card title="Perfil de Usuario">
            <div className="profile-info">
              <div className="profile-item">
                <strong>Nombre:</strong> {user?.firstName} {user?.lastName}
              </div>
              <div className="profile-item">
                <strong>Usuario:</strong> {user?.username}
              </div>
              <div className="profile-item">
                <strong>Email:</strong> {user?.email}
              </div>
              <div className="profile-item">
                <strong>Rol:</strong> {user?.role}
              </div>
            </div>
          </Card>

          <Card title="Acciones Rápidas">
            <div className="quick-actions">
              <button className="action-btn">
                📦 Nuevo Pedido
              </button>
              <button className="action-btn">
                🛒 Ver Productos
              </button>
              <button className="action-btn">
                📊 Ver Reportes
              </button>
              <button className="action-btn">
                👥 Gestionar Clientes
              </button>
            </div>
          </Card>

          <Card title="Actividad Reciente">
            <div className="activity-list">
              <div className="activity-item">
                <span className="activity-icon">✅</span>
                <div className="activity-content">
                  <p className="activity-title">Pedido #1234 completado</p>
                  <p className="activity-time">Hace 2 horas</p>
                </div>
              </div>
              <div className="activity-item">
                <span className="activity-icon">📦</span>
                <div className="activity-content">
                  <p className="activity-title">Nuevo pedido recibido</p>
                  <p className="activity-time">Hace 5 horas</p>
                </div>
              </div>
              <div className="activity-item">
                <span className="activity-icon">💰</span>
                <div className="activity-content">
                  <p className="activity-title">Pago procesado</p>
                  <p className="activity-time">Hace 1 día</p>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};
