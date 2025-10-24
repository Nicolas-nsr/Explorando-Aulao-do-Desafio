const { searches, users } = require('../services/db');
const Search = require('../models/search');

function getRandomQuery() {
  const items = ['cat', 'dog', 'car', 'music', 'news', 'weather', 'movie', 'game', 'food', 'travel'];
  return items[Math.floor(Math.random() * items.length)];
}

exports.search = (req, res) => {
  const { query } = req.body;
  const userId = req.user.id;
  const search = new Search(searches.length + 1, userId, query, Date.now());
  searches.push(search);
  const user = users.find(u => u.id === userId);
  user.points += 5;
  res.json({ searchId: search.id, query: search.query, points: user.points });
};

exports.randomSearch = (req, res) => {
  const userId = req.user.id;
  const query = getRandomQuery();
  const search = new Search(searches.length + 1, userId, query, Date.now());
  searches.push(search);
  const user = users.find(u => u.id === userId);
  user.points += 5;
  res.json({ searchId: search.id, query: search.query, points: user.points });
};

exports.progress = (req, res) => {
  const userId = req.user.id;
  const user = users.find(u => u.id === userId);
  res.json({ points: user.points });
};
