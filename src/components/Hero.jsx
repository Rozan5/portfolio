import React from 'react';

const Hero = () => {
  return (
    <section id="home" className="hero">
      <div className="hero-content">
        <h1>
          Hello, I'm <span>Rojan Chemjong</span>
        </h1>
        <h2>BIT Student & Web Developer</h2>
        <p>
          I enjoy building simple, fast, and visually clean web interfaces while constantly exploring and learning new frontend and backend technologies.
        </p>
        <div style={{ display: 'inline-flex', flexWrap: 'wrap', justifyContent: 'center', gap: '10px' }}>
          <a href="#contact" className="btn">
            Contact Me
          </a>
          <a href="#projects" className="btn btn-secondary">
            View Projects
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
