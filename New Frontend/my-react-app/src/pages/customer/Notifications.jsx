import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import Navbar from '../../components/Navbar';
import Sidebar from '../../components/Sidebar';
import { getAllNotifications } from '../../api/notificationApi';
import '../../styles/Tables.css';

const Notifications = () => {
  const { user } = useAuth();
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchNotifications();
  }, []);

  const fetchNotifications = async () => {
    try {
      const data = await getAllNotifications();
      const userNotifications = data.filter(n => n.customer.id === user.id);
      setNotifications(userNotifications);
    } catch (error) {
      console.error('Error fetching notifications:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="dashboard-layout">
      <Navbar />
      <div className="dashboard-content">
        <Sidebar role="CUSTOMER" />
        <main className="main-content">
          <div className="page-header">
            <h1 className="page-title">Notifications</h1>
            <p className="page-subtitle">All your notifications in one place</p>
          </div>

          {loading ? (
            <div className="loading-container">
              <div className="loader"></div>
            </div>
          ) : notifications.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">🔔</div>
              <h3>No Notifications</h3>
              <p>You're all caught up!</p>
            </div>
          ) : (
            <div className="notifications-list">
              {notifications.map((notification) => (
                <div key={notification.notificationId} className="notification-item">
                  <div className="notification-icon">
                    {notification.channel === 'EMAIL' ? '📧' : 
                     notification.channel === 'SMS' ? '📱' : '📲'}
                  </div>
                  <div className="notification-content">
                    <p className="notification-message">{notification.message}</p>
                    <div className="notification-meta">
                      <span className="notification-channel">{notification.channel}</span>
                      <span className="notification-time">
                        {new Date(notification.sentAt).toLocaleString()}
                      </span>
                    </div>
                  </div>
                  <div className={`notification-status ${notification.success ? 'success' : 'failed'}`}>
                    {notification.success ? '✓' : '✗'}
                  </div>
                </div>
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default Notifications;