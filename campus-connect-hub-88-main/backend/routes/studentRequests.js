const express = require('express');
const router = express.Router();
const LeaveRequest = require('../models/LeaveRequest');
const { authenticateJWT, authorizeStudent } = require('../middleware/auth');

// POST /api/student/request-leave
router.post('/request-leave', authenticateJWT, authorizeStudent, async (req, res) => {
  try {
    const { requestType, reason, details, departureDate, returnDate, studentType, periods } = req.body;

    // Basic backend validation
    if (!requestType || !['leave', 'onduty'].includes(requestType)) return res.status(400).json({ error: 'Invalid requestType' });
    if (!reason) return res.status(400).json({ error: 'Reason is required' });
    if (!departureDate) return res.status(400).json({ error: 'Departure date is required' });
    if (!studentType || !['dayscholar', 'hosteller'].includes(studentType)) return res.status(400).json({ error: 'Invalid studentType' });

    // If onduty, validate periods (array of integers between 1 and 7)
    if (requestType === 'onduty') {
      if (!Array.isArray(periods) || periods.length === 0) return res.status(400).json({ error: 'periods is required for onduty requests' });
      const ok = periods.every(n => Number.isInteger(n) && n >= 1 && n <= 7);
      if (!ok) return res.status(400).json({ error: 'periods must be integers between 1 and 7' });
    }

    const now = new Date();
    const dep = new Date(departureDate);
    if (isNaN(dep.getTime())) return res.status(400).json({ error: 'Invalid departureDate' });
    if (dep < new Date(now.setHours(0,0,0,0))) return res.status(400).json({ error: 'Departure date must be today or later' });

    let ret = null;
    if (returnDate) {
      ret = new Date(returnDate);
      if (isNaN(ret.getTime())) return res.status(400).json({ error: 'Invalid returnDate' });
    }

    const doc = await LeaveRequest.create({
      studentId: String(req.user.id),
      name: req.user.name || req.user.fullName || 'Student',
      registerNumber: req.user.registerNumber || req.user.regNo,
      phone: req.user.phone,
      requestType,
      reason,
      details,
      departureDate: dep,
      periods: Array.isArray(periods) ? periods : [],
      returnDate: ret,
      studentType,
      status: 'pending'
    });

    res.status(201).json({ id: doc._id, status: doc.status });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// GET /api/student/my-requests?page=1&limit=10
router.get('/my-requests', authenticateJWT, authorizeStudent, async (req, res) => {
  try {
    const page = Math.max(1, parseInt(req.query.page) || 1);
    const limit = Math.max(1, Math.min(100, parseInt(req.query.limit) || 10));
    const skip = (page - 1) * limit;
    const filter = { studentId: String(req.user.id) };
    const total = await LeaveRequest.countDocuments(filter);
    const docs = await LeaveRequest.find(filter).sort({ updatedAt: -1 }).skip(skip).limit(limit).lean();
    res.json({ data: docs, meta: { page, limit, total, pages: Math.ceil(total / limit) } });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
