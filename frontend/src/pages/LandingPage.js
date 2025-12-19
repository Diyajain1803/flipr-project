import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './LandingPage.css';

const API_BASE = 'http://localhost:5000/api';

const LandingPage = () => {
  const [projects, setProjects] = useState([]);
  const [clients, setClients] = useState([]);
  const [contact, setContact] = useState({ fullName: '', email: '', mobile: '', city: '' });
  const [newsletter, setNewsletter] = useState('');
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    fetchProjects();
    fetchClients();
  }, []);

  const fetchProjects = async () => {
    const res = await axios.get(`${API_BASE}/projects`);
    setProjects(res.data);
  };

  const fetchClients = async () => {
    const res = await axios.get(`${API_BASE}/clients`);
    setClients(res.data);
  };

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    await axios.post(`${API_BASE}/contact`, contact);
    alert('Contact form submitted');
    setContact({ fullName: '', email: '', mobile: '', city: '' });
  };

  const handleNewsletterSubmit = async (e) => {
    e.preventDefault();
    await axios.post(`${API_BASE}/newsletter`, { email: newsletter });
    alert('Subscribed');
    setNewsletter('');
  };

  return (
    <div className="landing-page">
      <header>
        <h1>Welcome to Our Portfolio</h1>
      </header>

      <section className="projects">
        <h2>Our Projects</h2>
        <div className="project-list">
          {projects.map(project => (
            <div key={project._id} className="project-card">
              <img src={project.image.startsWith('http') ? project.image : `http://localhost:5000${project.image}`} alt={project.name} />
              <h3>{project.name}</h3>
              <p className="category">{project.category}</p>
              <p>{project.description}</p>
              <button onClick={() => setSelectedProject(project)}>Read More</button>
            </div>
          ))}
        </div>
      </section>

      <section className="clients">
        <h2>Happy Clients</h2>
        <div className="client-list">
          {clients.map(client => (
            <div key={client._id} className="client-card">
              <img src={client.image.startsWith('http') ? client.image : `http://localhost:5000${client.image}`} alt={client.name} />
              <p>{client.description}</p>
              <h4>{client.name}</h4>
              <span>{client.designation} at {client.company}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="contact">
        <h2>Contact Us</h2>
        <form onSubmit={handleContactSubmit}>
          <input type="text" placeholder="Full Name" value={contact.fullName} onChange={e => setContact({...contact, fullName: e.target.value})} required />
          <input type="email" placeholder="Email Address" value={contact.email} onChange={e => setContact({...contact, email: e.target.value})} required />
          <input type="text" placeholder="Mobile Number" value={contact.mobile} onChange={e => setContact({...contact, mobile: e.target.value})} required />
          <input type="text" placeholder="City" value={contact.city} onChange={e => setContact({...contact, city: e.target.value})} required />
          <button type="submit">Submit</button>
        </form>
      </section>

      <section className="newsletter">
        <h2>Subscribe to Newsletter</h2>
        <form onSubmit={handleNewsletterSubmit}>
          <input type="email" placeholder="Email Address" value={newsletter} onChange={e => setNewsletter(e.target.value)} required />
          <button type="submit">Subscribe</button>
        </form>
      </section>

      {selectedProject && (
        <div className="modal" onClick={() => setSelectedProject(null)}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <span className="close" onClick={() => setSelectedProject(null)}>&times;</span>
            <h2>{selectedProject.name}</h2>
            <p><strong>Category:</strong> {selectedProject.category}</p>
            <p>{selectedProject.description}</p>
            <img src={selectedProject.image.startsWith('http') ? selectedProject.image : `http://localhost:5000${selectedProject.image}`} alt={selectedProject.name} />
          </div>
        </div>
      )}
    </div>
  );
}

export default LandingPage;