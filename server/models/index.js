require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

const Doctor = require('./models/Doctor');
const Appointment = require('./models/Appointment');
const Admin = require('./models/Admin');

const app = express();
const PORT = process.env.PORT || 5000;
const JWT_SECRET = process.env.JWT_SECRET || 'adyant_secret_2026';

app.use(cors({ origin: process.env.CLIENT_URL || '*' }));
app.use(express.json());

const authMiddleware = (req, res, next) => {
  const header = req.headers.authorization;
  if (!header || !header.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'Unauthorized' });
  }
  try {
    req.admin = jwt.verify(header.split(' ')[1], JWT_SECRET);
    next();
  } catch {
    return res.status(401).json({ message: 'Invalid or expired token' });
  }
};

const seedDefaults = async () => {
  if ((await Doctor.countDocuments()) === 0) {
    await Doctor.insertMany([
      { name: 'Dr. Richa Mishra', qualification: 'MBBS, MS (Chairperson & Senior Consultant)', department: 'Gynecology & Obstetrics', timing: '10:00 AM - 02:00 PM', experience: '20+ Yrs', available: true },
      { name: 'Dr. Arvind Verma', qualification: 'MBBS, MS (Orthopedics)', department: 'Orthopedics & Joint Care', timing: '11:00 AM - 04:00 PM', experience: '14+ Yrs', available: true },
      { name: 'Dr. Sneha Srivastava', qualification: 'MBBS, MD (Ophthalmology)', department: 'Ophthalmology (Eye Care)', timing: '10:30 AM - 03:30 PM', experience: '11+ Yrs', available: true },
      { name: 'Dr. Rajeev Tiwari', qualification: 'MBBS, MD (General Medicine)', department: 'General Medicine & Surgery', timing: '09:00 AM - 05:00 PM', experience: '16+ Yrs', available: true },
      { name: 'Dr. Nidhi Sharma', qualification: 'MBBS, MS (ENT)', department: 'ENT (Ear, Nose & Throat)', timing: '12:00 PM - 04:00 PM', experience: '9+ Yrs', available: false },
      { name: 'Dr. Kunal Rastogi', qualification: 'BDS, MDS (Dental Surgery)', department: 'Dental & Oral Care', timing: '10:00 AM - 06:00 PM', experience: '8+ Yrs', available: true }
    ]);
  }
  if ((await Admin.countDocuments()) === 0) {
    const hash = await bcrypt.hash(process.env.ADMIN_PIN || '2026', 10);
    await Admin.create({ staffId: process.env.ADMIN_ID || 'ADMIN-JI', passwordHash: hash });
  }
};

app.get('/', (req, res) => res.json({ status: 'Adyant Hospital API running' }));

app.get('/api/doctors', async (req, res) => {
  try {
    const doctors = await Doctor.find().sort({ createdAt: 1 });
    res.json(doctors);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

app.post('/api/appointments', async (req, res) => {
  try {
    const count = await Appointment.countDocuments();
    const bookingId = `ADY-2026-${101 + count}`;
    const appointment = await Appointment.create({ ...req.body, bookingId });
    res.status(201).json(appointment);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

app.get('/api/appointments/track', async (req, res) => {
  try {
    const q = (req.query.q || '').trim();
    if (!q) return res.json([]);
    const results = await Appointment.find({
      $or: [
        { bookingId: new RegExp(`^${q}$`, 'i') },
        { phone: new RegExp(q, 'i') }
      ]
    }).sort({ createdAt: -1 });
    res.json(results);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

app.post('/api/admin/login', async (req, res) => {
  try {
    const { staffId, pin } = req.body;
    const admin = await Admin.findOne({ staffId: (staffId || '').trim().toUpperCase() });
    if (!admin) return res.status(401).json({ message: 'Invalid Staff ID or PIN' });
    const match = await bcrypt.compare((pin || '').trim(), admin.passwordHash);
    if (!match) return res.status(401).json({ message: 'Invalid Staff ID or PIN' });
    const token = jwt.sign({ id: admin._id, staffId: admin.staffId }, JWT_SECRET, { expiresIn: '12h' });
    res.json({ token, staffId: admin.staffId });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

app.get('/api/admin/appointments', authMiddleware, async (req, res) => {
  try {
    const list = await Appointment.find().sort({ createdAt: -1 });
    res.json(list);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

app.patch('/api/admin/appointments/:id', authMiddleware, async (req, res) => {
  try {
    const updated = await Appointment.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true }
    );
    res.json(updated);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

app.post('/api/admin/doctors', authMiddleware, async (req, res) => {
  try {
    const doctor = await Doctor.create(req.body);
    res.status(201).json(doctor);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

app.patch('/api/admin/doctors/:id', authMiddleware, async (req, res) => {
  try {
    const doc = await Doctor.findById(req.params.id);
    doc.available = !doc.available;
    await doc.save();
    res.json(doc);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

mongoose
  .connect(process.env.MONGO_URI)
  .then(async () => {
    await seedDefaults();
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  })
  .catch((err) => console.error('MongoDB connection error:', err));
