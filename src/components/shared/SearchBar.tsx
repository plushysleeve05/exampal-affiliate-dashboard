
import { Search } from 'lucide-react';
import './SearchBar.css';

export const SearchBar = () => {
  return (
    <div className="search-container">
      <Search className="search-icon" size={18} />
      <input 
        type="text" 
        className="search-input" 
        placeholder="Search" 
      />
      <div className="search-shortcut">
        <span>⌘</span>
        <span>F</span>
      </div>
    </div>
  );
};
