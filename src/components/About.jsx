import React from 'react';
import './About.css';

const About = () => {
  const education = [
    { year: '2020-2024', title: 'M.sc., Computer Science', desc: 'Percentage: 75%', institution: 'Bharathidasan University' },
    { year: '2020-2024', title: 'B.sc., Computer Science', desc: 'Percentage: 80.27%', institution: 'Bharathidasan University' },
    { year: '2020', title: 'HSC Computer science', desc: 'Percentage: 70%', institution: 'Government Higher Secondary School'},
  ];

  const achievements = [
    '📜 Certified in MERN Stack Development',
    '🌟 Completed 4 Personal Projects',
    
  ];

  return (
    <section id="about" className="section">
      <div className="container">
        <div className="section-title">
          <h2>About Me</h2>
          <p>Passionate MERN Stack Developer ready to build innovative web solutions</p>
        </div>
        
        <div className="about-content">
          <div className="about-text animate-fade-in">
            <p>
              I am a passionate and dedicated <strong>MERN Stack Developer</strong> who recently graduated 
              with a degree in Computer Science. Throughout my academic journey, I've developed a strong 
              foundation in web development and modern JavaScript technologies.
            </p>
            <p>
              I specialize in building <strong>full-stack web applications</strong> using React.js, Node.js, 
              Express.js, and MongoDB. My approach combines clean code architecture with responsive 
              design principles to create scalable and user-friendly applications.
            </p>
            <p>
              As a quick learner and problem solver, I'm excited to contribute to innovative projects 
              and grow as a professional developer in a collaborative environment.
            </p>
            
            <div className="achievements">
              <h4>Key Achievements</h4>
              <div className="achievements-list">
                {achievements.map((achievement, index) => (
                  <div key={index} className="achievement-item">
                    <span>{achievement}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
          
          <div className="education animate-fade-in" style={{animationDelay: '0.2s'}}>
            <h3>Education & Timeline</h3>
            <div className="timeline-container">
              {education.map((item, index) => (
                <div key={index} className="timeline-item">
                  <div className="timeline-year">{item.year}</div>
                  <div className="timeline-content">
                    <h4>{item.title}</h4>
                    <p className="institution">{item.institution}</p>
                    <p className="desc">{item.desc}</p>
                  </div>
                </div>
              ))}
              
              <div className="timeline-item">
                <div className="timeline-year">Present</div>
                <div className="timeline-content">
                  <h4>Looking for Opportunities</h4>
                  <p className="desc">Seeking full-time MERN Stack Developer position</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;