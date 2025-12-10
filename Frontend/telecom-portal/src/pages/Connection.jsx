import React, { useEffect, useState } from "react";
import { Loader2 } from "lucide-react";
import { fetchAllPlans, createConnection, generatePrepaidBill } from "../api/PlanApi";
import { useNavigate } from "react-router-dom";
import "../styles/Connection.css";

export default function Connection() {
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [successPlanId, setSuccessPlanId] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchPlans = async () => {
      setLoading(true);
      setError("");
      try {
        const data = await fetchAllPlans();
        setPlans(data);
      } catch {
        setError("Error loading plans. Try again later.");
      } finally {
        setLoading(false);
      }
    };
    fetchPlans();
  }, []);

  const handleSubscribeClick = async (plan) => {
    setLoading(true);
    setError("");
    setSuccessPlanId(null);

    try {
      const connection = await createConnection(plan.planId);
      const connectionId = connection.connectionId;

      if (plan.billingType === "PREPAID") {
        const bill = await generatePrepaidBill(connectionId);
        navigate(`/bills/${bill.billId}`); // ✅ Redirect to bill page
      } else {
        setSuccessPlanId(plan.planId);
      }
    } catch (error) {
      console.error(error);
      setError("Subscription failed. Please try again.");
    } finally {
      setLoading(false);
      setTimeout(() => setSuccessPlanId(null), 4000);
    }
  };

  return (
    <div className="connection-page">
      <header className="connection-header">
        <h1>Available Telecom Plans</h1>
        <p>Choose from prepaid and postpaid plans tailored for you.</p>
      </header>

      {loading && (
        <div className="connection-loader">
          <Loader2 className="spin" /> Loading Plans...
        </div>
      )}
      {error && <div className="connection-alert error">{error}</div>}

      <div className="connection-grid">
        {plans.map((plan) => (
          <div className="plan-card" key={plan.planId}>
            <h3>{plan.planName}</h3>
            <p className="plan-type">{plan.billingType}</p>
            <div className="plan-info">
              <p><strong>Speed:</strong> {plan.speed}</p>
              <p><strong>Validity:</strong> {plan.validityDays} days</p>
              <p><strong>Charge:</strong> ₹{plan.monthlyCharge}/month</p>
            </div>
            <button
              className="subscribe-btn"
              onClick={() => handleSubscribeClick(plan)}
              disabled={loading}
            >
              Subscribe
            </button>
            {successPlanId === plan.planId && (
              <div className="connection-success">
                Connection added successfully!
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
