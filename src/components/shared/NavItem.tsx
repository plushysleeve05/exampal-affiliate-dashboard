import React from 'react';
import { motion } from 'framer-motion';
import { NavLink } from 'react-router-dom';

export interface NavItemProps {
  to: string;
  icon: React.ElementType;
  label: string;
  badge?: {
    type: 'number' | 'text';
    value: string | number;
  };
}

// Convert motion.a to a motion component using NavLink
const MotionNavLink = motion(NavLink);

export const NavItem: React.FC<NavItemProps> = ({ to, icon: Icon, label, badge }) => (
  <MotionNavLink 
    to={to} 
    className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
    whileHover={{ x: 4 }}
    whileTap={{ scale: 0.98 }}
    transition={{ type: "spring", stiffness: 400, damping: 17 }}
  >
    <Icon className="nav-icon" />
    <span className="nav-label">{label}</span>
    {badge && (
      <span className={`badge badge-${badge.type}`}>
        {badge.value}
      </span>
    )}
  </MotionNavLink>
);
