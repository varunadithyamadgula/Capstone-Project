import React, { useState } from "react";
import { useParams, useSearchParams, useNavigate } from "react-router-dom";
import axios from "axios";
import "../styles/Payment.css";

export default function PaymentPage() {
  const { billId } = useParams();
  const [searchParams] = useSearchParams();
  const amount = searchParams.get("amount");
  const navigate = useNavigate();

  const [status, setStatus] = useState("Pending");
  const [transactionId, setTransactionId] = useState("");
  const [paymentDate, setPaymentDate] = useState("");
  const [showPopup, setShowPopup] = useState(false);

  const handlePayment = async () => {
    try {
      const token = localStorage.getItem("token");

      // 💳 Make payment request
      const response = await axios.post(
        `http://localhost:4444/payments/pay/${billId}`,
        null,
        {
          params: { amountPaid: amount },
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = response.data;

      // ✅ Use response JSON directly
      setTransactionId(data.transactionId || "N/A");
      setPaymentDate(
        data.paymentDate
          ? new Date(data.paymentDate).toLocaleString()
          : new Date().toLocaleString()
      );
      setStatus("Success");
      setShowPopup(true);

      // Auto close popup after 3 seconds and redirect
      setTimeout(() => {
        setShowPopup(false);
        navigate("/connections");
      }, 3000);
    } catch (error) {
      console.error("Payment failed:", error.response?.data || error.message);
      alert("Payment failed — check console for details!");
    }
  };

  return (
    <div className="payment-container">
      <div className="payment-card">
        <h1 className="portal-title">💳 Payment Portal</h1>

        <div className="payment-info">
          <p><strong>Bill ID:</strong> {billId}</p>
          <p><strong>Total Amount:</strong> ₹{amount}</p>
          <p><strong>Status:</strong> {status}</p>
          {transactionId && <p><strong>Transaction ID:</strong> {transactionId}</p>}
          {paymentDate && <p><strong>Payment Date:</strong> {paymentDate}</p>}
        </div>

        <button onClick={handlePayment} className="pay-now-btn">
          Pay Now
        </button>
      </div>

      {showPopup && (
        <div className="popup-overlay">
          <div className="popup-card">
            <h2>✅ Payment Successful!</h2>
            <p>Transaction ID: <strong>{transactionId}</strong></p>
            <p>Thank you for your payment!</p>
          </div>
        </div>
      )}
    </div>
  );
}
