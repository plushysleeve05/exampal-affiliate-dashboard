import React from 'react';
import { motion } from 'framer-motion';
import { Megaphone } from 'lucide-react';
import './AnnouncementBanner.css';

const AnnouncementBanner: React.FC = () => {
  return (
    <motion.div 
      className="announcement-banner"
      variants={{
        hidden: { opacity: 0, y: -10 },
        visible: { opacity: 1, y: 0 }
      }}
    >
      <div className="banner-content">
        <Megaphone className="banner-icon" />
        <span className="banner-text">
          <strong>New bonus:</strong> Refer 10 users this month and earn an extra <strong>GHC 50</strong>!
        </span>
      </div>
    </motion.div>
  );
};

export default AnnouncementBanner;
