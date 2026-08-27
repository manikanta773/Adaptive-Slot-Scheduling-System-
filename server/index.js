const express = require('express');
const cors = require('cors');
const db = require('./db');

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 4000;

// ---------- helpers ----------
const nextId = (table, prefix) => {
  const row = db.prepare(`SELECT COUNT(*) AS c FROM ${table}`).get();
  return `${prefix}${String(row.c + 1).padStart(3, '0')}`;
};

const parseResource = (r) => ({ ...r, facilities: JSON.parse(r.facilities || '[]') });
const parseEvent = (e) => ({ ...e, certificateReady: !!e.certificateReady });
const parseParticipant = (p) => ({ ...p, attendance: !!p.attendance, certificateIssued: !!p.certificateIssued });
const parseSlot = (s) => ({ ...s, conflict: !!s.conflict });

// ================= AUTH =================
const MOCK_USERS = {
  'admin@asss.edu': { id: '1', name: 'System Admin', email: 'admin@asss.edu', role: 'admin' },
  'principal@asss.edu': { id: '2', name: 'Dr. Sarah Johnson', email: 'principal@asss.edu', role: 'faculty', department: 'Administration' },
  'club@asss.edu': { id: '3', name: 'Alex Kumar', email: 'club@asss.edu', role: 'club-lead', department: 'Computer Science' },
  'student@asss.edu': { id: '4', name: 'Emma Wilson', email: 'student@asss.edu', role: 'student', department: 'Electronics' },
};

app.post('/api/auth/login', (req, res) => {
  const { email, role } = req.body;
  const user = MOCK_USERS[email];
  if (user && user.role === role) return res.json(user);
  return res.status(401).json({ error: 'Invalid credentials' });
});

// ================= EVENTS =================
app.get('/api/events', (req, res) => {
  res.json(db.prepare('SELECT * FROM events').all().map(parseEvent));
});

app.post('/api/events', (req, res) => {
  const id = nextId('events', 'EVT');
  const e = req.body;
  db.prepare(`INSERT INTO events (id, title, type, category, description, organizer, organizerId, date, startTime, endTime, venue, capacity, registered, fee, status, approvedBy, certificateReady)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`)
    .run(id, e.title, e.type, e.category, e.description, e.organizer, e.organizerId, e.date, e.startTime, e.endTime, e.venue, e.capacity, e.registered, e.fee, e.status, e.approvedBy || null, e.certificateReady ? 1 : 0);
  res.json({ id });
});

app.put('/api/events/:id', (req, res) => {
  const current = db.prepare('SELECT * FROM events WHERE id = ?').get(req.params.id);
  if (!current) return res.status(404).json({ error: 'Not found' });
  const u = { ...current, ...req.body };
  db.prepare(`UPDATE events SET title=?, type=?, category=?, description=?, organizer=?, organizerId=?, date=?, startTime=?, endTime=?, venue=?, capacity=?, registered=?, fee=?, status=?, approvedBy=?, certificateReady=? WHERE id=?`)
    .run(u.title, u.type, u.category, u.description, u.organizer, u.organizerId, u.date, u.startTime, u.endTime, u.venue, u.capacity, u.registered, u.fee, u.status, u.approvedBy || null, u.certificateReady ? 1 : 0, u.id);
  res.json({ ok: true });
});

app.delete('/api/events/:id', (req, res) => {
  db.prepare('DELETE FROM events WHERE id = ?').run(req.params.id);
  res.json({ ok: true });
});

app.post('/api/events/:id/approve', (req, res) => {
  const { approvedBy } = req.body;
  db.prepare('UPDATE events SET status = ?, approvedBy = ? WHERE id = ?').run('approved', approvedBy, req.params.id);
  db.prepare('UPDATE slot_bookings SET status = ? WHERE eventId = ?').run('approved', req.params.id);
  res.json({ ok: true });
});

app.post('/api/events/:id/reject', (req, res) => {
  db.prepare('UPDATE events SET status = ? WHERE id = ?').run('rejected', req.params.id);
  db.prepare('UPDATE slot_bookings SET status = ? WHERE eventId = ?').run('rejected', req.params.id);
  res.json({ ok: true });
});

// ================= SLOT BOOKINGS =================
app.get('/api/slot-bookings', (req, res) => {
  res.json(db.prepare('SELECT * FROM slot_bookings').all().map(parseSlot));
});

app.post('/api/slot-bookings', (req, res) => {
  const id = nextId('slot_bookings', 'SLT');
  const b = req.body;

  const overlapping = db.prepare(`SELECT * FROM slot_bookings WHERE resourceId = ? AND date = ? AND status != 'rejected'`).all(b.resourceId, b.date);
  const hasConflict = overlapping.some(existing => !(b.endTime <= existing.startTime || b.startTime >= existing.endTime));
  const status = hasConflict ? 'pending' : (b.status || 'pending');

  db.prepare(`INSERT INTO slot_bookings (id, resourceId, eventId, requestedBy, date, startTime, endTime, purpose, status, conflict)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`)
    .run(id, b.resourceId, b.eventId || null, b.requestedBy, b.date, b.startTime, b.endTime, b.purpose, status, hasConflict ? 1 : 0);
  res.json({ id });
});

