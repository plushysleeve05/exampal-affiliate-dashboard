import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Calculator, TrendingUp } from 'lucide-react';
import './PageLayout.css';
import './PageComponents.css';

const child = { hidden: { opacity: 0, y: 18 }, visible: { opacity: 1, y: 0 } };
const stagger = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.07 } } };

const TIERS = [
  { id: 'monthly',  name: 'Monthly',   price: 50,  commission: 10,  pct: '20%' },
  { id: 'quarterly',name: 'Quarterly', price: 130, commission: 25,  pct: '19%' },
  { id: 'half',     name: 'Half-Year', price: 240, commission: 50,  pct: '21%' },
  { id: 'yearly',   name: 'Yearly',    price: 450, commission: 100, pct: '22%' },
];

const CalculatorPage: React.FC = () => {
  const [selected, setSelected] = useState('monthly');
  const [referrals, setReferrals] = useState(10);
  const tier = TIERS.find(t => t.id === selected)!;
  const earnings = tier.commission * referrals;

  return (
    <motion.div className="page-container" initial="hidden" animate="visible" variants={stagger}>

      {/* Header */}
      <motion.div className="page-header" variants={child}>
        <div className="page-header-text">
          <h1>Commission Calculator</h1>
          <p>Estimate your potential earnings based on our subscription tiers.</p>
        </div>
      </motion.div>

      <motion.div className="page-grid" variants={child}>

        {/* Calculator panel */}
        <div className="card no-bg">
          <div className="card-title"><Calculator size={15} /> Configure Your Estimate</div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {/* Tier selector */}
            <div>
              <div className="form-label" style={{ marginBottom: '0.75rem' }}>Subscription Plan</div>
              <div className="tier-grid">
                {TIERS.map(t => (
                  <button
                    key={t.id}
                    className={`tier-btn ${selected === t.id ? 'active' : ''}`}
                    onClick={() => setSelected(t.id)}
                  >
                    <span className="tier-btn-name">{t.name}</span>
                    <span className="tier-btn-price">GHC {t.price}</span>
                    <span className="tier-btn-earn">Earn GHC {t.commission}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Referral slider */}
            <div>
              <div className="form-label" style={{ marginBottom: '0.75rem', display: 'flex', justifyContent: 'space-between' }}>
                <span>Number of Referrals</span>
                <span style={{ color: 'var(--primary-color)', fontWeight: 700 }}>{referrals}</span>
              </div>
              <input
                type="range" min={1} max={200} value={referrals}
                onChange={e => setReferrals(+e.target.value)}
                className="range-slider"
                style={{ '--progress': `${(referrals - 1) / 199 * 100}%` } as React.CSSProperties}
              />
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.72rem', color: 'var(--text-muted)', marginTop: '0.35rem' }}>
                <span>1</span><span>200</span>
              </div>
            </div>

            {/* Potential earnings */}
            <div className="earnings-banner">
              <div className="earnings-banner-label">Estimated Earnings</div>
              <motion.div
                className="earnings-banner-value"
                key={earnings}
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: 'spring', stiffness: 300 }}
              >
                GHC {earnings.toLocaleString()}
              </motion.div>
              <div className="earnings-banner-sub">
                Based on {referrals} referrals × GHC {tier.commission} ({tier.name} plan)
              </div>
            </div>
          </div>
        </div>

        {/* Tier comparison */}
        <div className="card">
          <div className="card-title"><TrendingUp size={15} /> Plan Comparison</div>
          <table className="data-table">
            <thead>
              <tr>
                <th>Plan</th>
                <th>Price</th>
                <th>Commission</th>
                <th>Rate</th>
              </tr>
            </thead>
            <tbody>
              {TIERS.map(t => (
                <tr key={t.id} style={selected === t.id ? { background: 'var(--primary-light)' } : {}}>
                  <td style={{ fontWeight: selected === t.id ? 700 : 400, color: selected === t.id ? 'var(--primary-color)' : undefined }}>
                    {t.name}
                  </td>
                  <td>GHC {t.price}</td>
                  <td style={{ fontWeight: 600 }}>GHC {t.commission}</td>
                  <td><span className="badge badge-primary">{t.pct}</span></td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Current affiliate projection */}
          <div style={{ marginTop: '1.25rem', padding: '1rem', background: 'var(--bg-color)', borderRadius: 'var(--radius-md)' }}>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '0.4rem' }}>
              Based on your current 842 referrals
            </div>
            {TIERS.map(t => (
              <div key={t.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '0.3rem 0', fontSize: '0.85rem' }}>
                <span style={{ color: 'var(--text-muted)' }}>{t.name}</span>
                <span style={{ fontWeight: 600, color: 'var(--text-main)' }}>GHC {(t.commission * 842).toLocaleString()}</span>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default CalculatorPage;
