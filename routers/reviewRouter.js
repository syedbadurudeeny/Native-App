const express = require('express');
const router = express.Router();
const { body, param } = require('express-validator');
const { getReviewsByMovie, addReview } = require('../controllers/reviewController');

router.get('/movie/:movieId', [param('movieId').isInt()], getReviewsByMovie);

router.post(
  '/',
  [
    body('movie_id').isInt(),
    body('author').notEmpty(),
    body('rating').isInt({ min: 1, max: 10 }),
    body('comment').notEmpty()
  ],
  addReview
);

module.exports = router;
