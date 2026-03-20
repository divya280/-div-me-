import React from 'react';
import './Skills.css';

const Skills = () => {
  const technicalSkills = [
    'Python', 'C', 'NumPy', 'Pandas', 'OpenCV', 'Streamlit', 
    'MongoDB', 'SQL', 'HTML', 'CSS', 'JS', 'React.js', 
    'Node.js', 'Express.js', 'REST APIs', 'Postman', 
    'Git', 'GitHub', 'VS Code', 'Jira', 'Figma'
  ];

  const nonTechnicalSkills = [
    'Public Speaking', 'Event Management', 'Content Creation', 
    'Typewriting', 'Shorthand'
  ];

  return (
    <section id="skills" className="skills-section fade-in">
      <div className="container">
        <h2 className="section-title">Skills</h2>
        <div className="skills-grid">
          <div className="skills-column">
            <h3 className="column-title">Technical</h3>
            <div className="skills-list">
              {technicalSkills.map((skill, index) => (
                <div key={index} className="skill-badge">{skill}</div>
              ))}
            </div>
          </div>
          <div className="skills-column">
            <h3 className="column-title">Non-Technical</h3>
            <div className="skills-list">
              {nonTechnicalSkills.map((skill, index) => (
                <div key={index} className="skill-badge accent">{skill}</div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
