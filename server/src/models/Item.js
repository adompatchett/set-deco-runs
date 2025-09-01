import mongoose from 'mongoose';
const { Schema, model } = mongoose;


const ItemSchema = new Schema({
name: String,
sku: String,
qrCode: String,
qrImageUrl: String,
ownedBy: { type: String, enum: ['rental','purchase','owned'], default: 'owned' },
unitCost: Number,
notes: String,
meta: Object
}, { timestamps: true });


export default model('Item', ItemSchema);