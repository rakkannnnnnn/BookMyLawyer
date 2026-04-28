import mongoose, { Schema, model, models } from 'mongoose';

const BookingSchema = new Schema({
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  lawyerId: { type: Schema.Types.ObjectId, ref: 'Lawyer', required: true },
  bookingDate: { type: Date, required: true },
  bookingTime: { type: String, required: true },
  type: { type: String, enum: ['chat', 'voice', 'video', 'in-person'], required: true },
  status: { type: String, enum: ['pending', 'confirmed', 'completed', 'cancelled'], default: 'pending' },
  paymentStatus: { type: String, enum: ['pending', 'paid', 'refunded'], default: 'pending' },
  paymentId: { type: String },
  amount: { type: Number, required: true },
  caseDescription: { type: String },
  createdAt: { type: Date, default: Date.now },
});

export default models.Booking || model('Booking', BookingSchema);
