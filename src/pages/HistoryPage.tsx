import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight, Gift, Filter } from 'lucide-react';
import './PageLayout.css';
import './PageComponents.css';

const child = { hidden: { opacity: 0, y: 18 }, visible: { opacity: 1, y: 0 } };
const stagger = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.07 } } };

const ALL_TX = [
  { id: 't1',  date: 'Mar 29, 2026', type: 'Commission Earned', desc: 'Referral: emma_o***',    amount: 24,  status: 'in' },
  { id: 't2',  date: 'Mar 28, 2026', type: 'Withdrawal',        desc: 'MTN MoMo: 024***89',     amount: 450, status: 'out' },
  { id: 't3',  date: 'Mar 28, 2026', type: 'Commission Earned', desc: 'Referral: john_d***',    amount: 13,  status: 'in' },
  { id: 't4',  date: 'Mar 25, 2026', type: 'Bonus Received',    desc: 'Double commission promo', amount: 48,  status: 'bonus' },
  { id: 't5',  date: 'Mar 22, 2026', type: 'Commission Earned', desc: 'Referral: abena_k***',   amount: 25,  status: 'in' },
  { id: 't6',  date: 'Mar 15, 2026', type: 'Commission Earned', desc: 'Referral: kwame_a***',   amount: 50,  status: 'in' },
  { id: 't7',  date: 'Feb 28, 2026', type: 'Commission Earned', desc: 'Referral: ama_t***',     amount: 10,  status: 'in' },
  { id: 't8',  date: 'Feb 15, 2026', type: 'Withdrawal',        desc: 'MTN MoMo: 024***89',     amount: 200, status: 'out' },
  { id: 't9',  date: 'Feb 14, 2026', type: 'Commission Earned', desc: 'Referral: kofi_m***',    amount: 100, status: 'in' },
  { id: 't10', date: 'Jan 30, 2026', type: 'Withdrawal',        desc: 'GCB Bank: ***321',       amount: 600, status: 'out' },
];

const MONTHS  = ['All Months', 'March 2026', 'February 2026', 'January 2026'];
const TX_TYPES = ['All Types', 'Commission', 'Withdrawal', 'Bonus'];

const HistoryPage: React.FC = () => {
  const [month, setMonth] = useState('All Months');
  const [type, setType]   = useState('All Types');

  const filtered = ALL_TX.filter(tx => {
    const matchMonth = month === 'All Months' || tx.date.includes(month.split(' ')[0]);
    const matchType  = type  === 'All Types'  ||
      (type === 'Commission' && tx.status === 'in')  ||
      (type === 'Withdrawal' && tx.status === 'out') ||
      (type === 'Bonus'      && tx.status === 'bonus');
    return matchMonth && matchType;
  });

  const totalIn  = filtered.filter(t => t.status === 'in'  || t.status === 'bonus').reduce((a, t) => a + t.amount, 0);
  const totalOut = filtered.filter(t => t.status === 'out').reduce((a, t) => a + t.amount, 0);

  const getIcon = (s: string) => {
    if (s === 'in')    return <ArrowDownRight size={16} />;
    if (s === 'out')   return <ArrowUpRight size={16} />;
    return <Gift size={16} />;
  };

  return (
    <motion.div className="page-container" initial="hidden" animate="visible" variants={stagger}>

      {/* Header */}
      <motion.div className="page-header" variants={child}>
        <div className="page-header-text">
          <h1>Transaction History</h1>
          <p>A full record of your commissions, bonuses, and withdrawals.</p>
        </div>
      </motion.div>

      {/* Filters */}
      <motion.div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', alignItems: 'center' }} variants={child}>
        <Filter size={15} style={{ color: 'var(--text-muted)' }} />
        <div className="filter-tabs">
          {MONTHS.map(m => <button key={m} className={`filter-tab ${month === m ? 'active' : ''}`} onClick={() => setMonth(m)}>{m}</button>)}
        </div>
        <div className="filter-tabs">
          {TX_TYPES.map(t => <button key={t} className={`filter-tab ${type === t ? 'active' : ''}`} onClick={() => setType(t)}>{t}</button>)}
        </div>
      </motion.div>

      {/* Summary pills */}
      <motion.div style={{ display: 'flex', gap: '0.75rem' }} variants={child}>
        <div className="summary-pill in"><span className="pill-amount">GHC {totalIn}</span><span className="pill-label">Money In</span></div>
        <div className="summary-pill out"><span className="pill-amount">GHC {totalOut}</span><span className="pill-label">Money Out</span></div>
      </motion.div>

      {/* Table */}
      <motion.div className="card" style={{ padding: '0' }} variants={child}>
        <table className="data-table">
          <thead>
            <tr style={{ padding: '0 1rem' }}>
              <th style={{ paddingLeft: '1.25rem' }}>Type</th>
              <th>Description</th>
              <th>Date</th>
              <th style={{ paddingRight: '1.25rem' }}>Amount</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr><td colSpan={4} style={{ textAlign: 'center', padding: '2.5rem', color: 'var(--text-muted)' }}>No transactions found</td></tr>
            ) : filtered.map(tx => (
              <tr key={tx.id}>
                <td style={{ paddingLeft: '1.25rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                    <span className={`tx-icon-sm ${tx.status}`}>{getIcon(tx.status)}</span>
                    <span style={{ fontWeight: 500, fontSize: '0.875rem' }}>{tx.type}</span>
                  </div>
                </td>
                <td style={{ color: 'var(--text-muted)', fontSize: '0.82rem' }}>{tx.desc}</td>
                <td style={{ color: 'var(--text-muted)', fontSize: '0.82rem' }}>{tx.date}</td>
                <td style={{ paddingRight: '1.25rem', fontWeight: 700,
                  color: tx.status === 'out' ? 'var(--danger-color)' : tx.status === 'bonus' ? 'var(--accent-violet)' : 'var(--success-color)' }}>
                  {tx.status === 'out' ? '-' : '+'}GHC {tx.amount}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </motion.div>
    </motion.div>
  );
};

export default HistoryPage;
