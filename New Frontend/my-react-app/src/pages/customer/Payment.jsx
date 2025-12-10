import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useToast } from '../../context/ToastContext';
import Navbar from '../../components/Navbar';
import Sidebar from '../../components/Sidebar';
import { getBillById } from '../../api/billApi';
import { makePayment } from '../../api/paymentApi';
import '../../styles/Payment.css';

const Payment = () => {
  const { billId } = useParams();
  const navigate = useNavigate();
  const { showToast } = useToast();
  const [bill, setBill] = useState(null);
  const [loading, setLoading] = useState(true);
  const [processing, setProcessing] = useState(false);

  useEffect(() => {
    fetchBill();
  }, [billId]);

  const fetchBill = async () => {
    try {
      const data = await getBillById(parseInt(billId));
      setBill(data);
    } catch (error) {
      console.error('Error fetching bill:', error);
      showToast('Failed to load bill details', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handlePayment = async () => {
    if (!bill) return;

    setProcessing(true);
    try {
      await makePayment(bill.billId, bill.amount);
      showToast('Payment successful! Your connection is now active.', 'success');
      setTimeout(() => {
        navigate('/customer');
      }, 1500);
    } catch (error) {
      showToast('Payment failed: ' + (error.response?.data || error.message), 'error');
    } finally {
      setProcessing(false);
    }
  };

  if (loading) {
    return (
      <div className="dashboard-layout">
        <Navbar />
        <div className="dashboard-content">
          <Sidebar role="CUSTOMER" />
          <main className="main-content">
            <div className="loading-container">
              <div className="loader"></div>
            </div>
          </main>
        </div>
      </div>
    );
  }

  if (!bill) {
    return (
      <div className="dashboard-layout">
        <Navbar />
        <div className="dashboard-content">
          <Sidebar role="CUSTOMER" />
          <main className="main-content">
            <div className="error-message">Bill not found</div>
          </main>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard-layout">
      <Navbar />
      <div className="dashboard-content">
        <Sidebar role="CUSTOMER" />
        <main className="main-content">
          <div className="payment-container">
            <div className="payment-card">
              <h1 className="payment-title">Payment Details</h1>
              
              <div className="payment-summary">
                <div className="summary-row">
                  <span>Bill ID:</span>
                  <strong>#{bill.billId}</strong>
                </div>
                <div className="summary-row">
                  <span>Connection:</span>
                  <strong>{bill.connection.connectionNumber}</strong>
                </div>
                <div className="summary-row">
                  <span>Plan:</span>
                  <strong>{bill.connection.plan.planName}</strong>
                </div>
                <div className="summary-row">
                  <span>Bill Date:</span>
                  <span>{new Date(bill.billDate).toLocaleDateString()}</span>
                </div>
                <div className="summary-row">
                  <span>Due Date:</span>
                  <span>{new Date(bill.dueDate).toLocaleDateString()}</span>
                </div>
                <div className="summary-divider"></div>
                <div className="summary-row total">
                  <span>Total Amount:</span>
                  <strong>₹{bill.amount.toFixed(2)}</strong>
                </div>
              </div>

              <button 
                className="payment-submit-btn"
                onClick={handlePayment}
                disabled={processing}
              >
                {processing ? 'Processing...' : 'Pay ₹' + bill.amount.toFixed(2)}
              </button>

              <button 
                className="payment-cancel-btn"
                onClick={() => navigate('/customer')}
              >
                Cancel
              </button>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Payment;