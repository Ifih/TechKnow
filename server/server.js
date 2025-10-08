// --- Dependencies ---
const express = require('express');
const path = require('path');
const cors = require('cors');
const { courses, users, user_progress } = require('./mockDB');

// --- App Initialization ---
const app = express();
const PORT = 3000;

app.use(cors()); // Allow cross-origin requests from the front-end
app.use(express.json()); // for parsing application/json

// Serve static files from the 'public' directory
const publicPath = path.join(__dirname, '..', 'public');
app.use(express.static(publicPath));

// --- API Endpoints ---

// GET /api/courses - Fetches all courses.
app.get('/api/courses', (req, res) => {
  res.json(courses);
});

// GET /api/courses/:id - Fetches a single course by its ID.
app.get('/api/courses/:id', (req, res) => {
  const course = courses.find(c => c.id === parseInt(req.params.id));
  if (course) {
    res.json(course);
  } else {
    res.status(404).send('Course not found');
  }
});

// --- Auth Endpoints ---

// POST /api/auth/signup - Handles new user registration.
app.post('/api/auth/signup', (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({ message: 'All fields are required' });
  }

  if (users.find(u => u.email === email)) {
    return res.status(409).json({ message: 'User with this email already exists' });
  }

  // In a real app, you would hash the password. For this mock, we store it as-is.
  const newUser = { id: users.length + 1, name, email, password };
  users.push(newUser);

  // Return user object without the password
  res.status(201).json({ id: newUser.id, name: newUser.name, email: newUser.email });
});

// POST /api/auth/login - Handles user authentication.
app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;
  const user = users.find(u => u.email === email && u.password === password);

  if (user) {
    // Return user object without the password
    res.json({ id: user.id, name: user.name, email: user.email });
  } else {
    res.status(401).json({ message: 'Invalid email or password' });
  }
});

// --- Server Startup ---
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});