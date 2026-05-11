import React from 'react';
import './UserProfile.css';

interface UserProfileProps {
  name: string;
  role: string;
  avatarUrl: string;
}

export const UserProfile: React.FC<UserProfileProps> = ({ name, role, avatarUrl }) => {
  return (
    <div className="user-profile">
      <img 
        src={avatarUrl} 
        alt={name} 
        className="user-avatar"
      />
      <div className="user-info">
        <span className="user-name">{name}</span>
        <span className="user-role">{role}</span>
      </div>
    </div>
  );
};
