import React from 'react';
import './EducationSection.css'; // Component-specific styling

const EducationSection = ({ education }) => {
  return (
    <div className="education-section">
      <h3 className="section-title">Education</h3>
      <p className="education-info">{education}</p>
    </div>
  );
};

export default EducationSection;