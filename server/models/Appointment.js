const mongoose = require('mongoose');

const appointmentSchema = new mongoose.Schema({
  bookingId: { type: String, required: true, unique: true },
  patientName: { type: String, required: true },
  phone: { type: String, required: true },
  department: { type: String, required: true },
  doctor: { type: String, required: true },
  date: { type: String, required: true },
  packageName: { type: String, default: '' },
  status: { type: String, enum: ['Pending', 'Confirmed', 'Cancelled'], default: 'Pending' }
}, { timestamps: true });

module.exports = mongoose.model('Appointment', appointmentSchema);
