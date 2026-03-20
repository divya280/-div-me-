import React from 'react';
import './About.css';

const About = () => {
  return (
    <section id="about" className="about-section fade-in">
      <div className="container">
        <h2 className="section-title">About Me</h2>
        <div className="about-content">
          <p>
            Enthusiastic undergraduate student with a <span>passionate drive for exploring emerging technologies</span> and continuous learning. 
            Gifted with a sharp analytical mindset and exceptional problem-solving abilities, I thrive in collaborative environments.
          </p>
          <p>
            Possessing hands-on experience in <span>web development</span> and <span>AI integration</span>, I am dedicated to pushing 
            technological boundaries and actively contributing to groundbreaking projects. My goal is to bridge the gap between 
            complex AI research and practical, user-centric applications.
          </p>
          <div className="about-details">
            <div className="detail-item">
              <strong>Location:</strong> Chennai, India
            </div>
            <div className="detail-item">
              <strong>College:</strong> Saveetha Engineering College
            </div>
            <div className="detail-item">
              <strong>Major:</strong> B.Tech in AI & Data Science
            </div>
            <div className="detail-item">
              <strong>CGPA:</strong> 8.33
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
