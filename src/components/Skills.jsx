import React from 'react';

const Skills = () => {
  const skillList = ['HTML', 'CSS', 'Java', 'MySQL', 'UI/UX', 'JavaScript', 'React', 'Git'];

  return (
    <section id="skills" className="section">
      <h2 className="section-title">
        My <span>Skills</span>
      </h2>
      <div className="skills-grid">
        {skillList.map((skill, index) => (
          <div key={index} className="skill-tag">
            {skill}
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
