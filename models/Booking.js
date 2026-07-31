import mongoose from 'mongoose';

const BookingSchema = new mongoose.Schema({
  userName: {
    type: String,
    required: [true, 'Please provide a driver name'],
    trim: true,
  },
  userEmail: {
    type: String,
    required: [true, 'Please provide an email'],
    trim: true,
    lowercase: true,
  },
  carName: {
    type: String,
    required: true,
  },
  carBrand: {
    type: String,
    default: '',
  },
  bookingType: {
    type: String,
    enum: ['rent', 'testdrive', 'track'],
    required: true,
  },
  location: {
    type: String,
    default: '',
  },
  assistant: {
    type: String,
    default: '',
  },
  date: {
    type: String,
    required: true,
  },
  rate: {
    type: String,
    default: '',
  },
  status: {
    type: String,
    enum: ['pending', 'confirmed', 'completed', 'cancelled'],
    default: 'confirmed',
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

export default mongoose.models.Booking || mongoose.model('Booking', BookingSchema);
