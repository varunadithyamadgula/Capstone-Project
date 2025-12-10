import React, { useEffect, useState } from 'react';
import Navbar from '../../components/Navbar';
import Sidebar from '../../components/Sidebar';
import { getDunningLogs } from '../../api/dunningApi';

const DunningLogsAdmin = () => {
  const [logs, setLogs] = useState([]);

  useEffect(() => {
    getDunningLogs().then(setLogs);
  }, []);

  return (
    <div className="dashboard-layout">
      <Navbar />
      <div className="dashboard-content">
        <Sidebar role="ADMIN" />
        <main className="main-content">
          <h1>Dunning Logs</h1>
          <table className="data-table">
            <thead>
              <tr><th>Connection</th><th>Days Overdue</th><th>Action</th><th>Time</th></tr>
            </thead>
            <tbody>
              {logs.map(log => (
                <tr key={log.logId}>
                  <td>{log.connection.connectionNumber}</td>
                  <td>{log.overdueDays}</td>
                  <td>{log.actionTaken}</td>
                  <td>{log.timestamp}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </main>
      </div>
    </div>
  );
};

export default DunningLogsAdmin;
