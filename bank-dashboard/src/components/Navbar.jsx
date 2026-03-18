import React from 'react';
import { useTheme } from '../context/ThemeContext.jsx';

const Navbar = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="navbar">
      <div className="navbar-left">
        <div className="logo">Bank Management</div>
      </div>
      <div className="navbar-right">
        <button className="theme-toggle" onClick={toggleTheme}>
          {theme === 'light' ? '🌙 Dark Mode' : '☀ Light Mode'}
        </button>
        <div className="profile-icon">
          <span>JD</span>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
