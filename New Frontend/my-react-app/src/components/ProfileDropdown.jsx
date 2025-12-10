import React, { useEffect, useRef } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import '../styles/Navbar.css';

const ProfileDropdown = ({ onClose }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        onClose();
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [onClose]);

  const handleLogout = () => {
    logout();
    navigate('/login');
    onClose();
  };

  return (
    <div className="profile-dropdown" ref={dropdownRef}>
      <div className="profile-dropdown-header">
        <div className="profile-dropdown-avatar">
          {user?.name ? user.name.charAt(0).toUpperCase() : user?.username?.charAt(0).toUpperCase()}
        </div>
        <div>
          <div className="profile-dropdown-name">{user?.name || user?.username}</div>
          <div className="profile-dropdown-email">{user?.email}</div>
        </div>
      </div>
      <div className="profile-dropdown-divider"></div>
      <div className="profile-dropdown-info">
        <div className="profile-info-item">
          <span className="profile-info-label">Role:</span>
          <span className="profile-info-value">{user?.role}</span>
        </div>
        {user?.phone && (
          <div className="profile-info-item">
            <span className="profile-info-label">Phone:</span>
            <span className="profile-info-value">{user.phone}</span>
          </div>
        )}
      </div>
      <div className="profile-dropdown-divider"></div>
      <button className="profile-dropdown-logout" onClick={handleLogout}>
        <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
          <path d="M3 1h8v2H3v10h8v2H3a2 2 0 01-2-2V3a2 2 0 012-2zm9 4l4 4-4 4v-3H6V6h6V3z"/>
        </svg>
        Logout
      </button>
    </div>
  );
};

export default ProfileDropdown;
