import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import Navbar from '../../components/Navbar';
import Sidebar from '../../components/Sidebar';
import PlanCard from '../../components/PlanCard';
import { getAllPlans } from '../../api/planApi';
import { createConnection } from '../../api/connectionApi';
import { generatePrepaidBill } from '../../api/billApi';
import '../../styles/Plans.css';

const AddConnection = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const { showToast } = useToast();
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPlans();
  }, []);

  const fetchPlans = async () => {
    try {
      const data = await getAllPlans();
      setPlans(data);
    } catch (error) {
      console.error('Error fetching plans:', error);
      showToast('Failed to load plans', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleSubscribe = async (plan) => {
  if (!user.id) {
    showToast('Customer ID not found. Please login again.', 'error');
    navigate('/login');
    return;
  }

  try {
    setLoading(true);
    console.log('Creating connection for customer ID:', user.id, 'Plan ID:', plan.planId);
    
    const connection = await createConnection(user.id, plan.planId);
    console.log('Connection created:', connection);
    
    if (plan.billingType === 'PREPAID') {
      await generatePrepaidBill(connection.connectionId); // ✅ ensure bill exists before navigation
      showToast('Connection created! Please pay the bill to activate.', 'success');
      navigate(`/customer/bills/${connection.connectionId}`);
    } else {
      showToast('Postpaid connection activated successfully!', 'success');
      navigate('/customer');
    }
  } catch (error) {
    console.error('Connection creation error:', error);
    showToast('Failed to create connection: ' + (error.response?.data || error.message), 'error');
  } finally {
    setLoading(false);
  }
};


  return (
    <div className="dashboard-layout">
      <Navbar />
      <div className="dashboard-content">
        <Sidebar role="CUSTOMER" />
        <main className="main-content">
          <div className="page-header">
            <h1 className="page-title">Choose Your Plan</h1>
            <p className="page-subtitle">Select a plan that best fits your needs</p>
          </div>

          {loading ? (
            <div className="loading-container">
              <div className="loader"></div>
            </div>
          ) : (
            <div className="plans-grid">
              {plans.map((plan) => (
                <PlanCard
                  key={plan.planId}
                  plan={plan}
                  onSubscribe={handleSubscribe}
                />
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default AddConnection;