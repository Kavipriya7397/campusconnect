const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const Assignment = require('../models/Assignment');
const Submission = require('../models/Submission');
const { authenticateJWT, authorizeStudent } = require('../middleware/auth');

// Ensure upload dir
const ASSIGN_DIR = path.join(__dirname, '..', 'uploads', 'assignments');
if (!fs.existsSync(ASSIGN_DIR)) fs.mkdirSync(ASSIGN_DIR, { recursive: true });

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, ASSIGN_DIR),
  filename: (req, file, cb) => {
    const unique = Date.now() + '-' + Math.round(Math.random() * 1e9);
    cb(null, unique + '-' + file.originalname);
  }
});
const upload = multer({
  storage,
  fileFilter: (req, file, cb) => {
    const ok = file.mimetype === 'application/pdf' || file.originalname.toLowerCase().endsWith('.pdf');
    if (!ok) return cb(new Error('Only PDF files are allowed'));
    cb(null, true);
  },
  limits: { fileSize: 10 * 1024 * 1024 },
});

// List assignments for student - in real app filter by student's subjects; here return all
router.get('/assignments', authenticateJWT, authorizeStudent, async (req, res) => {
  try {
    const assignments = await Assignment.find({}).sort({ deadline: 1 }).lean();
    // attach student's submission status where available
    const results = await Promise.all(assignments.map(async (a) => {
      const sub = await Submission.findOne({ assignmentId: a._id, studentId: String(req.user.id) }).lean();
      let status = 'pending';
      if (sub) status = sub.status === 'late' ? 'late' : 'submitted';
      return { ...a, studentSubmission: sub ? { id: sub._id, submittedAt: sub.submittedAt, status: status, pdfFilePath: sub.pdfFilePath, grade: sub.grade, remarks: sub.remarks } : null };
    }));
    res.json({ data: results });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// Student upload submission (resubmission allowed before deadline)
router.post('/assignment/:id/upload', authenticateJWT, authorizeStudent, upload.single('file'), async (req, res) => {
  try {
    const assignmentId = req.params.id;
    const assignment = await Assignment.findById(assignmentId).lean();
    if (!assignment) return res.status(404).json({ error: 'Assignment not found' });
    if (!req.file) return res.status(400).json({ error: 'PDF file required' });

    const submittedAt = new Date();
    const status = submittedAt > new Date(assignment.deadline) ? 'late' : 'submitted';

    // check prior submission
    let sub = await Submission.findOne({ assignmentId, studentId: String(req.user.id) });
    if (sub) {
      // allow resubmission only before deadline
      if (new Date() > new Date(assignment.deadline)) {
        // allow uploading but mark late
      }
      // remove old file if exists
      try { fs.unlinkSync(sub.pdfFilePath); } catch (e) {}
      sub.pdfFilePath = req.file.path;
      sub.submittedAt = submittedAt;
      sub.status = status;
      await sub.save();
    } else {
      sub = await Submission.create({ assignmentId, studentId: String(req.user.id), studentName: req.user.name || req.user.fullName || 'Student', registerNumber: req.user.registerNumber || req.user.regNo, pdfFilePath: req.file.path, submittedAt, status });
    }

    res.status(201).json({ data: { id: sub._id, status: sub.status } });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
