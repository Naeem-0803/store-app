const { pool } = require('../config/db');

// GET /api/owner/dashboard
const getOwnerDashboard = async (req, res) => {
  const ownerId = req.user.id;

  try {
    // Find store belonging to this owner
    const [stores] = await pool.query(
      'SELECT id, name FROM stores WHERE owner_id = ? LIMIT 1',
      [ownerId]
    );

    if (!stores.length) {
      return res.json({ averageRating: 0, totalRatings: 0, ratings: [], storeName: null });
    }

    const store = stores[0];

    // Get all ratings with user info
    const [ratings] = await pool.query(
      `SELECT u.name, u.email, r.rating, r.created_at as createdAt
       FROM ratings r
       JOIN users u ON r.user_id = u.id
       WHERE r.store_id = ?
       ORDER BY r.created_at DESC`,
      [store.id]
    );

    const averageRating = ratings.length
      ? (ratings.reduce((sum, r) => sum + r.rating, 0) / ratings.length).toFixed(1)
      : 0;

    res.json({
      storeName: store.name,
      averageRating: parseFloat(averageRating),
      totalRatings: ratings.length,
      ratings,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = { getOwnerDashboard };
