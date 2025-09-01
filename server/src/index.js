import 'dotenv/config';
import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import path from 'node:path';
import placesRouter from './routes/places.js';
import itemsRouter from './routes/items.js';
import runsheetsRouter from './routes/runsheets.js';


const app = express();
app.use(express.json({ limit: '10mb' }));
app.use(cors({ origin: process.env.CORS_ORIGIN || true }));


// Static for QR images (if stored locally)
app.use('/static', express.static(path.join(process.cwd(), 'static')));


app.use('/api', placesRouter);
app.use('/api', itemsRouter);
app.use('/api', runsheetsRouter);


const PORT = process.env.PORT || 4000;
await mongoose.connect(process.env.MONGO_URI);
app.listen(PORT, () => console.log(`Server on :${PORT}`));