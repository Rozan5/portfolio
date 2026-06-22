import React, { useState } from 'react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <nav>
      <div className="logo" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
        Rojan <span>Chemjong</span>
      </div>

      <button className="mobile-menu-btn" onClick={toggleMenu} aria-label="Toggle navigation menu">
        {isOpen ? '✕' : '☰'}
      </button>

      <ul style={{ display: isOpen ? 'flex' : undefined, flexDirection: isOpen ? 'column' : undefined, position: isOpen ? 'absolute' : undefined, top: isOpen ? '75px' : undefined, left: isOpen ? '0' : undefined, width: isOpen ? '100%' : undefined, background: isOpen ? 'var(--bg-surface)' : undefined, padding: isOpen ? '20px' : undefined, gap: isOpen ? '15px' : undefined, borderBottom: isOpen ? '1px solid var(--border-light)' : undefined }}>
        <li><a href="#home" onClick={() => setIsOpen(false)}>Home</a></li>
        <li><a href="#about" onClick={() => setIsOpen(false)}>About</a></li>
        <li><a href="#experience" onClick={() => setIsOpen(false)}>Experience</a></li>
        <li><a href="#skills" onClick={() => setIsOpen(false)}>Skills</a></li>
        <li><a href="#projects" onClick={() => setIsOpen(false)}>Projects</a></li>
        <li><a href="#contact" onClick={() => setIsOpen(false)}>Contact</a></li>
      </ul>
    </nav>
  );
};

export default Navbar;
