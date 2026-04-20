import React from 'react';
import './Projects.css';

const Projects = () => {
  const projects = [
    
    {
      title: "QuickAid – Smart Ambulance Dispatch",
      tech: ["React", "Node.js", "Express", "LEAFLET.JS"],
      desc: "Developed an MVP of a smart ambulance dispatch system to optimize routing and hospital selection using real-time ER capacity data.",
      link: "https://github.com/divya280/QuickAid"
    },
    {
      title: "Personal Finance Tracker",
      tech: ["React.js", "Node.js", "MongoDB", "REST APIs"],
      desc: "Web application to track income, expenses, and savings with transaction management, expense categorization, and visual dashboards for monthly spending analysis.",
      link: "https://github.com/divya280/FinanceTracker"
    }
  ];

  return (
    <section id="projects" className="projects-section fade-in">
      <div className="container">
        <h2 className="section-title">Projects</h2>
        <div className="projects-grid">
          {projects.map((project, index) => (
            <div key={index} className="project-card">
              <div className="project-content">
                <h3 className="project-title">{project.title}</h3>
                <div className="project-tech">
                  {project.tech.map((t, idx) => <span key={idx}>{t}</span>)}
                </div>
                <p className="project-desc">{project.desc}</p>
                <a href={project.link} className="project-link">View Details →</a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
