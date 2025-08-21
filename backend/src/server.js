import 'dotenv/config'; // Load environment variables from .env file
import express from 'express';
import cors from 'cors';
import notesRoutes from './routes/notesroutes.js';
import {connectDB} from './config/db.js';
import rateLimiter from '../middleware/ratelimiter.js';

// Express App
const app = express();

// CORS middleware
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  credentials: true
}));

app.use(express.json()); // Middleware to parse JSON bodies

app.use(rateLimiter); // Apply rate limiting middleware

app.use((req, res, next) => {
    console.log(`Request Method: ${req.method}, Request URL: ${req.url}`);
    next();
});

// Health check endpoint
app.get('/health', (req, res) => {
    res.status(200).json({ status: 'OK', timestamp: new Date().toISOString() });
});

app.use('/api/notes', notesRoutes);

connectDB().then(() => {
    app.listen(process.env.PORT,()=> {
    console.log('Listening on port ' + process.env.PORT)
});
});

