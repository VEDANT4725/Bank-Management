import React, { useState } from 'react';
import Navbar from './components/Navbar.jsx';
import Sidebar from './components/Sidebar.jsx';
import Dashboard from './pages/Dashboard.jsx';
import Profile from './components/Profile.jsx';
import { useTheme } from './context/ThemeContext.jsx';

const App = () => {
  const [activePage, setActivePage] = useState('dashboard');
  const { theme } = useTheme();

  return (
    <div className={`app-container ${theme === 'dark' ? 'dark' : 'light'}`}>
      <Navbar />
      <div className="layout">
        <Sidebar activePage={activePage} onChangePage={setActivePage} />
        <main className="main-content">
          {activePage === 'dashboard' && <Dashboard />}
          {activePage === 'accounts' && <Dashboard />}
          {activePage === 'profile' && <Profile />}
        </main>
      </div>
    </div>
  );
};

export default App;
