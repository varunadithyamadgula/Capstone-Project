import React from 'react';
import '../styles/Dashboard.css';

const ConnectionCard = ({ connection, onUnsubscribe }) => {
  const getStatusColor = (status) => {
    switch (status) {
      case 'ACTIVE': return '#10b981';
      case 'THROTTLED': return '#f59e0b';
      case 'BARRED': return '#ef4444';
      case 'DISCONNECTED': return '#6b7280';
      default: return '#6b7280';
    }
  };

  return (
    <div className="connection-card">
      <div className="connection-header">
        <div>
          <h3 className="connection-number">{connection.connectionNumber}</h3>
          <p className="connection-plan">{connection.plan?.planName}</p>
        </div>
        <span 
          className="connection-status-badge"
          style={{ backgroundColor: getStatusColor(connection.status) }}
        >
          {connection.status}
        </span>
      </div>
      
      <div className="connection-details">
        <div className="connection-detail-item">
          <span className="detail-label">Plan Type:</span>
          <span className="detail-value">{connection.plan?.billingType}</span>
        </div>
        <div className="connection-detail-item">
          <span className="detail-label">Monthly Charge:</span>
          <span className="detail-value">₹{connection.plan?.monthlyCharge}</span>
        </div>
        <div className="connection-detail-item">
          <span className="detail-label">Data/Day:</span>
          <span className="detail-value">{connection.plan?.dataPerDay} GB</span>
        </div>
        <div className="connection-detail-item">
          <span className="detail-label">Speed:</span>
          <span className="detail-value">{connection.plan?.speed}</span>
        </div>
        <div className="connection-detail-item">
          <span className="detail-label">Activated On:</span>
          <span className="detail-value">
            {new Date(connection.activationDate).toLocaleDateString()}
          </span>
        </div>
        {connection.outstandingAmount > 0 && (
          <div className="connection-detail-item outstanding">
            <span className="detail-label">Outstanding:</span>
            <span className="detail-value">₹{connection.outstandingAmount}</span>
          </div>
        )}
      </div>

      {connection.status !== 'UNSUBSCRIBED' && (
        <button 
          className="unsubscribe-btn"
          onClick={() => onUnsubscribe(connection.connectionId)}
        >
          Unsubscribe
        </button>
      )}
    </div>
  );
};

export default ConnectionCard;
