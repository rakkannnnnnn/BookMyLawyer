import mongoose, { Schema, model, models } from 'mongoose';

const LawyerSchema = new Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  photo: { type: String, default: 'https://images.unsplash.com/photo-1556157382-97eda2d62296?auto=format&fit=crop&q=80&w=400' },
  practiceAreas: [{ type: String, required: true }],
  experience: { type: Number, required: true }, // years
  consultationFee: { type: Number, required: true },
  languages: [{ type: String }],
  rating: { type: Number, default: 4.5 },
  reviewsCount: { type: Number, default: 0 },
  verified: { type: Boolean, default: false },
  location: {
    city: { type: String, required: true },
    state: { type: String, required: true },
    coordinates: {
      lat: { type: Number },
      lng: { type: Number },
    },
    address: { type: String },
  },
  availability: {
    days: [{ type: String }], // e.g. ['Mon', 'Tue', 'Wed']
    hours: { type: String, default: '9:00 AM - 5:00 PM' },
  },
  about: { type: String },
  consultationOptions: {
    chat: { type: Boolean, default: true },
    voice: { type: Boolean, default: true },
    video: { type: Boolean, default: true },
    inPerson: { type: Boolean, default: true },
  },
  createdAt: { type: Date, default: Date.now },
});

export default models.Lawyer || model('Lawyer', LawyerSchema);
