import React from 'react';

const Contact = () => {
  return (
    <section id="contact" className="section">
      <h2 className="section-title">
        Get In <span>Touch</span>
      </h2>
      <div className="contact-container">
        <div className="card contact-card">
          <div className="contact-info-list">
            <div className="contact-item">
              <span className="contact-label">Email</span>
              <span className="contact-value">
                <a href="mailto:rojan@example.com" className="contact-link">
                  rojanchemjong2016@gmail.com
                </a>
              </span>
            </div>
            
            <div className="contact-item">
              <span className="contact-label">Location</span>
              <span className="contact-value">Nepal</span>
            </div>
            
            <div className="contact-item">
              <span className="contact-label">Phone</span>
              <span className="contact-value">9815062372</span>
            </div>
            
            <div className="contact-item">
              <span className="contact-label">Github</span>
              <span className="contact-value">
                <a href="https://github.com/Rozan5" target="_blank" rel="noopener noreferrer" className="contact-link">
                  Rozan5
                </a>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
