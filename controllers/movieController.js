const pool = require('../config/db');
const { validationResult } = require('express-validator');

exports.getMoviesPagination = async (req, res) => {
  try {
    const page = Math.max(1, parseInt(req.query.page || '1'));
    const limit = Math.max(1, parseInt(req.query.limit || '20'));
    const offset = (page - 1) * limit;

    const [rows] = await pool.query(
      'SELECT SQL_CALC_FOUND_ROWS * FROM movies ORDER BY title LIMIT ? OFFSET ?',
      [limit, offset]
    );
    const [[{ 'FOUND_ROWS()': total }]] = await pool.query('SELECT FOUND_ROWS()');

    res.json({ data: rows, page, limit, total });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch movies' });
  }
};

exports.getMovieById = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

    const id = Number(req.params.id);
    const [[movie]] = await pool.query('SELECT * FROM movies WHERE id = ?', [id]);
    if (!movie) return res.status(404).json({ error: 'Movie not found' });

    const [[stats]] = await pool.query(
      'SELECT COUNT(*) AS review_count, IFNULL(ROUND(AVG(rating),1),0) AS avg_rating FROM reviews WHERE movie_id = ?',
      [id]
    );

    res.json({ movie, stats });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch movie details' });
  }
};
