import React, { useState } from 'react';
import { History, ChevronLeft, ChevronRight, ArrowDownRight, ArrowUpRight, Gift } from 'lucide-react';
import './TransactionHistory.css';

const MOCK_TRANSACTIONS = [
  { id: 't1', date: 'Today, Mar 29', type: 'Commission Earned', desc: 'Referral: emma_o***', amount: 24, status: 'in' },
  { id: 't2', date: 'Yesterday, Mar 28', type: 'Withdrawal', desc: 'to MTN Momo: 024***89', amount: 450, status: 'out' },
  { id: 't3', date: 'Yesterday, Mar 28', type: 'Commission Earned', desc: 'Referral: john_d***', amount: 13, status: 'in' },
  { id: 't4', date: 'Mar 25', type: 'Bonus Received', desc: 'Double commission promo', amount: 48, status: 'bonus' },
];

const TransactionHistory: React.FC = () => {
  const [currentMonth] = useState('March 2026');

  const getIcon = (status: string) => {
    switch (status) {
      case 'in': return <ArrowDownRight size={18} className="text-success" />;
      case 'out': return <ArrowUpRight size={18} className="text-danger" />;
      case 'bonus': return <Gift size={18} className="text-bonus" />;
      default: return null;
    }
  };

  const getAmountColor = (status: string) => {
    switch (status) {
      case 'in': return 'text-success';
      case 'out': return 'text-danger';
      case 'bonus': return 'text-bonus';
      default: return '';
    }
  };

  const formatAmount = (amount: number, status: string) => {
    const sign = status === 'out' ? '-' : '+';
    return `${sign}GHC ${amount}`;
  };

  return (
    <div className="dashboard-widget no-bg transaction-widget">
      <div className="widget-header">
        <div className="widget-title">
          <History className="widget-icon" />
          Transaction History
        </div>
      </div>

      <div className="month-selector">
        <button className="icon-btn"><ChevronLeft size={18} /></button>
        <span className="current-month">{currentMonth}</span>
        <button className="icon-btn"><ChevronRight size={18} /></button>
      </div>

      <div className="summary-pills">
        <div className="summary-pill in">
          <span className="pill-amount">GHC 485</span>
          <span className="pill-label">Money In</span>
        </div>
        <div className="summary-pill out">
          <span className="pill-amount">GHC 450</span>
          <span className="pill-label">Money Out</span>
        </div>
      </div>

      <div className="transaction-list">
        {MOCK_TRANSACTIONS.map((tx, index) => {
          // Add a margin top to dates that are different from the previous one, 
          // or just show date above the item like the mockup
          return (
            <div key={tx.id} className="transaction-group">
              {/* Simplification: showing date per item based on mockup layout */}
              {(index === 0 || MOCK_TRANSACTIONS[index - 1].date !== tx.date) && (
                <div className="tx-date-label">{tx.date}</div>
              )}
              <div className="tx-content">
                <div className={`tx-icon-wrapper ${tx.status}`}>
                  {getIcon(tx.status)}
                </div>
                <div className="tx-details">
                  <div className="tx-type">{tx.type}</div>
                  <div className="tx-desc">{tx.desc}</div>
                </div>
                <div className={`tx-amount ${getAmountColor(tx.status)}`}>
                  {formatAmount(tx.amount, tx.status)}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default TransactionHistory;
