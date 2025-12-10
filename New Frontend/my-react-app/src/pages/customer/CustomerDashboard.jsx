import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import Navbar from '../../components/Navbar';
import Sidebar from '../../components/Sidebar';
import NotificationIcon from '../../components/NotificationIcon';
import ConnectionCard from '../../components/ConnectionCard';
import ConfirmationModal from '../../components/ConfirmationModal';
import { getConnectionsByCustomer, unsubscribeConnection } from '../../api/connectionApi';
import '../../styles/Dashboard.css';

const CustomerDashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const { showToast } = useToast();
  const [connections, setConnections] = useState([]);
  const [loading, setLoading] = useState(true);
  const [unsubModal, setUnsubModal] = useState({ isOpen: false, connectionId: null, connectionNumber: '' });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      console.log('Fetching connections for customer ID:', user.id);
      
      if (!user.id) {
        console.error('No customer ID found in user object');
        setLoading(false);
        return;
      }

      const connectionsData = await getConnectionsByCustomer(user.id);
      console.log('Connections fetched:', connectionsData);
      setConnections(connectionsData);
    } catch (error) {
      console.error('Error fetching data:', error);
      showToast('Failed to load connections. Please try logging in again.', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleUnsubscribeClick = (connection) => {
    setUnsubModal({
      isOpen: true,
      connectionId: connection.connectionId,
      connectionNumber: connection.connectionNumber
    });
  };

  const handleUnsubscribeConfirm = async () => {
    try {
      await unsubscribeConnection(unsubModal.connectionId);
      showToast(`Connection "${unsubModal.connectionNumber}" unsubscribed successfully`, 'success');
      fetchData();
    } catch (error) {
      console.error('Unsubscribe error:', error);
      showToast('Failed to unsubscribe connection: ' + (error.response?.data || error.message), 'error');
    } finally {
      setUnsubModal({ isOpen: false, connectionId: null, connectionNumber: '' });
    }
  };

  return (
    <div className="dashboard-layout">
      <Navbar />
      <div className="dashboard-content">
        <Sidebar role="CUSTOMER" />
        <main className="main-content">
          <div className="dashboard-header">
            <div>
              <h1 className="dashboard-title">Welcome, {user.name}! 👋</h1>
              <p className="dashboard-subtitle">Manage your telecom connections and services</p>
            </div>
            <NotificationIcon />
          </div>

          <div className="info-section">
            <div className="info-card">
              <h3 className="info-card-title">About This Portal</h3>
              <p className="info-card-text">
                This portal helps you manage your telecom services efficiently. You can add new connections,
                view your bills, make payments, and track your service status. Our automated dunning system
                ensures smooth payment processing and service continuity.
              </p>
            </div>
          </div>

          <div className="connections-section">
            <div className="section-header">
              <h2 className="section-title">Your Connections</h2>
              <button 
                className="add-connection-btn"
                onClick={() => navigate('/customer/add-connection')}
              >
                + Add New Connection
              </button>
            </div>

            {loading ? (
              <div className="loading-container">
                <div className="loader"></div>
              </div>
            ) : connections.length === 0 ? (
              <div className="empty-state">
                <div className="empty-icon">📱</div>
                <h3>No Connections Yet</h3>
                <p>Get started by adding your first connection</p>
                <button 
                  className="btn-primary"
                  onClick={() => navigate('/customer/add-connection')}
                >
                  Add Connection
                </button>
              </div>
            ) : (
              <div className="connections-grid">
                {connections.map((connection) => (
                  <ConnectionCard
                    key={connection.connectionId}
                    connection={connection}
                    onUnsubscribe={() => handleUnsubscribeClick(connection)}
                  />
                ))}
              </div>
            )}
          </div>
        </main>
      </div>

      <ConfirmationModal
        isOpen={unsubModal.isOpen}
        onClose={() => setUnsubModal({ isOpen: false, connectionId: null, connectionNumber: '' })}
        onConfirm={handleUnsubscribeConfirm}
        title="Unsubscribe Connection"
        message={`Are you sure you want to unsubscribe connection "${unsubModal.connectionNumber}"? You will lose access to this service.`}
      />
    </div>
  );
};

export default CustomerDashboard;