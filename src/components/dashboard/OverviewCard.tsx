import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Wallet, Calculator, Link as LinkIcon, FileText, Eye, EyeOff } from 'lucide-react';
import './OverviewCard.css';

const OverviewCard: React.FC = () => {
  const [showBalance, setShowBalance] = useState(true);
  const balance = 1250.50;
  const affiliateId = 'AFF-2026-0892';

  const formatCurrency = (amount: number) => {
    return `GHC ${amount.toFixed(2)}`;
  };

  const actionButtons = [
    { id: 'withdraw', label: 'Withdraw', icon: <Wallet size={20} /> },
    { id: 'calculator', label: 'Calculator', icon: <Calculator size={20} /> },
    { id: 'link', label: 'Generate Link', icon: <LinkIcon size={20} /> },
    { id: 'statements', label: 'Statements', icon: <FileText size={20} /> },
  ];

  return (
    <div className="dashboard-widget no-bg overview-card">
      <div className="overview-header">
        <div className="balance-section">
          <span className="balance-label">Total Earnings</span>
          <div className="balance-amount-wrapper">
            <h2 className="balance-amount">
              {showBalance ? formatCurrency(balance) : 'GHC ******'}
            </h2>
            <button 
              className="toggle-balance-btn"
              onClick={() => setShowBalance(!showBalance)}
              aria-label="Toggle balance visibility"
            >
              {showBalance ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
        </div>
        <div className="affiliate-id-badge">
          <span>ID: {affiliateId}</span>
        </div>
      </div>

      <div className="quick-actions-grid">
        {actionButtons.map((action) => (
          <motion.button
            key={action.id}
            className="quick-action-btn"
            whileHover={{ y: -2, backgroundColor: 'var(--bg-color)' }}
            whileTap={{ scale: 0.98 }}
          >
            <div className="action-icon-wrapper">
              {action.icon}
            </div>
            <span className="action-label">{action.label}</span>
          </motion.button>
        ))}
      </div>
    </div>
  );
};

export default OverviewCard;
