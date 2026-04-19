 import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FiMenu, FiX } from 'react-icons/fi';
import { MdDashboard } from 'react-icons/md';
import './Navigation.css';

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const closeMenu = () => {
    setIsOpen(false);
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo" onClick={closeMenu}>
          <MdDashboard className="logo-icon" />
          FinanceApp
        </Link>

        <div className={`nav-menu ${isOpen ? 'active' : ''}`}>
          <Link to="/dashboard" className="nav-link" onClick={closeMenu}>
            Dashboard
          </Link>
          <Link to="/transactions" className="nav-link" onClick={closeMenu}>
            Transactions
          </Link>
          <Link to="/budget" className="nav-link" onClick={closeMenu}>
            Budget
          </Link>
          <Link to="/analytics" className="nav-link" onClick={closeMenu}>
            Analytics
          </Link>
        </div>

        <div className="hamburger" onClick={toggleMenu}>
          {isOpen ? <FiX /> : <FiMenu />}
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
