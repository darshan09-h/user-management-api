const express = require('express');
const router = express.Router();

let users = [];

// Validation helper
function validateUser(user) {
  return user.name && user.email && /\S+@\S+\.\S+/.test(user.email);
}

// GET all users
router.get('/', (req, res) => {
  res.json(users);
});

// POST new user
router.post('/', (req, res) => {
  const user = req.body;
  if (!validateUser(user)) {
    return res.status(400).json({ error: 'Invalid user data' });
  }
  user.id = users.length + 1;
  users.push(user);
  res.status(201).json(user);
});

// PUT update user
router.put('/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const user = users.find(u => u.id === id);
  if (!user) return res.status(404).json({ error: 'User not found' });

  const updatedUser = req.body;
  if (!validateUser(updatedUser)) {
    return res.status(400).json({ error: 'Invalid user data' });
  }

  user.name = updatedUser.name;
  user.email = updatedUser.email;
  res.json(user);
});

// DELETE user
router.delete('/:id', (req, res) => {
  const id = parseInt(req.params.id);
  users = users.filter(u => u.id !== id);
  res.json({ message: 'User deleted' });
});

module.exports = router;
