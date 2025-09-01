import { Router } from 'express';
import Mustache from 'mustache';
import RunSheet from '../models/RunSheet.js';


const router = Router();


router.post('/runsheets', async (req, res) => {
const rs = await RunSheet.create(req.body);
res.json(rs);
});


router.get('/runsheets/:id', async (req, res) => {
const rs = await RunSheet.findById(req.params.id).populate('stops.place');
res.json(rs);
});


router.post('/runsheets/:id/assign', async (req, res) => {
const rs = await RunSheet.findByIdAndUpdate(
req.params.id,
{ driver: req.body.driverId, status: 'assigned' },
{ new: true }
);
res.json(rs);
});


router.get('/runsheets/:id/stops/:index/instructions', async (req, res) => {
const rs = await RunSheet.findById(req.params.id).populate('stops.place');
const i = Number(req.params.index);
const stop = rs.stops[i];
const base = {
itemsCount: stop.items.reduce((a,b)=>a+b.quantity,0),
place: { name: stop.place?.name },
contact: stop.contact,
coordinator: { name: 'Coordinator', phone: '+1-555-0000' },
windowEnd: stop.windowEnd && new Date(stop.windowEnd).toLocaleTimeString(),
hasLargeItems: stop.items.some(x => x?.meta?.size === 'large'),
requiresInspection: stop.items.some(x => x?.meta?.fragile)
};
const data = { ...(stop.instructionsData||{}), ...base };
const text = Mustache.render(stop.instructionsTemplate || '', data);
res.json({ text, data });
});


router.post('/runsheets/:id/handoff', async (req, res) => {
const { action, stopIndex, itemId, status, signaturePngUrl, sigName, gps, notes } = req.body;
const rs = await RunSheet.findById(req.params.id);
rs.handoffs.push({ at: new Date(), byUser: null, action, stopIndex, itemId, status, signaturePngUrl, sigName, gps, notes });
const idx = rs.stops[stopIndex].items.findIndex(si => String(si.item) === String(itemId));
if (idx > -1) {
rs.stops[stopIndex].items[idx].status = action === 'pickup' ? 'picked_up' : 'delivered';
}
await rs.save();
res.json(rs);
});


export default router;