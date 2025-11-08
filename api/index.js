import express from 'express';
import connectDB from '../config/db.js';
import authRoutes from '../routes/auth.routes.js';
import bookRoutes from '../routes/book.routes.js';
import orderRoutes from '../routes/order.routes.js';
import aiRoutes from "../routes/ai.routes.js";

const app = express();

// Middleware
app.use(express.json());

// Connect to MongoDB
connectDB();

const PORT = 3000;

// Default route
app.get('/', (req, res) => {
  res.send('Book Store API is running!');
});

// API routes
app.use('/api/auth', authRoutes);
app.use('/api/books', bookRoutes);
app.use('/api/order', orderRoutes);
app.use('/api/ai', aiRoutes);


// Start server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
