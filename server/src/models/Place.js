import mongoose from 'mongoose';
const { Schema, model } = mongoose;


const PlaceSchema = new Schema({
name: String,
placeId: { type: String, index: true, unique: true },
formattedAddress: String,
addressComponents: Object,
location: { type: { type: String, default: 'Point' }, coordinates: [Number] },
phoneNumber: String,
website: String,
openingHours: [String],
notes: String,
typeTags: [String]
}, { timestamps: true });
PlaceSchema.index({ location: '2dsphere' });
export default model('Place', PlaceSchema);