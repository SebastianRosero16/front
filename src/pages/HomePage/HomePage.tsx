import React from 'react';
import { Link } from 'react-router-dom';
import './HomePage.css';

export const HomePage: React.FC = () => {
  return (
    <div className="home-page">
      <section className="hero">
        <div className="hero-content">
          <h1 className="hero-title">
            🌾 Bienvenido a Agrigo
          </h1>
          <p className="hero-subtitle">
            La plataforma líder para comercio agrícola
          </p>
          <p className="hero-description">
            Conectamos productores y compradores para facilitar el comercio de productos agrícolas
            de manera eficiente y transparente.
          </p>
          <div className="hero-actions">
            <Link to="/register" className="btn-primary-large">
              Comenzar Ahora
            </Link>
            <Link to="/login" className="btn-secondary-large">
              Iniciar Sesión
            </Link>
          </div>
        </div>
      </section>

      <section className="features">
        <div className="features-container">
          <h2 className="section-title">¿Por qué elegir Agrigo?</h2>
          
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">🚀</div>
              <h3 className="feature-title">Rápido y Eficiente</h3>
              <p className="feature-description">
                Procesa pedidos y transacciones en tiempo real
              </p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">🔒</div>
              <h3 className="feature-title">Seguro</h3>
              <p className="feature-description">
                Tus datos y transacciones están protegidos con la mejor tecnología
              </p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">📊</div>
              <h3 className="feature-title">Análisis</h3>
              <p className="feature-description">
                Obtén insights valiosos sobre tu negocio
              </p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">🌍</div>
              <h3 className="feature-title">Alcance Nacional</h3>
              <p className="feature-description">
                Conecta con productores y compradores de todo el país
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
