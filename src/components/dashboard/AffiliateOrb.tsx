import React from 'react';
import { DotLottieReact } from '@lottiefiles/dotlottie-react';
import './AffiliateOrb.css';

const LOTTIE_SRC = '/GoldCoin.lottie';

const AffiliateOrb: React.FC = () => (
  <div className="affiliate-orb-wrapper">
    <div className="orb-label">
      <span className="orb-label-dot" />
      Your Earnings
    </div>

    <div className="orb-canvas-container">
      <DotLottieReact
        src={LOTTIE_SRC}
        loop
        autoplay
        style={{ width: '100%', height: '100%' }}
      />
    </div>

    <div className="orb-stats-row">
      <div className="orb-stat">
        <span className="orb-stat-value">GHC 1,250</span>
        <span className="orb-stat-label">Total Earned</span>
      </div>
      <div className="orb-stat-divider" />
      <div className="orb-stat">
        <span className="orb-stat-value">GHC 485</span>
        <span className="orb-stat-label">This Month</span>
      </div>
      <div className="orb-stat-divider" />
      <div className="orb-stat">
        <span className="orb-stat-value">GHC 35</span>
        <span className="orb-stat-label">Pending</span>
      </div>
    </div>
  </div>
);

export default AffiliateOrb;
