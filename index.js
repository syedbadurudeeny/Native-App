require('dotenv').config();
const express = require('express');
const cors = require('cors');
const moviesRouter = require('./routers/movieRouter');
const reviewsRouter = require('./routers/reviewRouter');

const app = express();
app.use(cors());
app.use(express.json());

app.use('/images', express.static('public/images'));


app.use('/api/movies', moviesRouter);
app.use('/api/reviews', reviewsRouter);

app.get('/api/health', (req, res) => res.json({ status: 'ok' }));

const port = process.env.PORT || 5000;
app.listen(port, () => console.log(`Backend running on http://localhost:${port}`));
