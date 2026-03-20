import React from 'react';
import './Projects.css';

const Projects = () => {
  const projects = [
    {
      title: "FortiTwin – AI Secure Interview Platform",
      tech: ["React", "Node.js", "MongoDB", "LangChain", "Python"],
      desc: "AI-powered interview evaluator with secure proctoring, emotion tracking, webcam monitoring, and JD-matching using LangChain. Built responsive UI with React and Tailwind.",
      link: "#"
    },
    {
      title: "QuickAid – Smart Ambulance Dispatch",
      tech: ["React", "Node.js", "Express", "Google Maps API"],
      desc: "Developed an MVP of a smart ambulance dispatch system to optimize routing and hospital selection using real-time ER capacity data.",
      link: "#"
    },
    {
      title: "Personal Finance Tracker",
      tech: ["React.js", "Node.js", "MongoDB", "REST APIs"],
      desc: "Web application to track income, expenses, and savings with transaction management, expense categorization, and visual dashboards for monthly spending analysis.",
      link: "#"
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
