const express = require('express');
const path = require('path');
const bodyParser = require('body-parser');
const fetch = require('node-fetch');
const cookieParser = require('cookie-parser');
const fs = require('fs');

const app = express();
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));
app.use(cookieParser());

function renderView(view, data = {}) {
  let html = fs.readFileSync(path.join(__dirname, 'views', view), 'utf8');
  // Simple template engine
  Object.keys(data).forEach(key => {
    html = html.replace(new RegExp(`{{${key}}}`, 'g'), data[key]);
  });
  // Handle if/else blocks for error/searchResult
  html = html.replace(/{{#if (\w+)}}([\s\S]*?){{\/if}}/g, (m, key, content) => data[key] ? content : '');
  return fs.readFileSync(path.join(__dirname, 'views', 'layout.html'), 'utf8').replace('{{{body}}}', html);
}

const API_URL = 'http://localhost:3000/api';

app.get('/', (req, res) => {
  if (req.cookies.token) return res.redirect('/dashboard');
  res.send(renderView('login.html'));
});

app.post('/login', async (req, res) => {
  try {
    const response = await fetch(`${API_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: req.body.email, password: req.body.password })
    });
    if (!response.ok) {
      const error = (await response.json()).error || 'Falha ao autenticar';
      return res.send(renderView('login.html', { error }));
    }
    const { token, user } = await response.json();
    res.cookie('token', token);
    res.cookie('email', user.email);
    res.redirect('/dashboard');
  } catch {
    res.send(renderView('login.html', { error: 'Erro de conexão com a API' }));
  }
});

app.get('/dashboard', async (req, res) => {
  const token = req.cookies.token;
  const email = req.cookies.email;
  if (!token) return res.redirect('/');
  try {
    const response = await fetch(`${API_URL}/progress`, {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    if (!response.ok) {
      const error = (await response.json()).error || 'Erro ao consultar pontos';
      return res.send(renderView('dashboard.html', { email, points: 0, error }));
    }
    const { points } = await response.json();
    res.send(renderView('dashboard.html', { email, points }));
  } catch {
    res.send(renderView('dashboard.html', { email, points: 0, error: 'Erro de conexão com a API' }));
  }
});

app.post('/search', async (req, res) => {
  const token = req.cookies.token;
  const email = req.cookies.email;
  if (!token) return res.redirect('/');
  try {
    const response = await fetch(`${API_URL}/search`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ query: req.body.query })
    });
    if (!response.ok) {
      const error = (await response.json()).error || 'Erro ao pesquisar';
      return res.send(renderView('dashboard.html', { email, points: 0, error }));
    }
    const result = await response.json();
    res.send(renderView('dashboard.html', { email, points: result.points, searchResult: result }));
  } catch {
    res.send(renderView('dashboard.html', { email, points: 0, error: 'Erro de conexão com a API' }));
  }
});

app.post('/search/random', async (req, res) => {
  const token = req.cookies.token;
  const email = req.cookies.email;
  if (!token) return res.redirect('/');
  try {
    const response = await fetch(`${API_URL}/search/random`, {
      method: 'POST',
      headers: { 'Authorization': `Bearer ${token}` }
    });
    if (!response.ok) {
      const error = (await response.json()).error || 'Erro ao pesquisar aleatoriamente';
      return res.send(renderView('dashboard.html', { email, points: 0, error }));
    }
    const result = await response.json();
    res.send(renderView('dashboard.html', { email, points: result.points, searchResult: result }));
  } catch {
    res.send(renderView('dashboard.html', { email, points: 0, error: 'Erro de conexão com a API' }));
  }
});

app.post('/logout', (req, res) => {
  res.clearCookie('token');
  res.clearCookie('email');
  res.redirect('/');
});

app.listen(4000, () => {
  console.log('Web app running on port 4000');
});
