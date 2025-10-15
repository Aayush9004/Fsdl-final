import React from 'react';
import './Profile.css';

const Profile = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="profile-modal-overlay" onClick={onClose}>
      <div className="profile-modal" onClick={(e) => e.stopPropagation()}>
        <div className="profile-modal-header">
          <h2>User Profile</h2>
          <button className="close-btn" onClick={onClose}>&times;</button>
        </div>
        <div className="profile-modal-body">
          <div className="profile-avatar">
            <i className="fas fa-user-circle"></i>
          </div>
          <div className="profile-info">
            <h3>John Doe</h3>
            <p>john.doe@example.com</p>
            <p>Member since: January 2023</p>
          </div>
          <div className="profile-stats">
            <div className="stat">
              <span className="stat-number">15</span>
              <span className="stat-label">Trips Planned</span>
            </div>
            <div className="stat">
              <span className="stat-number">8</span>
              <span className="stat-label">Destinations Visited</span>
            </div>
            <div className="stat">
              <span className="stat-number">23</span>
              <span className="stat-label">Friends</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
