import React from 'react';
import Navbar from '../../components/Navbar';
import Sidebar from '../../components/Sidebar';
import '../../styles/Tables.css';

const DunningLogs = () => {
  return (
    <div className="dashboard-layout">
      <Navbar />
      <div className="dashboard-content">
        <Sidebar role="CUSTOMER" />
        <main className="main-content">
          <div className="page-header">
            <h1 className="page-title">Dunning Logs</h1>
            <p className="page-subtitle">View your payment reminder history</p>
          </div>
          
          <div className="empty-state">
            <div className="empty-icon">📋</div>
            <h3>No Dunning Logs</h3>
            <p>Your dunning activity will appear here</p>
          </div>
        </main>
      </div>
    </div>
  );
};

export default DunningLogs;