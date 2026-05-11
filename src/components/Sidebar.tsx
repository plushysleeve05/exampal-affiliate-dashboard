
import './Sidebar.css';
import { 
  PanelLeftClose, 
  LayoutDashboard, 
  Calculator, 
  Link, 
  Wallet,
  History,
  Settings,
  HelpCircle,
  ExternalLink,
  Globe,
} from 'lucide-react';
import { motion } from 'framer-motion';
import logoImg from '../assets/logo-bg.png';
import { NavItem } from './shared/NavItem';
import logoIcon from '../assets/logo-icon2.svg';

interface SidebarProps {
  isCollapsed: boolean;
  isMobileOpen: boolean;
  toggleCollapse: () => void;
}

const Sidebar = ({ isCollapsed, isMobileOpen, toggleCollapse }: SidebarProps) => {
  return (
    <aside className={`sidebar ${isCollapsed ? 'collapsed' : ''} ${isMobileOpen ? 'mobile-open' : ''}`}>
      <div className="sidebar-header">
        <div className="logo">
          {isCollapsed ? (
            <img src={logoIcon} alt="Nexus" className="logo-icon-small" />
          ) : (
            <img src={logoImg} alt="Nexus" className="logo-image" />
          )}
        </div>
        <button className="collapse-btn" onClick={toggleCollapse}>
          <PanelLeftClose size={18} />
        </button>
      </div>

      <nav className="sidebar-nav">
        <div className="nav-section">
          <div className="nav-section-title">Overview</div>
          <NavItem to="/" icon={LayoutDashboard} label="Dashboard" />
          <NavItem to="/calculator" icon={Calculator} label="Commission Calculator" />
          <NavItem to="/link" icon={Link} label="Generate Link" />
        </div>

        <div className="nav-section">
          <div className="nav-section-title">Finance</div>
          <NavItem to="/withdraw" icon={Wallet} label="Withdraw Funds" />
          <NavItem to="/history" icon={History} label="Transaction History" />
        </div>

        <div className="nav-section">
          <div className="nav-section-title">Support</div>
          <NavItem to="/settings" icon={Settings} label="Settings" />
          <NavItem to="/help" icon={HelpCircle} label="Help" />
        </div>
      </nav>

      <div className="sidebar-footer">
        <motion.a 
          href="https://app.myexampal.com" 
          target="_blank" 
          rel="noreferrer"
          className="product-link primary"
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.98 }}
        >
          <ExternalLink size={18} />
          <span className="product-link-label">Go to App</span>
        </motion.a>
        
        <motion.a 
          href="https://myexampal.com" 
          target="_blank" 
          rel="noreferrer"
          className="product-link secondary"
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.98 }}
        >
          <Globe size={18} />
          <span className="product-link-label">Landing Page</span>
        </motion.a>
        
        <div className="footer-copyright">
          © {new Date().getFullYear()} myExamPal
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
