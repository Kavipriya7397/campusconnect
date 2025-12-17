const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const multer = require('multer');
const fs = require('fs');
const path = require('path');
const jwt = require('jsonwebtoken');
const db = require('./db');
const mongoose = require('mongoose');

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Connect to MongoDB (used for LeaveRequest model)
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/campusconnect';
mongoose.connect(MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log('MongoDB connected'))
  .catch((err) => console.error('MongoDB connection error', err));

const UPLOAD_DIR = path.join(__dirname, 'uploads');
if (!fs.existsSync(UPLOAD_DIR)) fs.mkdirSync(UPLOAD_DIR, { recursive: true });

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, UPLOAD_DIR),
  filename: (req, file, cb) => {
    const unique = Date.now() + '-' + Math.round(Math.random() * 1e9);
    cb(null, unique + '-' + file.originalname);
  }
});
const upload = multer({ storage });

// Use centralized auth middleware (JWT verification + role guards)
const { authenticateJWT, authorizeStudent, authorizeAdmin } = require('./middleware/auth');

// Assignments
app.post('/api/assignments', (req, res) => {
  const { title, description, due_date, created_by } = req.body;
  db.run(
    `INSERT INTO assignments (title, description, due_date, created_by) VALUES (?, ?, ?, ?)`,
    [title, description, due_date, created_by],
    function (err) {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ id: this.lastID });
    }
  );
});

app.get('/api/assignments', (req, res) => {
  db.all(`SELECT * FROM assignments ORDER BY id DESC`, [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

app.get('/api/assignments/:id', (req, res) => {
  const id = req.params.id;
  db.get(`SELECT * FROM assignments WHERE id = ?`, [id], (err, row) => {
    if (err) return res.status(500).json({ error: err.message });
    if (!row) return res.status(404).json({ error: 'Not found' });
    res.json(row);
  });
});

// Submit assignment (file upload) - student only
app.post('/api/assignments/:id/submit', authenticateJWT, authorizeStudent, upload.single('file'), (req, res) => {
  const assignment_id = req.params.id;
  const student_id = req.body.student_id;
  if (!req.file) return res.status(400).json({ error: 'file required' });
  const filename = req.file.filename;
  const uploaded_at = new Date().toISOString();
  db.run(
    `INSERT INTO submissions (assignment_id, student_id, filename, uploaded_at) VALUES (?, ?, ?, ?)`,
    [assignment_id, student_id, filename, uploaded_at],
    function (err) {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ id: this.lastID, filename, uploaded_at });
    }
  );
});

app.get('/api/assignments/:id/submissions', (req, res) => {
  const assignment_id = req.params.id;
  db.all(
    `SELECT * FROM submissions WHERE assignment_id = ? ORDER BY uploaded_at DESC`,
    [assignment_id],
    (err, rows) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json(rows);
    }
  );
});

// Leaves
app.post('/api/leaves', authenticateJWT, authorizeStudent, (req, res) => {
  const { student_id, start_date, end_date, reason } = req.body;
  if (req.user.id && String(req.user.id) !== String(student_id)) {
    return res.status(403).json({ error: 'You can only apply leave for your own account' });
  }
  const status = 'pending';
  db.run(
    `INSERT INTO leaves (student_id, start_date, end_date, reason, status) VALUES (?, ?, ?, ?, ?)`,
    [student_id, start_date, end_date, reason, status],
    function (err) {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ id: this.lastID, status });
    }
  );
});

// Attendance
app.post('/api/attendance', authenticateJWT, (req, res) => {
  const { student_id, date, status } = req.body;
  db.run(
    `INSERT INTO attendance (student_id, date, status) VALUES (?, ?, ?)`,
    [student_id, date, status],
    function (err) {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ id: this.lastID });
    }
  );
});

app.get('/api/attendance/:studentId', authenticateJWT, authorizeStudent, (req, res) => {
  const studentId = req.params.studentId;
  if (req.user.id && String(req.user.id) !== String(studentId)) {
    return res.status(403).json({ error: 'You can only view your own attendance' });
  }
  db.all(
    `SELECT * FROM attendance WHERE student_id = ? ORDER BY date DESC`,
    [studentId],
    (err, rows) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json(rows);
    }
  );
});

// --- Student-specific protected routes ---
// Submit assignment: multipart form with 'file' and 'assignment_id'
app.post('/api/student/submit-assignment', authenticateJWT, authorizeStudent, upload.single('file'), (req, res) => {
  const assignment_id = req.body.assignment_id;
  const student_id = req.user.id;
  if (!req.file) return res.status(400).json({ error: 'file required' });
  const filename = req.file.filename;
  const uploaded_at = new Date().toISOString();
  db.run(
    `INSERT INTO submissions (assignment_id, student_id, filename, uploaded_at) VALUES (?, ?, ?, ?)`,
    [assignment_id, student_id, filename, uploaded_at],
    function (err) {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ id: this.lastID, filename, uploaded_at });
    }
  );
});

// Student views their own attendance (no studentId param; derived from token)
app.get('/api/student/attendance', authenticateJWT, authorizeStudent, (req, res) => {
  const studentId = req.user.id;
  db.all(
    `SELECT * FROM attendance WHERE student_id = ? ORDER BY date DESC`,
    [studentId],
    (err, rows) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json(rows);
    }
  );
});

// Student applies for leave (applies for their own account)
app.post('/api/student/apply-leave', authenticateJWT, authorizeStudent, (req, res) => {
  const student_id = req.user.id;
  const { start_date, end_date, reason } = req.body;
  const status = 'pending';
  db.run(
    `INSERT INTO leaves (student_id, start_date, end_date, reason, status) VALUES (?, ?, ?, ?, ?)`,
    [student_id, start_date, end_date, reason, status],
    function (err) {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ id: this.lastID, status });
    }
  );
});

// Mount new student/admin request routes (Mongoose-backed)
const studentRequests = require('./routes/studentRequests');
const adminRequests = require('./routes/adminRequests');
app.use('/api/student', studentRequests);
app.use('/api/admin', adminRequests);

// Assignment routes (Mongoose-backed)
const teacherAssignments = require('./routes/teacherAssignments');
const studentAssignments = require('./routes/studentAssignments');
app.use('/api/teacher', teacherAssignments);
app.use('/api/student/assignments', studentAssignments);

// Serve uploaded files
app.get('/uploads/:file', (req, res) => {
  const file = path.join(UPLOAD_DIR, req.params.file);
  if (fs.existsSync(file)) res.sendFile(file);
  else res.status(404).json({ error: 'Not found' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Backend running on port ${PORT}`));
