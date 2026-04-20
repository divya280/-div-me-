import React from 'react';
import './Contact.css';

const Contact = () => {
  return (
    <footer id="contact" className="contact-section fade-in">
      <div className="container">
        <h2 className="section-title">Get In Touch</h2>
        <div className="contact-grid">
          <div className="contact-info">
            <p className="contact-text">
              I'm always open to discussing new projects, creative ideas or opportunities to be part of your visions.
            </p>
            <div className="info-list">
              <div className="info-item">
                <span className="label">Email</span>
                <a href="mailto:divyashreevenkatasubramanian@gmail.com" className="value">divyashreevenkatasubramanian@gmail.com</a>
              </div>
              <div className="info-item">
                <span className="label">Phone</span>
                <a href="tel:+919498306889" className="value">+91 9498306889</a>
              </div>
              <div className="info-item">
                <span className="label">Location</span>
                <span className="value">Chennai, India</span>
              </div>
            </div>
          </div>
          
          <div className="contact-socials">
            <h3 className="social-title">Follow Me</h3>
            <div className="social-links">
              <a href="https://www.linkedin.com/in/divyashree-v-1245a71b8/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
              <a href="https://github.com/divya280" target="_blank" rel="noopener noreferrer">GitHub</a>
            </div>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Divyashree V. Built with Passion & AI.</p>
        </div>
      </div>
    </footer>
  );
};

export default Contact;
