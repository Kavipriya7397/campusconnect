# CampusConnect Backend

Simple Express + SQLite backend for assignment submissions, leave applications, and attendance.

Setup

1. From the backend folder install dependencies:

```bash
cd backend
npm install
```

2. Start server:

```bash
npm start
```

Endpoints (examples)

- POST `/api/assignments` { title, description, due_date, created_by }
- GET `/api/assignments`
- POST `/api/assignments/:id/submit` multipart form-data: `file`, field `student_id` (requires JWT student)
- GET `/api/assignments/:id/submissions`
- POST `/api/leaves` { student_id, start_date, end_date, reason } (requires JWT student)
- GET `/api/leaves?student_id=123`
- POST `/api/attendance` { student_id, date, status } (protected)
- GET `/api/attendance/:studentId` (requires JWT student)

Files are stored in `backend/uploads` and metadata in `backend/data.sqlite`.

Notes

- JWT secret in `server.js` defaults to a dev value; set `JWT_SECRET` in production.
