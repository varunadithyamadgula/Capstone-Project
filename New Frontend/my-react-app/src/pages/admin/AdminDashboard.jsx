import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import Navbar from '../../components/Navbar';
import Sidebar from '../../components/Sidebar';
import { getAllCustomers } from '../../api/customerApi';
import { getAllConnections } from '../../api/connectionApi';
import { getAllBills } from '../../api/billApi';
import '../../styles/Dashboard.css';

const AdminDashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState({
    totalCustomers: 0,
    totalConnections: 0,
    activeBills: 0,
    revenue: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const [customers, connections, bills] = await Promise.all([
        getAllCustomers(),
        getAllConnections(),
        getAllBills()
      ]);

      const revenue = bills
        .filter(b => b.fullyPaid)
        .reduce((sum, b) => sum + b.amount, 0);

      setStats({
        totalCustomers: customers.length,
        totalConnections: connections.length,
        activeBills: bills.filter(b => !b.fullyPaid).length,
        revenue: revenue
      });
    } catch (error) {
      console.error('Error fetching stats:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="dashboard-layout">
      <Navbar />
      <div className="dashboard-content">
        <Sidebar role="ADMIN" />
        <main className="main-content">
          <div className="dashboard-header">
            <div>
              <h1 className="dashboard-title">Admin Dashboard</h1>
              <p className="dashboard-subtitle">Overview of telecom operations</p>
            </div>
          </div>

          {loading ? (
            <div className="loading-container">
              <div className="loader"></div>
            </div>
          ) : (
            <div className="stats-grid">
              <div className="stat-card">
                <div className="stat-icon" style={{background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'}}>
                  👥
                </div>
                <div className="stat-content">
                  <h3 className="stat-value">{stats.totalCustomers}</h3>
                  <p className="stat-label">Total Customers</p>
                </div>
              </div>

              <div className="stat-card">
                <div className="stat-icon" style={{background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)'}}>
                  🔗
                </div>
                <div className="stat-content">
                  <h3 className="stat-value">{stats.totalConnections}</h3>
                  <p className="stat-label">Total Connections</p>
                </div>
              </div>

              <div className="stat-card">
                <div className="stat-icon" style={{background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)'}}>
                  📄
                </div>
                <div className="stat-content">
                  <h3 className="stat-value">{stats.activeBills}</h3>
                  <p className="stat-label">Pending Bills</p>
                </div>
              </div>

              <div className="stat-card">
                <div className="stat-icon" style={{background: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)'}}>
                  💰
                </div>
                <div className="stat-content">
                  <h3 className="stat-value">₹{stats.revenue.toFixed(2)}</h3>
                  <p className="stat-label">Total Revenue</p>
                </div>
              </div>
            </div>
          )}

          <div className="info-section" style={{marginTop: '2rem'}}>
            <div className="info-card">
              <h3 className="info-card-title">Admin Portal Overview</h3>
              <p className="info-card-text">
                Welcome to the admin dashboard. Here you can manage all customers, view and edit dunning rules,
                monitor connections, and track dunning and curing logs. Use the sidebar to navigate to different
                sections of the admin portal.
              </p>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default AdminDashboard;
