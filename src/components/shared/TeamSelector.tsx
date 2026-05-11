import React from 'react';
import { Hexagon, ChevronsUpDown } from 'lucide-react';
import './TeamSelector.css';

interface TeamSelectorProps {
  label: string;
  name: string;
}

export const TeamSelector: React.FC<TeamSelectorProps> = ({ label, name }) => {
  return (
    <div className="team-selector">
      <div className="team-info">
        <div className="team-icon">
          <Hexagon size={20} fill="currentColor" />
        </div>
        <div className="team-details">
          <span className="team-label">{label}</span>
          <span className="team-name">{name}</span>
        </div>
      </div>
      <ChevronsUpDown size={16} color="var(--text-muted)" className="team-selector-chevron" />
    </div>
  );
};
