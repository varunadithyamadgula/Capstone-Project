import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { Loader2 } from "lucide-react";
import "../styles/BillPage.css";

export default function BillsPage() {
  const { billId } = useParams();
  const navigate = useNavigate();
  const [bill, setBill] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchBill = async () => {
      try {
        const res = await axios.get(`http://localhost:4444/bills/${billId}`);
        setBill(res.data);
      } catch {
        setError("Failed to fetch bill details");
      } finally {
        setLoading(false);
      }
    };
    fetchBill();
  }, [billId]);

  const handlePayNow = () => {
    navigate(`/payments/pay/${billId}?amount=${bill.amount}`);
  };

  if (loading) return <div className="bill-loader"><Loader2 className="spin" /> Loading Bill...</div>;
  if (error) return <div className="bill-error">{error}</div>;

  return (
    <div className="bill-page">
      <h2>Prepaid Bill</h2>
      <div className="bill-details">
        <p><strong>Bill ID:</strong> {bill.billId}</p>
        <p><strong>Amount:</strong> ₹{bill.amount}</p>
        <p><strong>Due Date:</strong> {bill.dueDate}</p>
        <p><strong>Status:</strong> {bill.status}</p>
      </div>
      <button className="pay-now-btn" onClick={handlePayNow}>Pay Now</button>
    </div>
  );
}
