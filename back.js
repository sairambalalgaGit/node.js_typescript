
const express = require('express');

const app = express();

// GET route: Home
app.get('/', (req, res) => {
  res.send('Welcome to the homepage!');
});

// GET route: About
app.get('/about', (req, res) => {
  res.send('Learn more about us on this page.');
});

// Start the server
app.listen(3000, () => {
  console.log('Server is running at http://localhost:3000');
});