
import './Header.css';
import { Gift, Bell, Plus, Moon, Sun, Menu, Megaphone } from 'lucide-react';
import { SearchBar } from './shared/SearchBar';
import { IconButton } from './shared/IconButton';
import { UserProfile } from './shared/UserProfile';

interface HeaderProps {
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  toggleMobileMenu: () => void;
}

const Header = ({ theme, toggleTheme, toggleMobileMenu }: HeaderProps) => {
  return (
    <header className="header">
      <div className="header-left">
        <div className="mobile-menu-btn-container">
          <IconButton icon={Menu} onClick={toggleMobileMenu} />
        </div>
        <div className="desktop-search">
          <SearchBar />
        </div>
      </div>

      <div className="header-center">
        <Megaphone size={16} />
        <span><strong>New bonus:</strong> Refer 10 users this month and earn an extra <strong>GHC 50</strong>!</span>
      </div>
      
      <div className="header-right">
        <div className="header-actions">
          <IconButton icon={theme === 'light' ? Moon : Sun} onClick={toggleTheme} />
          <IconButton icon={Gift} />
          <IconButton icon={Bell} hasNotification />
          <IconButton icon={Plus} />
        </div>
        
        <UserProfile 
          name="Young Alaska" 
          role="Business" 
          avatarUrl="https://api.dicebear.com/7.x/avataaars/svg?seed=Young&backgroundColor=f0edff" 
        />
      </div>
    </header>
  );
};

export default Header;
