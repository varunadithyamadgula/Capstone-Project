import React from 'react';
import '../styles/Plans.css';

const PlanCard = ({ plan, onSubscribe }) => {
  return (
    <div className={`plan-card ${plan.billingType === 'PREPAID' ? 'prepaid' : 'postpaid'}`}>
      <div className="plan-badge">{plan.billingType}</div>
      <h3 className="plan-name">{plan.planName}</h3>
      <div className="plan-price">
        <span className="currency">₹</span>
        <span className="amount">{plan.monthlyCharge}</span>
        <span className="period">/{plan.validityDays} days</span>
      </div>
      <div className="plan-features">
        <div className="plan-feature">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="#10b981">
            <path d="M10 2a8 8 0 100 16 8 8 0 000-16zm3.707 6.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"/>
          </svg>
          <span>{plan.dataPerDay} GB/day</span>
        </div>
        <div className="plan-feature">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="#10b981">
            <path d="M10 2a8 8 0 100 16 8 8 0 000-16zm3.707 6.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"/>
          </svg>
          <span>{plan.speed} Speed</span>
        </div>
        <div className="plan-feature">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="#10b981">
            <path d="M10 2a8 8 0 100 16 8 8 0 000-16zm3.707 6.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"/>
          </svg>
          <span>Validity: {plan.validityDays} days</span>
        </div>
      </div>
      <button className="plan-subscribe-btn" onClick={() => onSubscribe(plan)}>
        Subscribe Now
      </button>
    </div>
  );
};

export default PlanCard;
