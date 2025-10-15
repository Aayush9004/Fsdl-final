import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Navbar.css';

const Navbar = ({ onSignInClick, onProfileClick }) => {
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const navigate = useNavigate();

  const toggleProfile = () => {
    setIsProfileOpen(!isProfileOpen);
  };

  const handleSignInClick = () => {
    navigate('/signin');
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-logo">
          <Link to="/" style={{ textDecoration: 'none', color: 'inherit' }}>
            <h2>Travel Buddy</h2>
          </Link>
        </div>
        <ul className="navbar-menu">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/destinations">Destinations</Link></li>
          <li><Link to="/gallery">Gallery</Link></li>
          <li><Link to="/about">About</Link></li>
        </ul>
        <div className="navbar-actions">
          <button className="profile-btn" onClick={toggleProfile}>
            <i className="fas fa-user"></i>
          </button>
          <button className="signin-btn" onClick={handleSignInClick}>
            Sign In
          </button>
        </div>
      </div>
      {isProfileOpen && (
        <div className="profile-dropdown">
          <p>Welcome, Traveler!</p>
          <button onClick={onProfileClick}>View Profile</button>
          <button>Settings</button>
          <button>Logout</button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
