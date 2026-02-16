import React from 'react';
import './Skills.css';

const Skills = () => {
  const frontendSkills = [
    { name: 'React.js', percentage: 85 },
    { name: 'JavaScript (ES6+)', percentage: 70 },
    { name: 'HTML5 & CSS3', percentage: 95 },
    { name: 'Redux / Context API', percentage: 80 },
    { name: 'Bootstrap / TaiwindCss/ Material UI', percentage: 75 },
  ];

  const backendSkills = [
    { name: 'Node.js', percentage: 70 },
    { name: 'Express.js', percentage: 75 },
    { name: 'REST APIs', percentage: 90 },
    { name: 'MongoDB', percentage: 85 },
    { name: 'JWT Authentication', percentage: 75 },
  ];

  const otherSkills = [
    { name: 'Git & GitHub', percentage: 90 },
    { name: 'Postman', percentage: 85 },
    { name: 'VS Code', percentage: 95 },
   
    { name: 'Firebase', percentage: 70 },
  ];

  return (
    <section id="skills" className="section">
      <div className="container">
        <div className="section-title">
          <h2>Technical Skills</h2>
          <p>Mastering the MERN Stack and modern web technologies</p>
        </div>
        
        <div className="skills-container">
          {/* Frontend Skills */}
          <div className="skill-category animate-fade-in">
            <div className="category-header">
              <div className="category-icon">⚛️</div>
              <h3>Frontend</h3>
            </div>
            <div className="skills-list">
              {frontendSkills.map((skill, index) => (
                <div key={index} className="skill-item">
                  <div className="skill-info">
                    <span>{skill.name}</span>
                    <span>{skill.percentage}%</span>
                  </div>
                  <div className="skill-bar">
                    <div 
                      className="skill-progress" 
                      style={{ width: `${skill.percentage}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          {/* Backend Skills */}
          <div className="skill-category animate-fade-in" style={{animationDelay: '0.2s'}}>
            <div className="category-header">
              <div className="category-icon">🟢</div>
              <h3>Backend</h3>
            </div>
            <div className="skills-list">
              {backendSkills.map((skill, index) => (
                <div key={index} className="skill-item">
                  <div className="skill-info">
                    <span>{skill.name}</span>
                    <span>{skill.percentage}%</span>
                  </div>
                  <div className="skill-bar">
                    <div 
                      className="skill-progress" 
                      style={{ width: `${skill.percentage}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          {/* Other Skills */}
          <div className="skill-category animate-fade-in" style={{animationDelay: '0.4s'}}>
            <div className="category-header">
              <div className="category-icon">🛠️</div>
              <h3>Tools & Others</h3>
            </div>
            <div className="skills-list">
              {otherSkills.map((skill, index) => (
                <div key={index} className="skill-item">
                  <div className="skill-info">
                    <span>{skill.name}</span>
                    <span>{skill.percentage}%</span>
                  </div>
                  <div className="skill-bar">
                    <div 
                      className="skill-progress" 
                      style={{ width: `${skill.percentage}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;