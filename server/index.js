import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import connectDB from './config/db.js';
import authRoutes from './routes/auth.js';
import planRoutes from './routes/plan.js';
import chatRoutes from './routes/chat.js';

dotenv.config();
const app = express();
const PORT = process.env.PORT || 5000;

connectDB();
app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.json({ message: 'Planora API is online.' });
});
app.use('/api/auth', authRoutes);
app.use('/api/plan', planRoutes);
app.use('/api/chat', chatRoutes);

app.listen(PORT, () => {
  console.log(`Planora server listening on port ${PORT}`);
});
