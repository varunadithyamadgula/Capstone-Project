import React, { useState, useEffect } from 'react';
import Navbar from '../../components/Navbar';
import Sidebar from '../../components/Sidebar';
import ConfirmationModal from '../../components/ConfirmationModal';
import { useToast } from '../../context/ToastContext';

import { getAllConnections, deleteConnection } from '../../api/connectionApi';
import { runDunning } from '../../api/dunningApi'; // ✅ NEW IMPORT

import '../../styles/Tables.css';

const Connections = () => {
  const [connections, setConnections] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleteModal, setDeleteModal] = useState({ isOpen: false, connectionId: null, connectionNumber: '' });

  const { showToast } = useToast();

  useEffect(() => {
    fetchConnections();
  }, []);

  const fetchConnections = async () => {
    try {
      const data = await getAllConnections();
      setConnections(data);
    } catch (error) {
      console.error('Error fetching connections:', error);
      showToast('Failed to load connections', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteClick = (connection) => {
    setDeleteModal({
      isOpen: true,
      connectionId: connection.connectionId,
      connectionNumber: connection.connectionNumber
    });
  };

  const handleDeleteConfirm = async () => {
    try {
      await deleteConnection(deleteModal.connectionId);
      showToast(`Connection "${deleteModal.connectionNumber}" deleted successfully`, 'success');
      fetchConnections();
    } catch (error) {
      console.error('Delete error:', error);
      const errorMessage = error.response?.data?.message || 'Failed to delete connection';
      showToast(errorMessage, 'error');
    } finally {
      setDeleteModal({ isOpen: false, connectionId: null, connectionNumber: '' });
    }
  };

  // MANUAL DUNNING BUTTON LOGIC
  const handleRunDunning = async () => {
    try {
      const msg = await runDunning();
      showToast(msg, 'success');
      fetchConnections(); // Refresh connection statuses
    } catch (error) {
      console.error('Dunning run failed:', error);
      showToast('Failed to run dunning process', 'error');
    }
  };

  return (
    <div className="dashboard-layout">
      <Navbar />
      <div className="dashboard-content">
        <Sidebar role="ADMIN" />
        <main className="main-content">

          <div className="page-header">
            <h1 className="page-title">All Connections</h1>
            <p className="page-subtitle">Monitor and manage network connections</p>

            {/* ✅ ADD RUN DUNNING BUTTON */}
            <button className="btn-primary" onClick={handleRunDunning}>
              Run Dunning
            </button>
          </div>

          {loading ? (
            <div className="loading-container">
              <div className="loader"></div>
            </div>
          ) : (
            <div className="table-container">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Connection ID</th>
                    <th>Connection Number</th>
                    <th>Customer Name</th>
                    <th>Plan</th>
                    <th>Status</th>
                    <th>Outstanding</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {connections.map((conn) => (
                    <tr key={conn.connectionId}>
                      <td>{conn.connectionId}</td>
                      <td>{conn.connectionNumber}</td>
                      <td>{conn.customer?.name}</td>
                      <td>{conn.plan?.planName}</td>

                      <td>
                        <span className="badge active">{conn.status}</span>
                      </td>

                      <td>₹{conn.outstandingAmount}</td>
                      <td>
                        <button className="btn-delete" onClick={() => handleDeleteClick(conn)}>
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </main>
      </div>

      <ConfirmationModal
        isOpen={deleteModal.isOpen}
        onClose={() => setDeleteModal({ isOpen: false, connectionId: null, connectionNumber: '' })}
        onConfirm={handleDeleteConfirm}
        title="Delete Connection"
        message={`Are you sure you want to delete connection "${deleteModal.connectionNumber}"? This action cannot be undone.`}
      />
    </div>
  );
};

export default Connections;
