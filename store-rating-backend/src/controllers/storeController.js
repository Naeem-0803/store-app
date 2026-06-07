const { pool } = require('../config/db');

// GET /api/stores  (for normal users — includes their own rating)
const getStores = async (req, res) => {
  const { search } = req.query;
  const userId = req.user.id;

  let query = `
    SELECT
      s.id, s.name, s.address,
      COALESCE(AVG(r.rating), 0) as averageRating,
      MAX(CASE WHEN r.user_id = ? THEN r.rating END) as userRating
    FROM stores s
    LEFT JOIN ratings r ON s.id = r.store_id
    WHERE 1=1
  `;
  const params = [userId];

  if (search) {
    query += ` AND (s.name LIKE ? OR s.address LIKE ?)`;
    params.push(`%${search}%`, `%${search}%`);
  }

  query += ` GROUP BY s.id ORDER BY s.name ASC`;

  try {
    const [rows] = await pool.query(query, params);
    res.json(rows.map(r => ({
      ...r,
      averageRating: parseFloat(r.averageRating).toFixed(1),
      userRating: r.userRating || null,
    })));
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

// POST /api/stores/:storeId/ratings
const submitRating = async (req, res) => {
  const { storeId } = req.params;
  const { rating } = req.body;
  const userId = req.user.id;

  if (!rating || rating < 1 || rating > 5) {
    return res.status(400).json({ message: 'Rating must be between 1 and 5' });
  }

  try {
    const [store] = await pool.query('SELECT id FROM stores WHERE id = ?', [storeId]);
    if (!store.length) return res.status(404).json({ message: 'Store not found' });

    const [existing] = await pool.query(
      'SELECT id FROM ratings WHERE store_id = ? AND user_id = ?',
      [storeId, userId]
    );
    if (existing.length) return res.status(409).json({ message: 'You have already rated this store. Use PUT to update.' });

    await pool.query(
      'INSERT INTO ratings (store_id, user_id, rating) VALUES (?, ?, ?)',
      [storeId, userId, rating]
    );
    res.status(201).json({ message: 'Rating submitted successfully' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

// PUT /api/stores/:storeId/ratings
const updateRating = async (req, res) => {
  const { storeId } = req.params;
  const { rating } = req.body;
  const userId = req.user.id;

  if (!rating || rating < 1 || rating > 5) {
    return res.status(400).json({ message: 'Rating must be between 1 and 5' });
  }

  try {
    const [existing] = await pool.query(
      'SELECT id FROM ratings WHERE store_id = ? AND user_id = ?',
      [storeId, userId]
    );
    if (!existing.length) return res.status(404).json({ message: 'No existing rating found. Use POST to submit.' });

    await pool.query(
      'UPDATE ratings SET rating = ? WHERE store_id = ? AND user_id = ?',
      [rating, storeId, userId]
    );
    res.json({ message: 'Rating updated successfully' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = { getStores, submitRating, updateRating };
