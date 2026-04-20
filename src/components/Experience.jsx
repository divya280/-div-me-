import React from 'react';
import './Experience.css';

const Experience = () => {
  const experiences = [
    {
      company: "Neuroclarity.AI",
      role: "Software Developer Intern",
      period:"Present",
      desc:"Working on building Web Applications for NeuroScience related projects."
    },

    {
      company: "6s Consulting Pvt Ltd",
      role: "AI Product Developer Intern",
      period: "July 2025 - August 2025",
      desc: "Worked on MERN stack HRMS, Figma UI designs, LangChain AI workflows, and following Agile Scrum methodology."
    },
    {
      company: "NSIC, Ekkaduthangal",
      role: "Web Development Intern",
      period: "July 2024 - August 2024",
      desc: "Gained hands-on experience in building and maintaining web applications during the internship."
    }
  ];

  const leadership = [
    {
      role: "CEO",
      org: "Webign Developers",
      period: "Feb 2025 – Present",
      desc: "Leading a team of developers to build innovative web solutions."
    },
    {
      role: "Advisor",
      org: "Web Development Domain - Tech Society",
      period:"August 2025 - Present",
      
    },
    {
      role: "Vice-President",
      org: "Innovation Club, Saveetha Engineering College",
      period: "",
      desc: "Fostering a culture of innovation and spearheading technical events."
    }
  ];

  return (
    <section id="experience" className="experience-section fade-in">
      <div className="container">
        <div className="exp-grid">
          <div className="exp-column">
            <h2 className="section-title">Experience</h2>
            <div className="timeline">
              {experiences.map((exp, index) => (
                <div key={index} className="timeline-item">
                  <div className="timeline-dot"></div>
                  <h3 className="timeline-title">{exp.role}</h3>
                  <h4 className="timeline-subtitle">{exp.company} | <span>{exp.period}</span></h4>
                  <p className="timeline-desc">{exp.desc}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="exp-column">
            <h2 className="section-title">Leadership</h2>
            <div className="timeline">
              {leadership.map((lead, index) => (
                <div key={index} className="timeline-item">
                  <div className="timeline-dot accent"></div>
                  <h3 className="timeline-title">{lead.role}</h3>
                  <h4 className="timeline-subtitle">{lead.org} {lead.period && `| `}<span>{lead.period}</span></h4>
                  <p className="timeline-desc">{lead.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
