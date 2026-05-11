import React from 'react';
import { motion } from 'framer-motion';
import './Dashboard.css';
import TransactionHistory from '../components/dashboard/TransactionHistory';
import StatsGrid from '../components/dashboard/StatsGrid';
import QuickLinks from '../components/dashboard/QuickLinks';

import AffiliateOrb from '../components/dashboard/AffiliateOrb';

const childVariants = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } };

const Dashboard: React.FC = () => {
  return (
    <div className="dashboard-container">
      <div className="dashboard-content">
        <motion.div
          className="dashboard-grid"
          initial="hidden"
          animate="visible"
          variants={{
            hidden: { opacity: 0 },
            visible: { opacity: 1, transition: { staggerChildren: 0.08 } }
          }}
        >
          {/* Page header */}
          <motion.div className="grid-item-full" variants={childVariants}>
            <div className="dashboard-page-header">
              <div>
                <h1>Dashboard</h1>
                <p>Welcome back! Here's how your referrals are performing.</p>
              </div>
            </div>
          </motion.div>


          {/* KPI Stats */}
          <motion.div className="grid-item-full" variants={childVariants}>
            <StatsGrid />
          </motion.div>

          {/* Transaction History (main) + Quick Links (side) */}
          <motion.div className="grid-item-main" variants={childVariants}>
            <TransactionHistory />
          </motion.div>

          <motion.div className="grid-item-side" variants={childVariants}>
            <div className="side-column">
              <AffiliateOrb />
              <QuickLinks />
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

export default Dashboard;
