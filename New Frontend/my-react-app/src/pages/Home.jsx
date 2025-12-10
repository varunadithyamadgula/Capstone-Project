import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import '../styles/Home.css';

const Home = () => {
  const navigate = useNavigate();
  const { user } = useAuth();

  React.useEffect(() => {
    if (user) {
      if (user.role === 'ADMIN') {
        navigate('/admin');
      } else if (user.role === 'CUSTOMER') {
        navigate('/customer');
      }
    }
  }, [user, navigate]);

  return (
    <div className="home-container">
      <nav className="home-navbar">
        <div className="home-nav-content">
          <h2 className="home-logo">📡 TelecomPortal</h2>
          <button className="home-login-btn" onClick={() => navigate('/login')}>
            Login
          </button>
        </div>
      </nav>

      <div className="home-hero">
        <div className="home-hero-content">
          <h1 className="home-hero-title">
            Welcome to Telecom
            <span className="gradient-text"> Dunning & Curing Portal</span>
          </h1>
          <p className="home-hero-subtitle">
            Streamline your telecom operations with our advanced dunning and curing management system. 
            Efficiently manage customer connections, billing, and payment recovery processes.
          </p>
          <div className="home-hero-buttons">
            <button className="btn-primary" onClick={() => navigate('/login')}>
              Get Started
            </button>
            <button className="btn-secondary" onClick={() => navigate('/register')}>
              Sign Up
            </button>
          </div>
        </div>
        
        <div className="home-hero-image">
          <div className="floating-card card-1">
            <div className="card-icon">📊</div>
            <div>
              <h4>Smart Analytics</h4>
              <p>Track and analyze billing patterns</p>
            </div>
          </div>
          <div className="floating-card card-2">
            <div className="card-icon">⚡</div>
            <div>
              <h4>Real-time Updates</h4>
              <p>Instant notifications and alerts</p>
            </div>
          </div>
          <div className="floating-card card-3">
            <div className="card-icon">🔒</div>
            <div>
              <h4>Secure Platform</h4>
              <p>Enterprise-grade security</p>
            </div>
          </div>
        </div>
      </div>

      <div className="home-features">
        <div className="container">
          <h2 className="section-title">Why Choose Us?</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">💳</div>
              <h3>Flexible Billing</h3>
              <p>Support for both prepaid and postpaid plans with automatic bill generation</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🔔</div>
              <h3>Smart Notifications</h3>
              <p>Multi-channel notifications via SMS, Email, and App</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">⚙️</div>
              <h3>Automated Dunning</h3>
              <p>Intelligent dunning rules for payment recovery</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🔄</div>
              <h3>Curing Process</h3>
              <p>Automated service restoration after payment</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">📈</div>
              <h3>Detailed Reports</h3>
              <p>Comprehensive logs and analytics</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">👥</div>
              <h3>User Management</h3>
              <p>Separate portals for customers and admins</p>
            </div>
          </div>
        </div>
      </div>

      <footer className="home-footer">
        <p>&copy; 2025 Telecom Portal. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default Home;
