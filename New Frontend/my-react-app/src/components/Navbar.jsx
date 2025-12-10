import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import ProfileDropdown from './ProfileDropdown';
import '../styles/Navbar.css';

const Navbar = ({ title = "Telecom Dunning & Curing Portal" }) => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [showProfile, setShowProfile] = useState(false);

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <h1 className="navbar-title">{title}</h1>
        <div className="navbar-actions">
          <div className="profile-wrapper">
            <button 
              className="profile-button"
              onClick={() => setShowProfile(!showProfile)}
            >
              <div className="profile-avatar">
                {user?.name ? user.name.charAt(0).toUpperCase() : user?.username?.charAt(0).toUpperCase()}
              </div>
              <span className="profile-name">{user?.name || user?.username}</span>
              <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor">
                <path d="M6 9L1 4h10z"/>
              </svg>
            </button>
            {showProfile && (
              <ProfileDropdown onClose={() => setShowProfile(false)} />
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
