const { authenticate } = require('../services/authService');
const { users } = require('../services/db');
const User = require('../models/user');

exports.login = (req, res) => {
  const { email, password } = req.body;
  const result = authenticate(email, password);
  if (!result) return res.status(401).json({ error: 'Invalid credentials' });
  res.json({ token: result.token, user: { id: result.user.id, email: result.user.email, points: result.user.points } });
};

exports.register = (req, res) => {
  const { email, password } = req.body;
  if (users.find(u => u.email === email)) return res.status(409).json({ error: 'User already exists' });
  const user = new User(users.length + 1, email, password);
  users.push(user);
  res.status(201).json({ id: user.id, email: user.email, points: user.points });
};
