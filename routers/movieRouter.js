const express = require('express');
const router = express.Router();
const { param } = require('express-validator');
const { getMoviesPagination, getMovieById } = require('../controllers/movieController');

router.get('/', getMoviesPagination);
router.get('/:id', [param('id').isInt()], getMovieById);

module.exports = router;
