const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const swaggerSetup = require('./config/swagger');

const authRoutes = require('./routes/auth.routes');
const expenseRoutes = require('./routes/expense.routes');

const app = express();

app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/expenses', expenseRoutes);

// Swagger
swaggerSetup(app);

// Health
app.get('/health', (_, res) => res.json({ status: 'ok' }));

// Error handler
app.use((err, req, res, next) => {
  console.error('Unhandled Error:', err);
  res.status(err.status || 500).json({ message: err.message || 'Internal Server Error' });
});

module.exports = app;
