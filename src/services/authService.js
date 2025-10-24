const jwt = require('jsonwebtoken');
const SECRET = 'bing_rewards_secret';
const { users } = require('./db');

function authenticate(email, password) {
  const user = users.find(u => u.email === email && u.password === password);
  if (!user) return null;
  const token = jwt.sign({ id: user.id, email: user.email }, SECRET, { expiresIn: '2h' });
  return { token, user };
}

function verifyToken(token) {
  try {
    return jwt.verify(token, SECRET);
  } catch {
    return null;
  }
}

module.exports = { authenticate, verifyToken, SECRET };
