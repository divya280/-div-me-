import React from 'react';
import './Certifications.css';

const Certifications = () => {
  const certs = [
    "Microsoft PowerBI", 
    "CISCO CyberSecurity", 
    "Simplilearn Cryptography", 
    "MongoDB University", 
    "CISCO Ethical Hacking"
  ];

  return (
    <section id="certifications" className="certs-section fade-in">
      <div className="container">
        <h2 className="section-title">Certifications</h2>
        <div className="certs-list">
          {certs.map((cert, index) => (
            <div key={index} className="cert-item">
              <div className="cert-icon">
                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
              </div>
              <span>{cert}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;
