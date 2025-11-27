import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import connectDB from './config/db.js';
import productRoutes from './routes/productRoutes.js';
import categoryRoutes from './routes/categoryRoutes.js';

dotenv.config();

const app = express();
app.use(cors(
    {
        origin: 'http://localhost:3000',
        credentials: true,
    }
));
app.use(express.json());
app.use(cookieParser());


connectDB();

app.use('/api/products', productRoutes);
app.use('/api/categories', categoryRoutes);

app.listen(process.env.PORT || 5000, () => {
    console.log(`Server running on PORT ${process.env.PORT || 5000}`);
});
