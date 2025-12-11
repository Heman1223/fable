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
// Configure CORS for production domains
const allowedOrigins = [
  'http://localhost:5173',
  'http://localhost:3000',
  'https://fable-blond.vercel.app',
  'https://fable-git-main-heman1223s-projects.vercel.app',
  'https://fable-3wnmwjr22-heman1223s-projects.vercel.app'
];

app.use(cors({
  origin: function (origin, callback) {
    // Allow requests with no origin (like mobile apps or curl requests)
    if (!origin) return callback(null, true);

    if (allowedOrigins.indexOf(origin) !== -1 || origin.endsWith('.vercel.app')) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  },
  credentials: true
}));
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
