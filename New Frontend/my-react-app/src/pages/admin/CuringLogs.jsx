import React, { useState, useEffect } from 'react';
import Navbar from '../../components/Navbar';
import Sidebar from '../../components/Sidebar';
import { getAllCuringLogs } from '../../api/curingApi';
import '../../styles/Tables.css';

const CuringLogs = () => {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchLogs();
  }, []);

  const fetchLogs = async () => {
    try {
      const data = await getAllCuringLogs();
      setLogs(data);
    } catch (error) {
      console.error('Error fetching curing logs:', error);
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
          <div className="page-header">
            <h1 className="page-title">Curing Logs</h1>
            <p className="page-subtitle">Service restoration activity</p>
          </div>

          {loading ? (
            <div className="loading-container">
              <div className="loader"></div>
            </div>
          ) : logs.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">🔧</div>
              <h3>No Curing Logs</h3>
              <p>Curing activity will appear here</p>
            </div>
          ) : (
            <div className="table-container">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Log ID</th>
                    <th>Connection</th>
                    <th>Start Date</th>
                    <th>End Date</th>
                    <th>Amount Recovered</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {logs.map((log) => (
                    <tr key={log.curingLogId}>
                      <td>{log.curingLogId}</td>
                      <td>{log.connection?.connectionNumber}</td>
                      <td>{new Date(log.curingStartDate).toLocaleString()}</td>
                      <td>{log.curingEndDate ? new Date(log.curingEndDate).toLocaleString() : '-'}</td>
                      <td>₹{log.amountRecovered}</td>
                      <td><span className="badge active">{log.status}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default CuringLogs;
