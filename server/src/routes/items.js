import { Router } from 'express';
import Item from '../models/Item.js';
import { ensureQrForItem } from '../utils/qr.js';


const router = Router();


router.post('/items', async (req, res) => {
const item = await Item.create(req.body);
await ensureQrForItem(item);
res.json(item);
});


router.get('/items/by-qr', async (req, res) => {
const { code } = req.query;
const item = await Item.findOne({ qrCode: code });
if (!item) return res.status(404).json({ error: 'Not found' });
res.json(item);
});


export default router;