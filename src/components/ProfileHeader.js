import React from 'react';
import './ProfileHeader.css'; // Component-specific styling

const ProfileHeader = ({ avatar, name, description }) => {
  return (
    <div className="profile-header">
      <div className="header-background"></div> {/* Dark background strip */}
      <div className="avatar-section">
        <div className="avatar-circle">
          <img src={avatar} alt="Profile Avatar" className="profile-avatar" />
        </div>
      </div>
      <div className="header-actions">
        <button className="follow-button">Follow</button>
        <button className="more-options-button">...</button>
      </div>
      <h1 className="profile-name">{name}</h1>
      <p className="profile-description">{description}</p>
    </div>
  );
};

export default ProfileHeader;