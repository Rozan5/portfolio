import React from 'react';

const Projects = () => {
  const projectList = [
    {
      title: 'HIMS',
      description: 'A comprehensive Hospital Information Management System designed to track patient visits, manage medical records, and coordinate doctor schedules.',
      tech: ['Java', 'MySQL', 'Swing']
    },
    {
      title: 'Art Gallery System',
      description: 'An object-oriented Java application utilizing core OOP principles like inheritance and polymorphism to manage art exhibits, artists, and sales catalogs.',
      tech: ['Java', 'OOP', 'Console']
    },
    {
      title: 'SpeedzWear',
      description: 'A shoe store inventory system incorporating automated billing features, stock trackers, sales analytics, and item reorder management.',
      tech: ['HTML', 'CSS', 'JavaScript']
    }
  ];

  return (
    <section id="projects" className="section">
      <h2 className="section-title">
        Featured <span>Projects</span>
      </h2>
      <div className="projects-grid">
        {projectList.map((project, index) => (
          <div key={index} className="card project-card">
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <div className="project-tech">
              {project.tech.map((t, idx) => (
                <span key={idx} className="tech-badge">
                  {t}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
