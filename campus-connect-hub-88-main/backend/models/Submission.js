const mongoose = require('mongoose');

const SubmissionSchema = new mongoose.Schema({
  assignmentId: { type: mongoose.Schema.Types.ObjectId, ref: 'Assignment', required: true, index: true },
  studentId: { type: String, required: true, index: true },
  studentName: { type: String },
  registerNumber: { type: String },
  pdfFilePath: { type: String, required: true },
  submittedAt: { type: Date, required: true, default: Date.now },
  status: { type: String, enum: ['submitted', 'late'], required: true },
  // Grading
  grade: { type: String },
  remarks: { type: String },
  gradedAt: { type: Date },
  gradedBy: { type: String },
}, { timestamps: true });

module.exports = mongoose.models.Submission || mongoose.model('Submission', SubmissionSchema);
