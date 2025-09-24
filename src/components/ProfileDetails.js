import React from 'react';
import './ProfileDetails.css'; // Component-specific styling
import { FaMapMarkerAlt, FaBirthdayCake, FaGithub } from 'react-icons/fa'; // For icons

const ProfileDetails = ({ location, joinedDate, githubLink }) => {
  return (
    <div className="profile-details">
      <p>
        <FaMapMarkerAlt className="detail-icon" /> {location}
      </p>
      <p>
        <FaBirthdayCake className="detail-icon" /> Joined on {joinedDate}
      </p>
      {githubLink && (
        <p>
          <a href={githubLink} target="_blank" rel="noopener noreferrer" className="github-link">
            <FaGithub className="detail-icon" />
          </a>
        </p>
      )}
    </div>
  );
};

export default ProfileDetails;