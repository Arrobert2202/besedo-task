const express = require('express');
const cors    = require('cors');
const recordsRouter = require('./routes/records');

const app = express();

app.use(cors({ origin: 'http://localhost:5173' }));

app.use(express.json());

app.use('/api/records', recordsRouter);

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: 'Internal server error.' });
});

module.exports = app;
