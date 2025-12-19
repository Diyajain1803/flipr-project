import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './AdminPanel.css';

const API_BASE = 'http://localhost:5000/api';

function AdminPanel() {
  const [projects, setProjects] = useState([]);
  const [clients, setClients] = useState([]);
  const [contacts, setContacts] = useState([]);
  const [newsletters, setNewsletters] = useState([]);
  const [projectForm, setProjectForm] = useState({ name: '', description: '', category: '', image: null });
  const [clientForm, setClientForm] = useState({ name: '', description: '', designation: '', company: '', image: null });

  useEffect(() => {
    fetchAll();
  }, []);

  const fetchAll = async () => {
    const [projRes, cliRes, contRes, newsRes] = await Promise.all([
      axios.get(`${API_BASE}/projects`),
      axios.get(`${API_BASE}/clients`),
      axios.get(`${API_BASE}/contacts`),
      axios.get(`${API_BASE}/newsletters`),
    ]);
    setProjects(projRes.data);
    setClients(cliRes.data);
    setContacts(contRes.data);
    setNewsletters(newsRes.data);
  };

  const handleProjectSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append('name', projectForm.name);
    formData.append('description', projectForm.description);
    formData.append('category', projectForm.category);
    if (projectForm.image) formData.append('image', projectForm.image);
    await axios.post(`${API_BASE}/projects`, formData);
    fetchAll();
    setProjectForm({ name: '', description: '', category: '', image: null });
  };

  const handleDeleteProject = async (id) => {
    await axios.delete(`${API_BASE}/projects/${id}`);
    fetchAll();
  };

  const handleDeleteClient = async (id) => {
    await axios.delete(`${API_BASE}/clients/${id}`);
    fetchAll();
  };

  const handleDeleteAllProjects = async () => {
    await axios.delete(`${API_BASE}/projects`);
    fetchAll();
  };

  const handleDeleteAllClients = async () => {
    await axios.delete(`${API_BASE}/clients`);
    fetchAll();
  };

  const handleClientSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append('name', clientForm.name);
    formData.append('description', clientForm.description);
    formData.append('designation', clientForm.designation);
    formData.append('company', clientForm.company);
    if (clientForm.image) formData.append('image', clientForm.image);
    await axios.post(`${API_BASE}/clients`, formData);
    fetchAll();
    setClientForm({ name: '', description: '', designation: '', company: '', image: null });
  };

  return (
    <div className="admin-panel">
      <h1>Admin Panel</h1>

      <section>
        <h2>Add Project</h2>
        <form onSubmit={handleProjectSubmit}>
          <input type="text" placeholder="Name" value={projectForm.name} onChange={e => setProjectForm({...projectForm, name: e.target.value})} required />
          <input type="text" placeholder="Category" value={projectForm.category} onChange={e => setProjectForm({...projectForm, category: e.target.value})} required />
          <textarea placeholder="Description" value={projectForm.description} onChange={e => setProjectForm({...projectForm, description: e.target.value})} required />
          <input type="file" onChange={e => setProjectForm({...projectForm, image: e.target.files[0]})} />
          <button type="submit">Add Project</button>
        </form>
      </section>

      <section>
        <h2>Add Client</h2>
        <form onSubmit={handleClientSubmit}>
          <input type="text" placeholder="Name" value={clientForm.name} onChange={e => setClientForm({...clientForm, name: e.target.value})} required />
          <textarea placeholder="Description" value={clientForm.description} onChange={e => setClientForm({...clientForm, description: e.target.value})} required />
          <input type="text" placeholder="Designation" value={clientForm.designation} onChange={e => setClientForm({...clientForm, designation: e.target.value})} required />
          <input type="text" placeholder="Company" value={clientForm.company} onChange={e => setClientForm({...clientForm, company: e.target.value})} required />
          <input type="file" onChange={e => setClientForm({...clientForm, image: e.target.files[0]})} />
          <button type="submit">Add Client</button>
        </form>
      </section>

      <section>
        <h2>Projects</h2>
        <button onClick={handleDeleteAllProjects}>Delete All Projects</button>
        <ul>
          {projects.map(p => (
            <li key={p._id}>
              {p.name} - {p.category}
              <button onClick={() => handleDeleteProject(p._id)}>Delete</button>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2>Clients</h2>
        <button onClick={handleDeleteAllClients}>Delete All Clients</button>
        <ul>
          {clients.map(c => (
            <li key={c._id}>
              {c.name} - {c.designation} at {c.company}
              <button onClick={() => handleDeleteClient(c._id)}>Delete</button>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2>Contact Forms</h2>
        <ul>
          {contacts.map(c => <li key={c._id}>{c.fullName} - {c.email} - {c.mobile} - {c.city}</li>)}
        </ul>
      </section>

      <section>
        <h2>Newsletter Subscribers</h2>
        <ul>
          {newsletters.map(n => <li key={n._id}>{n.email}</li>)}
        </ul>
      </section>
    </div>
  );
}

export default AdminPanel;