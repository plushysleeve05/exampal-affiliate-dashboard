import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Wallet, Smartphone, Building2, Clock } from 'lucide-react';
import './PageLayout.css';
import './PageComponents.css';

const child = { hidden: { opacity: 0, y: 18 }, visible: { opacity: 1, y: 0 } };
const stagger = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.07 } } };

const METHODS = [
  { id: 'mtn', label: 'MTN MoMo', icon: <Smartphone size={20} />, color: '#f5a623' },
  { id: 'voda', label: 'Vodafone Cash', icon: <Smartphone size={20} />, color: '#e00' },
  { id: 'bank', label: 'Bank Transfer', icon: <Building2 size={20} />, color: '#3b82f6' },
];

const RECENT_WITHDRAWALS = [
  { date: 'Mar 28, 2026', method: 'MTN MoMo',     account: '024***89', amount: 450, status: 'Completed' },
  { date: 'Feb 15, 2026', method: 'MTN MoMo',     account: '024***89', amount: 200, status: 'Completed' },
  { date: 'Jan 30, 2026', method: 'Bank Transfer', account: 'GCB ***321', amount: 600, status: 'Completed' },
];

const WithdrawPage: React.FC = () => {
  const [method, setMethod] = useState('mtn');
  const [amount, setAmount] = useState('');
  const [account, setAccount] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (amount && account) setSubmitted(true);
  };

  return (
    <motion.div className="page-container" initial="hidden" animate="visible" variants={stagger}>

      {/* Header */}
      <motion.div className="page-header" variants={child}>
        <div className="page-header-text">
          <h1>Withdraw Funds</h1>
          <p>Transfer your commission earnings to your preferred account.</p>
        </div>
      </motion.div>

      {/* Balance row */}
      <motion.div className="stat-row" variants={child}>
        {[
          { label: 'Available Balance', value: 'GHC 1,250.50', icon: <Wallet size={18} />, highlight: true },
          { label: 'Pending Clearance', value: 'GHC 35.00',    icon: <Clock size={18} />, highlight: false },
          { label: 'Total Withdrawn',   value: 'GHC 1,250.00', icon: <Wallet size={18} />, highlight: false },
        ].map(b => (
          <div className={`stat-card ${b.highlight ? 'stat-card-highlight' : ''}`} key={b.label}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.35rem' }}>
              <span style={{ color: b.highlight ? 'var(--primary-color)' : 'var(--text-muted)' }}>{b.icon}</span>
              <span className="stat-card-label" style={{ marginBottom: 0 }}>{b.label}</span>
            </div>
            <div className="stat-card-value" style={{ color: b.highlight ? 'var(--primary-color)' : undefined }}>{b.value}</div>
          </div>
        ))}
      </motion.div>

      <motion.div className="page-grid" variants={child}>

        {/* Withdrawal form */}
        <div className="card no-bg">
          <div className="card-title"><Wallet size={15} /> New Withdrawal</div>

          {submitted ? (
            <motion.div
              className="success-state"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
            >
              <div style={{ fontSize: '2.5rem' }}>✅</div>
              <div style={{ fontWeight: 700, fontSize: '1.1rem' }}>Request Submitted!</div>
              <div style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>
                Your withdrawal of <strong>GHC {amount}</strong> is being processed.<br />
                You'll receive it within 1–3 business days.
              </div>
              <button className="btn-secondary" onClick={() => { setSubmitted(false); setAmount(''); setAccount(''); }}>
                New Withdrawal
              </button>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
              {/* Amount */}
              <div className="form-group">
                <label className="form-label">Amount (GHC)</label>
                <input
                  className="form-input"
                  type="number"
                  placeholder="e.g. 200"
                  min={10}
                  max={1250}
                  value={amount}
                  onChange={e => setAmount(e.target.value)}
                  required
                />
                <span className="form-hint">Minimum GHC 10 · Maximum GHC 1,250.50</span>
              </div>

              {/* Method */}
              <div>
                <div className="form-label" style={{ marginBottom: '0.6rem' }}>Payout Method</div>
                <div className="method-grid">
                  {METHODS.map(m => (
                    <button
                      type="button"
                      key={m.id}
                      className={`method-btn ${method === m.id ? 'active' : ''}`}
                      onClick={() => setMethod(m.id)}
                    >
                      <span style={{ color: method === m.id ? m.color : 'var(--text-muted)' }}>{m.icon}</span>
                      <span>{m.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Account input */}
              <div className="form-group">
                <label className="form-label">
                  {method === 'bank' ? 'Account Number' : 'Mobile Number'}
                </label>
                <input
                  className="form-input"
                  type={method === 'bank' ? 'text' : 'tel'}
                  placeholder={method === 'bank' ? 'e.g. 1234567890' : 'e.g. 024 000 0000'}
                  value={account}
                  onChange={e => setAccount(e.target.value)}
                  required
                />
              </div>

              <button type="submit" className="btn-primary" style={{ alignSelf: 'flex-start' }}>
                <Wallet size={16} /> Request Withdrawal
              </button>
            </form>
          )}
        </div>

        {/* Recent withdrawals */}
        <div className="card">
          <div className="card-title"><Clock size={15} /> Recent Withdrawals</div>
          <table className="data-table">
            <thead>
              <tr><th>Date</th><th>Method</th><th>Amount</th><th>Status</th></tr>
            </thead>
            <tbody>
              {RECENT_WITHDRAWALS.map((w, i) => (
                <tr key={i}>
                  <td style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>{w.date}</td>
                  <td style={{ fontSize: '0.85rem' }}>{w.method}</td>
                  <td style={{ fontWeight: 600 }}>GHC {w.amount}</td>
                  <td><span className="badge badge-success">{w.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
          <div style={{ marginTop: '1rem', padding: '0.75rem', background: 'var(--bg-color)', borderRadius: 'var(--radius-md)', fontSize: '0.78rem', color: 'var(--text-muted)', lineHeight: 1.6 }}>
            💡 Withdrawals are processed within 1–3 business days. Minimum withdrawal amount is GHC 10.
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default WithdrawPage;
