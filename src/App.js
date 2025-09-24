// App.js (or your main component)
import React from 'react';
import './App.css'; // For general styling
import ProfileHeader from './components/ProfileHeader';
import ProfileDetails from './components/ProfileDetails';
import EducationSection from './components/EducationSection';

function App() {
  const profileData = {
    avatar: 'https://via.placeholder.com/150/E0BBE4/FFFFFF?text=KC', // Placeholder for the avatar image
    name: 'kanikamalhans',
    description: 'A computer science enthusiast, AI Sophomore',
    location: 'New Delhi, India',
    joinedDate: '14 Nov 2021',
    education: 'Indira Gandhi Delhi Technical University For Women',
    githubLink: 'https://github.com/kanikamalhans', // Assuming a GitHub link for the icon
  };

  return (
    <div className="profile-page-container">
      <div className="profile-card">
        <ProfileHeader
          avatar={profileData.avatar}
          name={profileData.name}
          description={profileData.description}
        />
        <ProfileDetails
          location={profileData.location}
          joinedDate={profileData.joinedDate}
          githubLink={profileData.githubLink}
        />
        <EducationSection education={profileData.education} />
      </div>
    </div>
  );
}

export default App;