import React from 'react';
import './IconButton.css';

interface IconButtonProps {
  icon: React.ElementType;
  hasNotification?: boolean;
  onClick?: () => void;
}

export const IconButton: React.FC<IconButtonProps> = ({ icon: Icon, hasNotification, onClick }) => {
  return (
    <button className="action-icon" onClick={onClick}>
      <Icon size={20} />
      {hasNotification && <span className="notification-dot"></span>}
    </button>
  );
};
