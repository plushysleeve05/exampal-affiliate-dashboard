import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { BarChart2, TrendingUp, TrendingDown, Users, MousePointerClick, Percent, Star } from 'lucide-react';
import './PageLayout.css';
import './PageComponents.css';

const child = { hidden: { opacity: 0, y: 18 }, visible: { opacity: 1, y: 0 } };
const stagger = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.07 } } };

const REFERRALS = [
  { code: 'emma_o***', plan: 'Yearly',    date: 'Mar 29, 2026', commission: 100, status: 'Active' },
  { code: 'john_d***', plan: 'Monthly',   date: 'Mar 28, 2026', commission: 10,  status: 'Active' },
  { code: 'abena_k***', plan: 'Quarterly', date: 'Mar 22, 2026', commission: 25,  status: 'Active' },
  { code: 'kwame_a***', plan: 'Half-Year', date: 'Mar 15, 2026', commission: 50,  status: 'Expired' },
  { code: 'ama_t***',  plan: 'Monthly',   date: 'Feb 28, 2026', commission: 10,  status: 'Active' },
  { code: 'kofi_m***', plan: 'Yearly',    date: 'Feb 14, 2026', commission: 100, status: 'Active' },
];

const MONTHLY = [
  { month: 'Nov', amount: 185 },
  { month: 'Dec', amount: 310 },
  { month: 'Jan', amount: 260 },
  { month: 'Feb', amount: 420 },
  { month: 'Mar', amount: 485 },
];

const MAX = Math.max(...MONTHLY.map(m => m.amount));

const FILTERS = ['This Month', 'Last Month', 'All Time'];

const OverviewPage: React.FC = () => {
  const [filter, setFilter] = useState('This Month');

  return (
    <motion.div className="page-container" initial="hidden" animate="visible" variants={stagger}>

      {/* Header */}
      <motion.div className="page-header" variants={child}>
        <div className="page-header-text">
          <h1>Overview</h1>
          <p>Detailed performance analytics for your referrals.</p>
        </div>
        <div className="filter-tabs">
          {FILTERS.map(f => (
            <button key={f} className={`filter-tab ${filter === f ? 'active' : ''}`} onClick={() => setFilter(f)}>{f}</button>
          ))}
        </div>
      </motion.div>

      {/* KPI row */}
      <motion.div className="stat-row" variants={child}>
        {[
          { label: 'Total Earnings', value: 'GHC 1,250', badge: '+22%', up: true, icon: <TrendingUp size={18} /> },
          { label: 'Total Referrals', value: '842',       badge: '+8.2%', up: true, icon: <Users size={18} /> },
          { label: 'Total Clicks',   value: '12,450',    badge: '+14.5%', up: true, icon: <MousePointerClick size={18} /> },
          { label: 'Conversion Rate',value: '6.7%',      badge: '-1.4%', up: false, icon: <Percent size={18} /> },
        ].map(s => (
          <div className="stat-card" key={s.label}>
            <div className="stat-card-label">{s.label}</div>
            <div className="stat-card-value">{s.value}</div>
            <span className={`stat-card-badge ${s.up ? 'up' : 'down'}`}>
              {s.up ? <TrendingUp size={10} /> : <TrendingDown size={10} />} {s.badge}
            </span>
          </div>
        ))}
      </motion.div>

      {/* Main grid */}
      <motion.div className="page-grid" variants={child}>

        {/* Referral table */}
        <div className="card">
          <div className="card-title"><BarChart2 size={15} /> Referral Breakdown</div>
          <div className="table-scroll">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Referral</th>
                  <th>Plan</th>
                  <th>Date</th>
                  <th>Commission</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {REFERRALS.map(r => (
                  <tr key={r.code}>
                    <td><code style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>{r.code}</code></td>
                    <td>{r.plan}</td>
                    <td style={{ color: 'var(--text-muted)', fontSize: '0.82rem' }}>{r.date}</td>
                    <td style={{ fontWeight: 600 }}>GHC {r.commission}</td>
                    <td>
                      <span className={`badge ${r.status === 'Active' ? 'badge-success' : 'badge-muted'}`}>{r.status}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Side summary */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>

          {/* Monthly bar chart */}
          <div className="card">
            <div className="card-title"><TrendingUp size={15} /> Monthly Earnings</div>
            <div className="bar-chart">
              {MONTHLY.map(m => (
                <div className="bar-group" key={m.month}>
                  <div className="bar-track">
                    <motion.div
                      className="bar-fill"
                      initial={{ height: 0 }}
                      animate={{ height: `${(m.amount / MAX) * 100}%` }}
                      transition={{ duration: 0.6, delay: 0.2 }}
                    />
                  </div>
                  <span className="bar-label">{m.month}</span>
                  <span className="bar-value">GHC {m.amount}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Highlights */}
          <div className="card">
            <div className="card-title"><Star size={15} /> Highlights</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {[
                { label: 'Avg. Commission / Referral', value: 'GHC 24.50' },
                { label: 'Best Month',                 value: 'March 2026' },
                { label: 'Pending Balance',            value: 'GHC 35.00' },
                { label: 'Top Plan',                   value: 'Yearly (GHC 100)' },
              ].map(h => (
                <div key={h.label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>{h.label}</span>
                  <span style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--text-main)' }}>{h.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default OverviewPage;
