import React from 'react';
import './Skills.css';

const Skills = () => {
  const technicalSkills = [
    'Python', 'C', "Java",'SQL','HTML','CSS','Javascript','React.js',
    'Node.js','Postman','MongoDB','Github','Figma','VSCode',
    'Firebase','Numpy','Pandas','OpenCV','Streamlit','Jira'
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
            <h3 className="column-title">Technical Skills</h3>
            <div className="skills-list">
              {technicalSkills.map((skill, index) => (
                <div key={index} className="skill-badge">{skill}</div>
              ))}
            </div>
          </div>
          <div className="skills-column">
            <h3 className="column-title">Soft Skills</h3>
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
