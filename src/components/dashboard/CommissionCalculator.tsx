import React, { useState } from 'react';
import { Calculator } from 'lucide-react';
import './CommissionCalculator.css';

const tiers = [
  { id: 'monthly', name: 'Monthly', price: 50, commission: 10 },
  { id: 'quarterly', name: 'Quarterly', price: 130, commission: 25 },
  { id: 'half-year', name: 'Half-Year', price: 240, commission: 50 },
  { id: 'yearly', name: 'Yearly', price: 450, commission: 100 },
];

const CommissionCalculator: React.FC = () => {
  const [selectedTier, setSelectedTier] = useState(tiers[0].id);
  const [referrals, setReferrals] = useState(10);

  const currentTier = tiers.find(t => t.id === selectedTier) || tiers[0];
  const potentialEarnings = currentTier.commission * referrals;

  return (
    <div className="dashboard-widget no-bg calculator-widget">
      <div className="widget-title">
        <Calculator className="widget-icon" />
        Commission Calculator
      </div>
      
      <div className="tiers-grid">
        {tiers.map((tier) => (
          <button
            key={tier.id}
            className={`tier-card ${selectedTier === tier.id ? 'active' : ''}`}
            onClick={() => setSelectedTier(tier.id)}
          >
            <div className="tier-name">{tier.name}</div>
            <div className="tier-price">GHC {tier.price}</div>
            <div className="tier-commission">Earn GHC {tier.commission}</div>
          </button>
        ))}
      </div>

      <div className="slider-section">
        <div className="slider-header">
          <label htmlFor="referrals-slider">Referrals</label>
          <span className="slider-value">{referrals}</span>
        </div>
        <input
          id="referrals-slider"
          type="range"
          min="1"
          max="100"
          value={referrals}
          onChange={(e) => setReferrals(parseInt(e.target.value))}
          className="range-slider"
          style={{ '--progress': `${(referrals - 1) / 99 * 100}%` } as React.CSSProperties}
        />
      </div>

      <div className="potential-earnings">
        <span className="earnings-label">Potential Earnings</span>
        <span className="earnings-total">GHC {potentialEarnings.toFixed(2)}</span>
      </div>
    </div>
  );
};

export default CommissionCalculator;
