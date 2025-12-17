const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const Assignment = require('../models/Assignment');
const Submission = require('../models/Submission');
const { authenticateJWT, authorizeTeacher } = require('../middleware/auth');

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

// Create assignment (teacher only)
router.post('/assignment/create', authenticateJWT, authorizeTeacher, async (req, res) => {
  try {
    const { subject, assignmentNumber, title, description, deadline } = req.body;
    if (!subject || !assignmentNumber || !title || !deadline) return res.status(400).json({ error: 'Missing required fields' });
    const dl = new Date(deadline);
    if (isNaN(dl.getTime())) return res.status(400).json({ error: 'Invalid deadline' });
    const a = await Assignment.create({ subject, assignmentNumber, title, description, deadline: dl, createdBy: String(req.user.id) });
    res.status(201).json({ data: a });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// List assignments created by teacher
router.get('/assignments', authenticateJWT, authorizeTeacher, async (req, res) => {
  try {
    const assignments = await Assignment.find({ createdBy: String(req.user.id) }).sort({ createdAt: -1 }).lean();
    // for each assignment add analytics
    const results = await Promise.all(assignments.map(async (a) => {
      const total = await Submission.countDocuments({ assignmentId: a._id });
      const late = await Submission.countDocuments({ assignmentId: a._id, status: 'late' });
      const submitted = total - late;
      const pending = Math.max(0, /* no direct total students info */ 0);
      return { ...a, analytics: { totalSubmitted: total, submitted, late, pending } };
    }));
    res.json({ data: results });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// Get submissions for an assignment
router.get('/assignment/:id/submissions', authenticateJWT, authorizeTeacher, async (req, res) => {
  try {
    const id = req.params.id;
    const submissions = await Submission.find({ assignmentId: id }).sort({ submittedAt: -1 }).lean();
    res.json({ data: submissions });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// Download file (teacher only) - serve via express static might be used; provide safe path
router.get('/submission/:id/download', authenticateJWT, authorizeTeacher, async (req, res) => {
  try {
    const id = req.params.id;
    const sub = await Submission.findById(id).lean();
    if (!sub) return res.status(404).json({ error: 'Not found' });
    const file = path.join(ASSIGN_DIR, path.basename(sub.pdfFilePath));
    if (!fs.existsSync(file)) return res.status(404).json({ error: 'File not found' });
    res.download(file);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// Grade a submission
router.patch('/submission/:id/grade', authenticateJWT, authorizeTeacher, async (req, res) => {
  try {
    const id = req.params.id;
    const { grade, remarks } = req.body;
    const update = { grade, remarks, gradedAt: new Date(), gradedBy: String(req.user.id) };
    const doc = await Submission.findByIdAndUpdate(id, update, { new: true }).lean();
    if (!doc) return res.status(404).json({ error: 'Not found' });
    res.json({ data: doc });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
