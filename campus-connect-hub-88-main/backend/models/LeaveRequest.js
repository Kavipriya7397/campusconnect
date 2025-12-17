const mongoose = require('mongoose');

const LeaveRequestSchema = new mongoose.Schema({
  studentId: { type: String, required: true, index: true },
  name: { type: String, required: true },
  registerNumber: { type: String },
  phone: { type: String },
  requestType: { type: String, enum: ['leave', 'onduty'], required: true },
  reason: { type: String, required: true },
  details: { type: String },
  // For on-duty requests: which class periods the student will miss/go for on-duty (1-7)
  periods: { type: [Number], validate: { validator: function(arr) { return Array.isArray(arr) && arr.every(n => Number.isInteger(n) && n >= 1 && n <= 7); }, message: 'periods must be an array of integers between 1 and 7' }, default: [] },
  departureDate: { type: Date, required: true },
  returnDate: { type: Date },
  studentType: { type: String, enum: ['dayscholar', 'hosteller'], required: true },
  status: { type: String, enum: ['pending', 'approved', 'rejected', 'expired'], default: 'pending', index: true },
  approverId: { type: String },
  approverName: { type: String }
}, { timestamps: true });

module.exports = mongoose.models.LeaveRequest || mongoose.model('LeaveRequest', LeaveRequestSchema);
