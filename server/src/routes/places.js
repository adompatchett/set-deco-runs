import { Router } from 'express';
import Place from '../models/Place.js';
// import axios from 'axios';
const router = Router();


router.post('/places', async (req, res) => {
const { placeId, name, formattedAddress, lat, lng, addressComponents } = req.body;
const place = await Place.findOneAndUpdate(
{ placeId },
{
name, placeId, formattedAddress, addressComponents,
location: { type: 'Point', coordinates: [lng, lat] }
},
{ new: true, upsert: true }
);
res.json(place);
});


router.get('/places/near', async (req, res) => {
const { lng, lat, radius = 5000 } = req.query;
const places = await Place.find({
location: { $near: { $geometry: { type: 'Point', coordinates: [Number(lng), Number(lat)] }, $maxDistance: Number(radius) } }
}).limit(50);
res.json(places);
});


export default router;