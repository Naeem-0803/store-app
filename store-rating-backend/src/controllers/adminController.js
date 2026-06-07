const bcrypt = require('bcryptjs');
const { pool } = require('../config/db');

// GET /api/admin/stats
const getStats = async (req, res) => {
  try {
    const [[{ totalUsers }]] = await pool.query(`SELECT COUNT(*) as totalUsers FROM users WHERE role != 'admin' OR role = 'admin'`);
    const [[{ totalStores }]] = await pool.query(`SELECT COUNT(*) as totalStores FROM stores`);
    const [[{ totalRatings }]] = await pool.query(`SELECT COUNT(*) as totalRatings FROM ratings`);
    res.json({ totalUsers, totalStores, totalRatings });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

// GET /api/admin/users
const getUsers = async (req, res) => {
  const { name, email, address, role } = req.query;
  let query = `SELECT id, name, email, address, role, created_at FROM users WHERE 1=1`;
  const params = [];

  if (name) { query += ` AND name LIKE ?`; params.push(`%${name}%`); }
  if (email) { query += ` AND email LIKE ?`; params.push(`%${email}%`); }
  if (address) { query += ` AND address LIKE ?`; params.push(`%${address}%`); }
  if (role) { query += ` AND role = ?`; params.push(role); }
  query += ` ORDER BY name ASC`;

  try {
    const [rows] = await pool.query(query, params);
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

// GET /api/admin/users/:id
const getUserById = async (req, res) => {
  try {
    const [rows] = await pool.query(
      `SELECT id, name, email, address, role FROM users WHERE id = ?`,
      [req.params.id]
    );
    if (!rows.length) return res.status(404).json({ message: 'User not found' });

    const user = rows[0];

    // If store owner, attach their store's average rating
    if (user.role === 'owner') {
      const [stores] = await pool.query(
        `SELECT s.id, COALESCE(AVG(r.rating), 0) as averageRating
         FROM stores s
         LEFT JOIN ratings r ON s.id = r.store_id
         WHERE s.owner_id = ?
         GROUP BY s.id`,
        [user.id]
      );
      user.storeRating = stores.length ? parseFloat(stores[0].averageRating).toFixed(1) : null;
    }

    res.json(user);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

// POST /api/admin/users
const createUser = async (req, res) => {
  const { name, email, password, address, role } = req.body;
  const allowedRoles = ['admin', 'user', 'owner'];
  if (!allowedRoles.includes(role)) return res.status(400).json({ message: 'Invalid role' });

  try {
    const [existing] = await pool.query('SELECT id FROM users WHERE email = ?', [email]);
    if (existing.length) return res.status(409).json({ message: 'Email already registered' });

    const hashed = await bcrypt.hash(password, 10);
    const [result] = await pool.query(
      'INSERT INTO users (name, email, password, address, role) VALUES (?, ?, ?, ?, ?)',
      [name, email, hashed, address, role]
    );
    res.status(201).json({ id: result.insertId, name, email, address, role });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

// GET /api/admin/stores
const getStores = async (req, res) => {
  const { name, address } = req.query;
  let query = `
    SELECT s.id, s.name, s.email, s.address, s.owner_id,
           COALESCE(AVG(r.rating), 0) as averageRating
    FROM stores s
    LEFT JOIN ratings r ON s.id = r.store_id
    WHERE 1=1
  `;
  const params = [];
  if (name) { query += ` AND s.name LIKE ?`; params.push(`%${name}%`); }
  if (address) { query += ` AND s.address LIKE ?`; params.push(`%${address}%`); }
  query += ` GROUP BY s.id ORDER BY s.name ASC`;

  try {
    const [rows] = await pool.query(query, params);
    res.json(rows.map(r => ({ ...r, averageRating: parseFloat(r.averageRating).toFixed(1) })));
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

// POST /api/admin/stores
const createStore = async (req, res) => {
  const { name, email, address, owner_id } = req.body;
  try {
    // If owner_id provided, verify the user exists and is an owner
    if (owner_id) {
      const [ownerRows] = await pool.query(`SELECT id FROM users WHERE id = ? AND role = 'owner'`, [owner_id]);
      if (!ownerRows.length) return res.status(400).json({ message: 'Invalid owner ID' });
    }

    const [result] = await pool.query(
      'INSERT INTO stores (name, email, address, owner_id) VALUES (?, ?, ?, ?)',
      [name, email, address, owner_id || null]
    );
    res.status(201).json({ id: result.insertId, name, email, address, owner_id });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = { getStats, getUsers, getUserById, createUser, getStores, createStore };
