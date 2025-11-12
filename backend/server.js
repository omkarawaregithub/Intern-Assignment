import express from 'express';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import cors from 'cors';
import candidateRoutes from './Routes/candidateRoutes.js';

dotenv.config();
const app = express();
app.use(express.json());
app.use(cors());

// Routes
app.use('/api/candidates', candidateRoutes);

const PORT = process.env.PORT || 5000;

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
  .then(() => console.log('✅ Connected to MongoDB'))
  .catch((err) => console.error('❌ MongoDB connection error:', err));

app.listen(PORT, () => console.log(`✅ Server running on http://localhost:${PORT}`));
