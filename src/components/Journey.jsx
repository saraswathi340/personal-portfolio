import React from 'react';
import './Journey.css';

const Journey = () => {
  const phases = [
    { icon: '💻', title: 'Learning Phase', desc: 'Mastered programming fundamentals and AI basics' },
    { icon: '🤖', title: 'AI Development', desc: 'Built and deployed machine learning models' },
    { icon: '🌐', title: 'Web Integration', desc: 'Integrated AI with web applications' },
    { icon: '🎨', title: 'Creative Tech', desc: 'Combined AI with animation and storytelling' },
  ];

  return (
    <section id="journey" className="section section-dark">
      <div className="container">
        <div className="section-title">
          <h2>Development Journey</h2>
          <p>From learning to creating innovative AI solutions</p>
        </div>
        
        <div className="journey-steps">
          {phases.map((phase, index) => (
            <div key={index} className="step-card animate-fade-in" style={{animationDelay: `${index * 0.1}s`}}>
              <div className="step-number">{index + 1}</div>
              <div className="step-icon">{phase.icon}</div>
              <h3>{phase.title}</h3>
              <p>{phase.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Journey;