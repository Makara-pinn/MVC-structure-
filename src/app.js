import express from 'express';
import userRoutes from './routes/userRoutes.js';
import connectDB from './config/db.js';

const app = express();

app.use(express.json());

connectDB();

app.use('/api/users', userRoutes);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));