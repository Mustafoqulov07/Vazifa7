import express from 'express';
import { config } from 'dotenv';
config();

import { connectDB } from './config/db.js'
import router from './routes/products.routes.js';

const PORT = process.env.API_PORT

const app = express();

app.use(express.json());

connectDB();

app.use('/', router)

app.listen(PORT, ()=> console.log('Server running on PORT', PORT))