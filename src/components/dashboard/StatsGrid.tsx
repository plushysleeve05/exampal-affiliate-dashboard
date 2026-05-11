import React from 'react';
import { Users, MousePointerClick, TrendingUp, CheckCircle } from 'lucide-react';
import './StatsGrid.css';

interface StatItemProps {
  title: string;
  value: string;
  trend: number; // positive or negative percentage
  icon: React.ReactNode;
  color?: 'primary' | 'blue' | 'violet' | 'amber';
}

const StatItem: React.FC<StatItemProps> = ({ title, value, trend, icon, color = 'primary' }) => {
  const isPositive = trend >= 0;
  
  return (
    <div className={`stat-item stat-item-${color}`}>
      <div className="stat-header">
        <span className="stat-title">{title}</span>
        <div className={`stat-icon-wrapper bg-${color}-light text-${color}`}>
          {icon}
        </div>
      </div>
      <div className="stat-content">
        <span className="stat-value">{value}</span>
        <div className={`stat-trend ${isPositive ? 'positive' : 'negative'}`}>
          <TrendingUp className="trend-icon" />
          <span>{Math.abs(trend)}%</span>
        </div>
      </div>
    </div>
  );
};

const StatsGrid: React.FC = () => {
  const stats: StatItemProps[] = [
    { title: 'Total Clicks', value: '12,450', trend: +14.5, icon: <MousePointerClick className="stat-icon" />, color: 'primary' },
    { title: 'Referrals', value: '842', trend: +8.2, icon: <Users className="stat-icon" />, color: 'blue' },
    { title: 'Conversion Rate', value: '6.7%', trend: -1.4, icon: <TrendingUp className="stat-icon" />, color: 'violet' },
    { title: 'Active Subscriptions', value: '512', trend: +22.4, icon: <CheckCircle className="stat-icon" />, color: 'amber' },
  ];

  return (
    <div className="stats-grid-container">
      {stats.map((stat, index) => (
        <StatItem key={index} {...stat} />
      ))}
    </div>
  );
};

export default StatsGrid;
