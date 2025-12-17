const jwt = require('jsonwebtoken');

const JWT_SECRET = process.env.JWT_SECRET || 'change_this_secret_in_production';

function authenticateJWT(req, res, next) {
  const auth = req.headers['authorization'];
  if (!auth) return res.status(401).json({ error: 'Missing Authorization header' });
  const parts = auth.split(' ');
  if (parts.length !== 2 || parts[0] !== 'Bearer') return res.status(401).json({ error: 'Invalid Authorization format' });
  const token = parts[1];
  jwt.verify(token, JWT_SECRET, (err, payload) => {
    if (err) return res.status(401).json({ error: 'Invalid token' });
    req.user = payload; // attach decoded token payload (e.g., { id, role, name, registerNumber })
    next();
  });
}

function authorizeStudent(req, res, next) {
  if (!req.user) return res.status(401).json({ error: 'Unauthorized' });
  if (req.user.role !== 'student') return res.status(403).json({ error: 'Only student accounts can access this resource' });
  next();
}

function authorizeAdmin(req, res, next) {
  if (!req.user) return res.status(401).json({ error: 'Unauthorized' });
  if (req.user.role !== 'admin') return res.status(403).json({ error: 'Only admin accounts can access this resource' });
  next();
}

function authorizeTeacher(req, res, next) {
  if (!req.user) return res.status(401).json({ error: 'Unauthorized' });
  if (req.user.role !== 'teacher') return res.status(403).json({ error: 'Only teacher accounts can access this resource' });
  next();
}

module.exports = {
  authenticateJWT,
  authorizeStudent,
  authorizeAdmin,
  authorizeTeacher,
};
