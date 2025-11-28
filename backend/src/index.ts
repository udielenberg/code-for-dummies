import express from 'express';
import cors from 'cors';
import authRoutes from './routes/auth';
import paymentRoutes from './routes/payments';
import { authenticateToken } from './middleware';

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

// Auth routes (no authentication required)
app.use('/', authRoutes);

// Payment routes (authentication required)
app.use('/payments', authenticateToken, paymentRoutes);

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
