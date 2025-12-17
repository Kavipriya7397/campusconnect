const express = require('express');
const router = express.Router();
const LeaveRequest = require('../models/LeaveRequest');
const { authenticateJWT, authorizeAdmin } = require('../middleware/auth');

// GET /api/admin/requests?page=1&limit=20&status=pending
router.get('/requests', authenticateJWT, authorizeAdmin, async (req, res) => {
  try {
    const page = Math.max(1, parseInt(req.query.page) || 1);
    const limit = Math.max(1, Math.min(200, parseInt(req.query.limit) || 20));
    const skip = (page - 1) * limit;
    const filter = {};
    if (req.query.status) filter.status = req.query.status;
    const total = await LeaveRequest.countDocuments(filter);
    const docs = await LeaveRequest.find(filter).sort({ updatedAt: -1 }).skip(skip).limit(limit).lean();
    res.json({ data: docs, meta: { page, limit, total, pages: Math.ceil(total / limit) } });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// PATCH /api/admin/requests/:id/status  { status: 'approved' | 'rejected' }
router.patch('/requests/:id/status', authenticateJWT, authorizeAdmin, async (req, res) => {
  try {
    const id = req.params.id;
    const { status } = req.body;
    if (!['pending', 'approved', 'rejected', 'expired'].includes(status)) return res.status(400).json({ error: 'Invalid status' });
    const update = { status, updatedAt: new Date(), approverId: String(req.user.id), approverName: req.user.name || req.user.fullName };
    const doc = await LeaveRequest.findByIdAndUpdate(id, update, { new: true }).lean();
    if (!doc) return res.status(404).json({ error: 'Not found' });
    res.json({ data: doc });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
