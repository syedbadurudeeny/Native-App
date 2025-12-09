const pool = require('../config/db');
const { validationResult } = require('express-validator');

exports.getReviewsByMovie = async (req, res) => {
  try {
    const movieId = Number(req.params.movieId);
    const [rows] = await pool.query(
      'SELECT * FROM reviews WHERE movie_id = ? ORDER BY created_at DESC',
      [movieId]
    );
    res.json({ data: rows });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch reviews' });
  }
};

exports.addReview = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

    const { movie_id, author, rating, comment } = req.body;
    await pool.query(
      'INSERT INTO reviews (movie_id, author, rating, comment, created_at) VALUES (?, ?, ?, ?, NOW())',
      [movie_id, author, rating, comment]
    );
    res.json({ message: 'Review added!' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to add review' });
  }
};
