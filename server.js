








// Simple Node.js server to save parent support network form submissions

const express = require('express');
const fs = require('fs');
const path = require('path');
const cors = require('cors');
const app = express();
const PORT = process.env.PORT || 3000;


// Enable CORS for development (optional, remove if not needed)
app.use(cors());

app.use(express.json());
app.use(express.urlencoded({ extended: true }));


// Serve static files (your web app)
app.use(express.static(path.join(__dirname)));


// Helper: sanitize input (basic)
function sanitize(str) {
  return String(str).replace(/[\r\n\t]/g, ' ').trim();
}

// API endpoint to save form data
app.post('/api/join-community', (req, res) => {
  let { name, email } = req.body;
  name = sanitize(name);
  email = sanitize(email || '');
  if (!name || name.length < 2) {
    return res.status(400).json({ error: 'Name is required and must be at least 2 characters.' });
  }
  if (email && !/^\S+@\S+\.\S+$/.test(email)) {
    return res.status(400).json({ error: 'Invalid email address.' });
  }
  const line = `${new Date().toISOString()} | Name: ${name} | Email: ${email || 'N/A'}\n`;
  const filePath = path.join(__dirname, 'parent-joins.txt');
  fs.appendFile(filePath, line, err => {
    if (err) {
      console.error('Error writing to file:', err);
      return res.status(500).json({ error: 'Failed to save data' });
    }
    res.json({ success: true });
  });
});

// API endpoint to view all submissions (for admin/testing)
app.get('/api/join-community', (req, res) => {
  const filePath = path.join(__dirname, 'parent-joins.txt');
  fs.readFile(filePath, 'utf8', (err, data) => {
    if (err) {
      if (err.code === 'ENOENT') return res.json({ submissions: [] });
      return res.status(500).json({ error: 'Failed to read data' });
    }
    const submissions = data.trim().split('\n').filter(Boolean);
    res.json({ submissions });
  });
});

// API endpoint to save feedback
app.post('/api/feedback', (req, res) => {
  let { name, email, feedback } = req.body;
  name = sanitize(name);
  email = sanitize(email || '');
  feedback = sanitize(feedback);

  if (!name || name.length < 2) {
    return res.status(400).json({ error: 'Name is required and must be at least 2 characters.' });
  }
  if (!feedback || feedback.length < 10) {
    return res.status(400).json({ error: 'Feedback is required and must be at least 10 characters.' });
  }
  if (email && !/^\S+@\S+\.\S+$/.test(email)) {
    return res.status(400).json({ error: 'Invalid email address.' });
  }

  const line = `${new Date().toISOString()} | Name: ${name} | Email: ${email || 'N/A'} | Feedback: ${feedback}\n`;
  const filePath = path.join(__dirname, 'feedback.txt');

  fs.appendFile(filePath, line, err => {
    if (err) {
      console.error('Error writing to file:', err);
      return res.status(500).json({ error: 'Failed to save feedback' });
    }
    res.json({ success: true });
  });
});


// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Not found' });
});

// Error handler
app.use((err, req, res, next) => {
  console.error('Server error:', err);
  res.status(500).json({ error: 'Internal server error' });
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});



 



 