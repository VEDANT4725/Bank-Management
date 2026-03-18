import React from 'react';

const Sidebar = ({ activePage, onChangePage }) => {
  return (
    <aside className="sidebar">
      <nav>
        <ul>
          <li
            className={activePage === 'dashboard' ? 'active' : ''}
            onClick={() => onChangePage('dashboard')}
          >
            Dashboard
          </li>
          <li
            className={activePage === 'accounts' ? 'active' : ''}
            onClick={() => onChangePage('accounts')}
          >
            Accounts
          </li>
          <li
            className={activePage === 'profile' ? 'active' : ''}
            onClick={() => onChangePage('profile')}
          >
            Profile
          </li>
        </ul>
      </nav>
    </aside>
  );
};

export default Sidebar;
