const express = require('express');
const rateLimit = require("express-rate-limit");
require('dotenv').config();

const db = require('./config/db');
const userModel = require('./modules/userModel');
const userRoutes = require('./routes/userRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json());

// rate limit
const limiter = rateLimit({
  windowMs : 2 * 60 * 1000,
  limit : 2
})

//app.use("/api",limiter)
// Routes
app.use('/api/users', userRoutes);

app.get('/', (req, res) => {
  res.send('API is running');
});

const startServer = async () => {
  try {
    await db.query('SELECT NOW()'); // test connection
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (err) {
    console.error('Failed to start server:', err);
    process.exit(1);
  }
};

startServer();
