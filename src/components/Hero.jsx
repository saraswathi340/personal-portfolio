import React, { useState, useEffect } from 'react';
import './Hero.css';

const Hero = () => {
  const [text, setText] = useState('');
  const roles = ["MERN Stack Developer", "Full Stack Developer", "React Developer", "Node.js Developer"];
  const [roleIndex, setRoleIndex] = useState(0);
  const [typing, setTyping] = useState(true);

  useEffect(() => {
    if (typing) {
      if (text.length < roles[roleIndex].length) {
        const timeout = setTimeout(() => {
          setText(roles[roleIndex].substring(0, text.length + 1));
        }, 100);
        return () => clearTimeout(timeout);
      } else {
        setTimeout(() => setTyping(false), 1500);
      }
    } else {
      if (text.length > 0) {
        const timeout = setTimeout(() => {
          setText(text.substring(0, text.length - 1));
        }, 50);
        return () => clearTimeout(timeout);
      } else {
        setTyping(true);
        setRoleIndex((roleIndex + 1) % roles.length);
      }
    }
  }, [text, typing, roleIndex, roles]);

  return (
    <section id="home" className="hero">
      <div className="container">
        <div className="hero-content">
          <div className="hero-text animate-fade-in">
            <div className="hero-badge">💻 Fresh Graduate</div>
            <h1 className="hero-title">
              Hi, I'm <span className="hero-highlight"> Saraswathi</span>
            </h1>
            <h2 className="hero-subtitle">
              {text}<span className="cursor">|</span>
            </h2>
            <p className="hero-description">
              Passionate MERN Stack Developer freshly graduated and ready to build amazing web applications. 
              Specializing in React.js, Node.js, Express, and MongoDB with modern JavaScript development.
            </p>
            <div className="hero-buttons">
              <a href="#contact" className="btn btn-primary">Hire Me</a>
              <a href="#projects" className="btn btn-secondary">View Projects</a>
              <a href="/Saraswathi_Resume.pdf" className="btn btn-outline" download>
                Download CV
              </a>
            </div>
          </div>
          
          <div className="hero-visual">
            <div className="floating-card card1 animate-float">
              <div className="card-icon">⚛️</div>
              <h4>React.js</h4>
            </div>
            <div className="floating-card card2 animate-float" style={{animationDelay: '0.5s'}}>
              <div className="card-icon">❤</div>
              <h4>Node.js</h4>
            </div>
            <div className="floating-card card3 animate-float" style={{animationDelay: '1s'}}>
              <div className="card-icon">🗃️</div>
              <h4>MongoDB</h4>
            </div>
            <div className="floating-card card4 animate-float" style={{animationDelay: '1.5s'}}>
              <div className="card-icon">🚀</div>
              <h4>Express.js</h4>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;