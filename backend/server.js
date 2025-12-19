const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const multer = require('multer');
const sharp = require('sharp');
const path = require('path');

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/portfolio', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

// Models
const ProjectSchema = new mongoose.Schema({
  name: String,
  description: String,
  image: String,
  category: String,
});

const ClientSchema = new mongoose.Schema({
  name: String,
  description: String,
  designation: String,
  image: String,
  company: String,
});

const ContactSchema = new mongoose.Schema({
  fullName: String,
  email: String,
  mobile: String,
  city: String,
});

const NewsletterSchema = new mongoose.Schema({
  email: String,
});

const Project = mongoose.model('Project', ProjectSchema);
const Client = mongoose.model('Client', ClientSchema);
const Contact = mongoose.model('Contact', ContactSchema);
const Newsletter = mongoose.model('Newsletter', NewsletterSchema);

// Sample data
const sampleProjects = [
  { name: 'E-commerce Website', description: 'A full-featured online store with payment integration.', image: 'https://via.placeholder.com/450x350?text=E-commerce', category: 'Web Development' },
  { name: 'Mobile App', description: 'Cross-platform mobile application for productivity.', image: 'https://via.placeholder.com/450x350?text=Mobile+App', category: 'Mobile Development' },
  { name: 'Portfolio Site', description: 'Personal portfolio website with modern design.', image: 'https://via.placeholder.com/450x350?text=Portfolio', category: 'Web Design' },
];

const sampleClients = [
  { name: 'John Doe', description: 'Excellent service and timely delivery.', designation: 'CEO', company: 'TechCorp', image: 'https://via.placeholder.com/450x350?text=John+Doe' },
  { name: 'Jane Smith', description: 'Highly professional team, great results.', designation: 'Designer', company: 'Creative Inc', image: 'https://via.placeholder.com/450x350?text=Jane+Smith' },
  { name: 'Bob Johnson', description: 'Outstanding work on our project.', designation: 'Manager', company: 'BizSolutions', image: 'https://via.placeholder.com/450x350?text=Bob+Johnson' },
];

// Insert sample data if collections are empty
Project.find().then(projects => {
  if (projects.length === 0) {
    Project.insertMany(sampleProjects);
  } else {
    // Update existing with images if missing
    projects.forEach((p, i) => {
      if (!p.image) {
        Project.findByIdAndUpdate(p._id, { image: sampleProjects[i % sampleProjects.length].image });
      }
    });
  }
});

Client.find().then(clients => {
  if (clients.length === 0) {
    Client.insertMany(sampleClients);
  } else {
    // Update existing with images if missing
    clients.forEach((c, i) => {
      if (!c.image) {
        Client.findByIdAndUpdate(c._id, { image: sampleClients[i % sampleClients.length].image });
      }
    });
  }
});

// Multer setup for image upload
const storage = multer.memoryStorage();
const upload = multer({ storage });

// Routes
app.get('/api/projects', async (req, res) => {
  const projects = await Project.find();
  res.json(projects);
});

app.post('/api/projects', upload.single('image'), async (req, res) => {
  const { name, description, category } = req.body;
  let imagePath = '';
  if (req.file) {
    const filename = Date.now() + '.jpg';
    imagePath = `/uploads/${filename}`;
    await sharp(req.file.buffer)
      .resize(450, 350)
      .jpeg({ quality: 90 })
      .toFile(path.join(__dirname, 'uploads', filename));
  }
  const project = new Project({ name, description, category, image: imagePath });
  await project.save();
  res.json(project);
});

app.get('/api/clients', async (req, res) => {
  const clients = await Client.find();
  res.json(clients);
});

app.post('/api/clients', upload.single('image'), async (req, res) => {
  const { name, description, designation, company } = req.body;
  let imagePath = '';
  if (req.file) {
    const filename = Date.now() + '.jpg';
    imagePath = `/uploads/${filename}`;
    await sharp(req.file.buffer)
      .resize(450, 350)
      .jpeg({ quality: 90 })
      .toFile(path.join(__dirname, 'uploads', filename));
  }
  const client = new Client({ name, description, designation, company, image: imagePath });
  await client.save();
  res.json(client);
});

app.post('/api/contact', async (req, res) => {
  const contact = new Contact(req.body);
  await contact.save();
  res.json({ message: 'Contact form submitted' });
});

app.get('/api/contacts', async (req, res) => {
  const contacts = await Contact.find();
  res.json(contacts);
});

app.post('/api/newsletter', async (req, res) => {
  const { email } = req.body;
  const newsletter = new Newsletter({ email });
  await newsletter.save();
  res.json({ message: 'Subscribed' });
});

app.delete('/api/projects/:id', async (req, res) => {
  await Project.findByIdAndDelete(req.params.id);
  res.json({ message: 'Project deleted' });
});

app.delete('/api/projects', async (req, res) => {
  await Project.deleteMany({});
  res.json({ message: 'All projects deleted' });
});

app.delete('/api/clients', async (req, res) => {
  await Client.deleteMany({});
  res.json({ message: 'All clients deleted' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));