const express = require('express');
const cors    = require('cors');
const recordsRouter = require('./routes/records');

const app  = express();
const PORT = process.env.PORT || 3001;

// Restrict CORS to the React dev server origin only.
// In production this would be the deployed frontend URL.
app.use(cors({
  origin: 'http://localhost:5173',
}));

app.use(express.json());

app.use('/api/records', recordsRouter);

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Express identifies error-handling middleware by its 4-parameter signature.
// Omitting any parameter means it won't be treated as an error handler.
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: 'Internal server error.' });
});

app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});