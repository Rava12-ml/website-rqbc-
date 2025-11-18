require('dotenv').config();
const express = require('express');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');
const mysql = require('mysql2/promise');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(bodyParser.json());

const PORT = process.env.PORT || 4000;
const JWT_SECRET = process.env.JWT_SECRET || 'change_this_secret';

async function getPool() {
  return mysql.createPool({
    host: process.env.DB_HOST || 'localhost',
    port: parseInt(process.env.DB_PORT || '3306', 10),
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASS || '',
    database: process.env.DB_NAME || 'rqbc_app',
    waitForConnections: true,
    connectionLimit: 10,
  });
}

function authMiddleware(req, res, next) {
  const auth = req.headers.authorization;
  if (!auth || !auth.startsWith('Bearer ')) return res.status(401).json({ message: 'Unauthorized' });
  const token = auth.split(' ')[1];
  try {
    const payload = jwt.verify(token, JWT_SECRET);
    req.admin = payload;
    next();
  } catch (err) {
    return res.status(401).json({ message: 'Invalid token' });
  }
}

// Admin login
app.post('/api/admin/login', async (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) return res.status(400).json({ message: 'username and password required' });
  const pool = await getPool();
  const [rows] = await pool.query('SELECT * FROM admins WHERE username = ?', [username]);
  const admin = rows[0];
  if (!admin) return res.status(401).json({ message: 'Invalid credentials' });
  const match = await bcrypt.compare(password, admin.password_hash);
  if (!match) return res.status(401).json({ message: 'Invalid credentials' });
  const token = jwt.sign({ id: admin.id, username: admin.username }, JWT_SECRET, { expiresIn: '8h' });
  res.json({ token });
});

// Programs CRUD
app.get('/api/programs', async (req, res) => {
  const pool = await getPool();
  const [rows] = await pool.query('SELECT * FROM programs WHERE active = 1 ORDER BY created_at DESC');
  res.json(rows);
});

app.get('/api/admin/programs', authMiddleware, async (req, res) => {
  const pool = await getPool();
  const [rows] = await pool.query('SELECT * FROM programs ORDER BY created_at DESC');
  res.json(rows);
});

app.post('/api/admin/programs', authMiddleware, async (req, res) => {
  const { title, description, active } = req.body;
  const pool = await getPool();
  const [result] = await pool.query('INSERT INTO programs (title, description, active) VALUES (?, ?, ?)', [title, description, active ? 1 : 0]);
  res.json({ id: result.insertId });
});

app.put('/api/admin/programs/:id', authMiddleware, async (req, res) => {
  const id = req.params.id;
  const { title, description, active } = req.body;
  const pool = await getPool();
  await pool.query('UPDATE programs SET title = ?, description = ?, active = ? WHERE id = ?', [title, description, active ? 1 : 0, id]);
  res.json({ ok: true });
});

app.delete('/api/admin/programs/:id', authMiddleware, async (req, res) => {
  const id = req.params.id;
  const pool = await getPool();
  await pool.query('DELETE FROM programs WHERE id = ?', [id]);
  res.json({ ok: true });
});

// Activities CRUD
app.get('/api/activities', async (req, res) => {
  const pool = await getPool();
  const [rows] = await pool.query('SELECT * FROM activities ORDER BY date DESC');
  res.json(rows);
});

app.post('/api/admin/activities', authMiddleware, async (req, res) => {
  const { title, description, date } = req.body;
  const pool = await getPool();
  const [result] = await pool.query('INSERT INTO activities (title, description, date) VALUES (?, ?, ?)', [title, description, date]);
  res.json({ id: result.insertId });
});

app.put('/api/admin/activities/:id', authMiddleware, async (req, res) => {
  const id = req.params.id;
  const { title, description, date } = req.body;
  const pool = await getPool();
  await pool.query('UPDATE activities SET title = ?, description = ?, date = ? WHERE id = ?', [title, description, date, id]);
  res.json({ ok: true });
});

app.delete('/api/admin/activities/:id', authMiddleware, async (req, res) => {
  const id = req.params.id;
  const pool = await getPool();
  await pool.query('DELETE FROM activities WHERE id = ?', [id]);
  res.json({ ok: true });
});

// Testimonials CRUD
app.get('/api/testimonials', async (req, res) => {
  const pool = await getPool();
  const [rows] = await pool.query('SELECT * FROM testimonials ORDER BY created_at DESC');
  res.json(rows);
});

app.post('/api/admin/testimonials', authMiddleware, async (req, res) => {
  const { name, message } = req.body;
  const pool = await getPool();
  const [result] = await pool.query('INSERT INTO testimonials (name, message) VALUES (?, ?)', [name, message]);
  res.json({ id: result.insertId });
});

app.put('/api/admin/testimonials/:id', authMiddleware, async (req, res) => {
  const id = req.params.id;
  const { name, message } = req.body;
  const pool = await getPool();
  await pool.query('UPDATE testimonials SET name = ?, message = ? WHERE id = ?', [name, message, id]);
  res.json({ ok: true });
});

app.delete('/api/admin/testimonials/:id', authMiddleware, async (req, res) => {
  const id = req.params.id;
  const pool = await getPool();
  await pool.query('DELETE FROM testimonials WHERE id = ?', [id]);
  res.json({ ok: true });
});

// Donations (create public, admin list/delete)
app.post('/api/donations', async (req, res) => {
  const { donor_name, amount, message } = req.body;
  const pool = await getPool();
  const [result] = await pool.query('INSERT INTO donations (donor_name, amount, message) VALUES (?, ?, ?)', [donor_name, amount, message]);
  res.json({ id: result.insertId });
});

app.get('/api/admin/donations', authMiddleware, async (req, res) => {
  const pool = await getPool();
  const [rows] = await pool.query('SELECT * FROM donations ORDER BY created_at DESC');
  res.json(rows);
});

app.delete('/api/admin/donations/:id', authMiddleware, async (req, res) => {
  const id = req.params.id;
  const pool = await getPool();
  await pool.query('DELETE FROM donations WHERE id = ?', [id]);
  res.json({ ok: true });
});

// Health
app.get('/api/health', (req, res) => res.json({ ok: true }));

app.listen(PORT, () => console.log(`API listening on http://localhost:${PORT}`));
