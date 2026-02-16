import React, { useState } from 'react';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Thank you! I will get back to you soon.');
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const contactInfo = [
    { icon: '📧', title: 'Email', value: 'adnsg1414.email@sample.com', link: 'mailto:your.email@example.com' },
    { icon: '📱', title: 'Phone', value: '8098893144', link: 'tel:+11234567890' },
    { icon: '📍', title: 'Location', value: 'pudukkottai', link: '#' },
    { icon: '💼', title: 'Status', value: 'Available for Opportunities', link: '#contact' },
  ];

  return (
    <section id="contact" className="section section-dark">
      <div className="container">
        <div className="section-title">
          <h2>Get In Touch</h2>
          <p>Open to full-time positions, internships, and freelance projects</p>
        </div>
        
        <div className="contact-content">
          <div className="contact-info animate-fade-in">
            <h3>Let's Connect!</h3>
            <p className="contact-intro">
              I'm actively seeking opportunities to contribute as a MERN Stack Developer. 
              Whether you have a job opening, project collaboration, or just want to connect, 
              feel free to reach out!
            </p>
            
            <div className="contact-details">
              {contactInfo.map((info, index) => (
                <a 
                  key={index} 
                  href={info.link} 
                  className="contact-item"
                  target={info.link.startsWith('http') ? '_blank' : '_self'}
                  rel={info.link.startsWith('http') ? 'noopener noreferrer' : ''}
                >
                  <div className="contact-icon">{info.icon}</div>
                  <div>
                    <h4>{info.title}</h4>
                    <p>{info.value}</p>
                  </div>
                </a>
              ))}
            </div>
            
            <div className="social-links">
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="social-link">
                <span className="social-icon">👨‍💻</span> GitHub
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="social-link">
                <span className="social-icon">💼</span> LinkedIn
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="social-link">
                <span className="social-icon">🐦</span> Twitter
              </a>
            </div>
          </div>
          
          <form className="contact-form animate-fade-in" style={{animationDelay: '0.2s'}} onSubmit={handleSubmit}>
            <h3>Send me a message</h3>
            <div className="form-group">
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <input
                type="email"
                name="email"
                placeholder="Your Email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <input
                type="text"
                name="subject"
                placeholder="Subject"
                value={formData.subject}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <textarea
                name="message"
                placeholder="Your Message"
                rows="5"
                value={formData.message}
                onChange={handleChange}
                required
              ></textarea>
            </div>
            <button type="submit" className="btn btn-primary">
              <span className="btn-icon">🚀</span> Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;