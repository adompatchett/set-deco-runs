import mongoose from 'mongoose';
const { Schema, model } = mongoose;


const HandoffSchema = new Schema({
at: Date,
byUser: { type: Schema.Types.ObjectId, ref: 'User' },
action: { type: String, enum: ['pickup','dropoff','handover','return'] },
stopIndex: Number,
itemId: { type: Schema.Types.ObjectId, ref: 'Item' },
status: { type: String, enum: ['ok','damaged','missing','partial'], default: 'ok' },
signaturePngUrl: String,
sigName: String,
notes: String,
gps: { lat: Number, lng: Number }
}, { _id: false });


const StopItemSchema = new Schema({
item: { type: Schema.Types.ObjectId, ref: 'Item', required: true },
quantity: { type: Number, default: 1 },
expectedCost: Number,
instructions: String,
status: { type: String, enum: ['pending','picked_up','in_transit','delivered','exception'], default: 'pending' }
}, { _id: false });


const StopSchema = new Schema({
place: { type: Schema.Types.ObjectId, ref: 'Place', required: true },
windowStart: Date,
windowEnd: Date,
contact: { name: String, phone: String, email: String },
instructionsTemplate: String,
instructionsData: Object,
items: [StopItemSchema]
}, { _id: false });


const RunSheetSchema = new Schema({
title: String,
shootDate: Date,
department: String,
driver: { type: Schema.Types.ObjectId, ref: 'User' },
coordinator: { type: Schema.Types.ObjectId, ref: 'User' },
stops: [StopSchema],
handoffs: [HandoffSchema],
status: { type: String, enum: ['draft','assigned','in_progress','complete','archived'], default: 'draft' }
}, { timestamps: true });


export default model('RunSheet', RunSheetSchema);