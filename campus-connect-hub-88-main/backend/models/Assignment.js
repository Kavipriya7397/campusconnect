const mongoose = require('mongoose');

const AssignmentSchema = new mongoose.Schema({
  subject: { type: String, required: true, index: true },
  assignmentNumber: { type: Number, enum: [1, 2], required: true },
  title: { type: String, required: true },
  description: { type: String },
  deadline: { type: Date, required: true, index: true },
  createdBy: { type: String, required: true, index: true }, // teacherId
}, { timestamps: { createdAt: 'createdAt' } });

module.exports = mongoose.models.Assignment || mongoose.model('Assignment', AssignmentSchema);