app.put('/api/slot-bookings/:id', (req, res) => {
  const current = db.prepare('SELECT * FROM slot_bookings WHERE id = ?').get(req.params.id);
  if (!current) return res.status(404).json({ error: 'Not found' });
  const u = { ...current, ...req.body };
  db.prepare(`UPDATE slot_bookings SET resourceId=?, eventId=?, requestedBy=?, date=?, startTime=?, endTime=?, purpose=?, status=?, conflict=? WHERE id=?`)
    .run(u.resourceId, u.eventId || null, u.requestedBy, u.date, u.startTime, u.endTime, u.purpose, u.status, u.conflict ? 1 : 0, u.id);
  res.json({ ok: true });
});

app.delete('/api/slot-bookings/:id', (req, res) => {
  db.prepare('DELETE FROM slot_bookings WHERE id = ?').run(req.params.id);
  res.json({ ok: true });
});

app.post('/api/slot-bookings/:id/approve', (req, res) => {
  db.prepare('UPDATE slot_bookings SET status = ? WHERE id = ?').run('approved', req.params.id);
  res.json({ ok: true });
});

app.post('/api/slot-bookings/:id/reject', (req, res) => {
  db.prepare('UPDATE slot_bookings SET status = ? WHERE id = ?').run('rejected', req.params.id);
  res.json({ ok: true });
});

// ================= PARTICIPANTS =================
app.get('/api/participants', (req, res) => {
  res.json(db.prepare('SELECT * FROM participants').all().map(parseParticipant));
});

app.post('/api/participants', (req, res) => {
  const id = nextId('participants', 'P');
  const p = req.body;
  db.prepare(`INSERT INTO participants (id, name, studentId, department, year, email, phone, eventId, registrationDate, paymentStatus, paymentId, attendance, certificateIssued)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`)
    .run(id, p.name, p.studentId, p.department, p.year, p.email, p.phone, p.eventId, p.registrationDate, p.paymentStatus, p.paymentId || null, p.attendance ? 1 : 0, p.certificateIssued ? 1 : 0);
  db.prepare('UPDATE events SET registered = registered + 1 WHERE id = ?').run(p.eventId);
  res.json({ id });
});

app.put('/api/participants/:id', (req, res) => {
  const current = db.prepare('SELECT * FROM participants WHERE id = ?').get(req.params.id);
  if (!current) return res.status(404).json({ error: 'Not found' });
  const u = { ...current, ...req.body };
  db.prepare(`UPDATE participants SET name=?, studentId=?, department=?, year=?, email=?, phone=?, eventId=?, registrationDate=?, paymentStatus=?, paymentId=?, attendance=?, certificateIssued=? WHERE id=?`)
    .run(u.name, u.studentId, u.department, u.year, u.email, u.phone, u.eventId, u.registrationDate, u.paymentStatus, u.paymentId || null, u.attendance ? 1 : 0, u.certificateIssued ? 1 : 0, u.id);
  res.json({ ok: true });
});

app.post('/api/participants/:id/attendance', (req, res) => {
  const { attended } = req.body;
  db.prepare('UPDATE participants SET attendance = ? WHERE id = ?').run(attended ? 1 : 0, req.params.id);
  res.json({ ok: true });
});

app.post('/api/participants/:id/certificate', (req, res) => {
  db.prepare('UPDATE participants SET certificateIssued = 1 WHERE id = ?').run(req.params.id);
  res.json({ ok: true });
});

// ================= RESOURCES =================
app.get('/api/resources', (req, res) => {
  res.json(db.prepare('SELECT * FROM resources').all().map(parseResource));
});

app.post('/api/resources', (req, res) => {
  const id = nextId('resources', 'RES');
  const r = req.body;
  db.prepare(`INSERT INTO resources (id, name, type, capacity, location, facilities, status, incharge, department)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`)
    .run(id, r.name, r.type, r.capacity, r.location, JSON.stringify(r.facilities || []), r.status, r.incharge || null, r.department || null);
  res.json({ id });
});

app.put('/api/resources/:id', (req, res) => {
  const current = db.prepare('SELECT * FROM resources WHERE id = ?').get(req.params.id);
  if (!current) return res.status(404).json({ error: 'Not found' });
  const u = { ...current, ...req.body };
  db.prepare(`UPDATE resources SET name=?, type=?, capacity=?, location=?, facilities=?, status=?, incharge=?, department=? WHERE id=?`)
    .run(u.name, u.type, u.capacity, u.location, JSON.stringify(u.facilities || []), u.status, u.incharge || null, u.department || null, u.id);
  res.json({ ok: true });
});

app.delete('/api/resources/:id', (req, res) => {
  db.prepare('DELETE FROM resources WHERE id = ?').run(req.params.id);
  res.json({ ok: true });
});

// ================= STUDENTS / FACULTY / CLUB LEADS (read-only lists) =================
app.get('/api/students', (req, res) => res.json(db.prepare('SELECT * FROM students').all()));
app.get('/api/faculty', (req, res) => res.json(db.prepare('SELECT * FROM faculty').all()));
app.get('/api/club-leads', (req, res) => res.json(db.prepare('SELECT * FROM club_leads').all()));

app.get('/api/health', (req, res) => res.json({ status: 'ok' }));

app.listen(PORT, () => {
  console.log(`ASSS backend running on http://localhost:${PORT}`);
});
