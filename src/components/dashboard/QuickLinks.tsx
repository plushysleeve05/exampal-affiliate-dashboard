import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, BarChart2, Calculator } from 'lucide-react';
import './QuickLinks.css';

const QuickLinks: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="quick-links-container">
      <div className="quick-link-card" onClick={() => navigate('/overview')}>
        <div className="quick-link-icon">
          <BarChart2 size={24} className="primary-icon" />
        </div>
        <div className="quick-link-content">
          <h3>Detailed Overview</h3>
          <p>View full performance analytics</p>
        </div>
        <ArrowRight size={20} className="arrow-icon" />
      </div>

      <div className="quick-link-card" onClick={() => navigate('/calculator')}>
        <div className="quick-link-icon">
          <Calculator size={24} className="primary-icon" />
        </div>
        <div className="quick-link-content">
          <h3>Commission Calculator</h3>
          <p>Estimate your potential earnings</p>
        </div>
        <ArrowRight size={20} className="arrow-icon" />
      </div>
    </div>
  );
};

export default QuickLinks;
