import React from 'react';
import './Projects.css';

// Import images (create these images in your public/images folder or use URLs)
import portfolioImg from '../assets/images/portfolio.jpg';
import restaurantImg from '../assets/images/restaurant.jpg';
import blogImg from '../assets/images/blog.jpg';
//import studentForm from '../assets/images/student-form.jpg';

const Projects = () => {
  const projects = [
    { 
      title: 'PORTFOLIO', 
      category: 'Personal',
      desc: 'Create the portfolio sample site',
      tech: ['Html', 'Css', 'Javascript'],
      github: 'https://github.com/saraswathi340/sample-bootstrap',
      status: 'Completed',
      image: portfolioImg,
      alt: 'Portfolio website preview'
    },
    { 
      title: 'RESTAURANTS', 
      category: 'Web Design',
      desc: 'Responsive restaurant website with menu display and contact form',
      tech: ['Html', 'Css'],
      github: 'https://github.com/saraswathi340/newone',
      live: '',
      status: 'Completed',
      image: restaurantImg,
      alt: 'Restaurant website preview'
    },
    { 
      title: 'Blog Platform', 
      category: 'Content',
      desc: 'Blogging platform with rich text editor and responsive design',
      tech: ['Html', 'Css'],
      github: 'https://github.com/saraswathi340/website/blob/master/stucase.html',
      status: 'Completed',
      image: blogImg,
      alt: 'Blog platform preview'
    },
    // { 
    //   title: 'STUDENT REGISTRATION FORM', 
    //   category: 'Form Application',
    //   desc: 'Creating the student registration form using HTML with Bootstrap styling',
    //   tech: ['Html','css', 'Bootstrap'],
    //   github: 'https://github.com/saraswathi340/blogpage/blob/master/case2stu.html',
    //   status: 'Completed',
    //   image: studentForm,
    //   alt: 'Student registration form preview'
    // },
  ];

  return (
    <section id="projects" className="section projects-section">
      <div className="container">
        <div className="section-title">
          <h2>My Projects</h2>
          <p>Hands-on experience with real-world applications</p>
        </div>
        
        <div className="projects-grid">
          {projects.map((project, index) => (
            <div key={index} className="project-card animate-fade-in" style={{animationDelay: `${index * 0.1}s`}}>
              <div className="project-image-container">
                <img 
                  src={project.image} 
                  alt={project.alt} 
                  className="project-image"
                  loading="lazy"
                />
                <div className="project-overlay">
                  <span className="project-category-badge">{project.category}</span>
                </div>
              </div>
              
              <div className="project-content">
                <div className="project-header">
                  <span className={`project-status ${project.status === 'Completed' ? 'completed' : 'progress'}`}>
                    {project.status}
                  </span>
                </div>
                
                <h3>{project.title}</h3>
                <p>{project.desc}</p>
                
                <div className="project-tech">
                  {project.tech.map((tech, techIndex) => (
                    <span key={techIndex} className="tech-tag">{tech}</span>
                  ))}
                </div>
                
                <div className="project-footer">
                  <a 
                    href={project.github} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="btn btn-secondary"
                  >
                    <span className="btn-icon">📁</span> View Code
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;