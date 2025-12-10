import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Navbar from '../../components/Navbar';
import Sidebar from '../../components/Sidebar';
import { getAllBills } from '../../api/billApi';
import { getConnectionById } from '../../api/connectionApi';
import '../../styles/Bills.css';

const Bills = () => {
  const { connectionId } = useParams();
  const navigate = useNavigate();
  const [bills, setBills] = useState([]);
  const [connection, setConnection] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, [connectionId]);

  const fetchData = async () => {
    try {
      const [allBills, connData] = await Promise.all([
        getAllBills(),
        getConnectionById(parseInt(connectionId))
      ]);

      // ✅ Prevent crash when bill.connection is null
      const connectionBills = allBills.filter(
        bill =>
          bill.connection &&
          bill.connection.connectionId === parseInt(connectionId)
      );

      setBills(connectionBills);
      setConnection(connData);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handlePayNow = (billId) => {
    navigate(`/customer/payment/${billId}`);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'PAID': return '#10b981';
      case 'GENERATED': return '#3b82f6';
      case 'DUE': return '#f59e0b';
      case 'OVERDUE': return '#ef4444';
      default: return '#6b7280';
    }
  };

  return (
    <div className="dashboard-layout">
      <Navbar />
      <div className="dashboard-content">
        <Sidebar role="CUSTOMER" />
        <main className="main-content">
          <div className="page-header">
            <h1 className="page-title">Bills</h1>
            {connection && (
              <p className="page-subtitle">Connection: {connection.connectionNumber}</p>
            )}
          </div>

          {loading ? (
            <div className="loading-container">
              <div className="loader"></div>
            </div>
          ) : bills.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">📄</div>
              <h3>No Bills Found</h3>
              <p>Bills will appear here once generated</p>
            </div>
          ) : (
            <div className="bills-grid">
              {bills.map((bill) => (
                <div key={bill.billId} className="bill-card">
                  <div className="bill-header">
                    <h3>Bill #{bill.billId}</h3>
                    <span 
                      className="bill-status-badge"
                      style={{ backgroundColor: getStatusColor(bill.status) }}
                    >
                      {bill.status}
                    </span>
                  </div>
                  
                  <div className="bill-details">
                    <div className="bill-detail-row">
                      <span>Amount:</span>
                      <strong>₹{bill.amount.toFixed(2)}</strong>
                    </div>
                    <div className="bill-detail-row">
                      <span>Amount Paid:</span>
                      <strong>₹{bill.amountPaid.toFixed(2)}</strong>
                    </div>
                    <div className="bill-detail-row">
                      <span>Bill Date:</span>
                      <span>{new Date(bill.billDate).toLocaleDateString()}</span>
                    </div>
                    <div className="bill-detail-row">
                      <span>Due Date:</span>
                      <span>{new Date(bill.dueDate).toLocaleDateString()}</span>
                    </div>
                  </div>

                  {!bill.fullyPaid && (
                    <button 
                      className="pay-bill-btn"
                      onClick={() => handlePayNow(bill.billId)}
                    >
                      Pay Now
                    </button>
                  )}
                </div>
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default Bills;
