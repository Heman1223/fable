require('dotenv').config();
const express = require('express');
const cors = require('cors');

// Import DB connect function
const connectDB = require('./src/utils/db');

// Import routes
const authRoutes = require('./src/routes/auth');
const achievementRoutes = require('./src/routes/achievements');
const profileRoutes = require('./src/routes/profile');
const discoverRoutes = require('./src/routes/discover');
console.log("AUTH ROUTES EXPORT:", authRoutes);


const app = express();

// ---------------------------------------------
// CONNECT DATABASE FIRST
// ---------------------------------------------
connectDB();

// ---------------------------------------------
// IMPORTANT: MIDDLEWARE MUST COME BEFORE ROUTES
// ---------------------------------------------
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ---------------------------------------------
// DEBUG ROUTE (POST TEST)
// ---------------------------------------------
app.post('/test', (req, res) => {
  res.json({ message: 'POST is working correctly' });
});

// ---------------------------------------------
// HEALTH CHECK
// ---------------------------------------------
app.get('/health', (req, res) => {
  res.json({ status: 'OK', message: 'LifeQuest API is running' });
});

// ---------------------------------------------
// REGISTER ROUTES
// ---------------------------------------------
app.use('/auth', authRoutes);
app.use('/achievements', achievementRoutes);
app.use('/profile', profileRoutes);
app.use('/discover', discoverRoutes);

// ---------------------------------------------
// GLOBAL ERROR HANDLER
// ---------------------------------------------
app.use((err, req, res, next) => {
  console.error('ERROR:', err.stack);
  res.status(err.status || 500).json({
    error: err.message || 'Internal Server Error'
  });
});

// ---------------------------------------------
// START SERVER
// ---------------------------------------------
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log('THIS IS THE CORRECT SERVER FILE');
  console.log(`🚀 LifeQuest server running on port ${PORT}`);
});
