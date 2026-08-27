const { DatabaseSync } = require('node:sqlite');
const path = require('path');

const db = new DatabaseSync(path.join(__dirname, 'asss.db'));

// ---------- Schema ----------
db.exec(`
CREATE TABLE IF NOT EXISTS events (
  id TEXT PRIMARY KEY,
  title TEXT, type TEXT, category TEXT, description TEXT,
  organizer TEXT, organizerId TEXT, date TEXT, startTime TEXT, endTime TEXT,
  venue TEXT, capacity INTEGER, registered INTEGER, fee INTEGER,
  status TEXT, approvedBy TEXT, certificateReady INTEGER
);

CREATE TABLE IF NOT EXISTS participants (
  id TEXT PRIMARY KEY,
  name TEXT, studentId TEXT, department TEXT, year TEXT, email TEXT, phone TEXT,
  eventId TEXT, registrationDate TEXT, paymentStatus TEXT, paymentId TEXT,
  attendance INTEGER, certificateIssued INTEGER
);

CREATE TABLE IF NOT EXISTS resources (
  id TEXT PRIMARY KEY,
  name TEXT, type TEXT, capacity INTEGER, location TEXT,
  facilities TEXT, status TEXT, incharge TEXT, department TEXT
);

CREATE TABLE IF NOT EXISTS slot_bookings (
  id TEXT PRIMARY KEY,
  resourceId TEXT, eventId TEXT, requestedBy TEXT, date TEXT,
  startTime TEXT, endTime TEXT, purpose TEXT, status TEXT, conflict INTEGER
);

CREATE TABLE IF NOT EXISTS students (
  id TEXT PRIMARY KEY,
  name TEXT, email TEXT, department TEXT, year TEXT, rollNumber TEXT, phone TEXT, status TEXT
);

CREATE TABLE IF NOT EXISTS faculty (
  id TEXT PRIMARY KEY,
  name TEXT, email TEXT, department TEXT, designation TEXT, phone TEXT, role TEXT, status TEXT
);

CREATE TABLE IF NOT EXISTS club_leads (
  id TEXT PRIMARY KEY,
  name TEXT, email TEXT, department TEXT, clubName TEXT, studentId TEXT, phone TEXT, status TEXT
);
`);

// ---------- Seed (only if empty, so restarts don't duplicate/reset data) ----------
const eventCount = db.prepare('SELECT COUNT(*) AS c FROM events').get().c;

if (eventCount === 0) {
  const insertEvent = db.prepare(`INSERT INTO events
    (id, title, type, category, description, organizer, organizerId, date, startTime, endTime, venue, capacity, registered, fee, status, approvedBy, certificateReady)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`);

  const events = [
    ['EVT001', 'AI & Machine Learning Workshop', 'workshop', 'Technical', 'Hands-on workshop covering fundamentals of AI and ML with real-world applications.', 'Tech Club', 'CL001', '2026-03-15', '10:00', '16:00', 'Computer Lab 1', 50, 45, 200, 'approved', 'Dr. Sarah Johnson', 1],
    ['EVT002', 'Annual Tech Fest 2026', 'cultural', 'Cultural', 'Three-day technical and cultural festival with competitions, exhibitions, and performances.', 'Cultural Committee', 'CL002', '2026-03-20', '09:00', '18:00', 'Main Auditorium', 500, 387, 0, 'approved', 'Dr. Sarah Johnson', 0],
    ['EVT003', 'Coding Competition - Code Sprint', 'competition', 'Technical', '24-hour coding hackathon with exciting prizes and networking opportunities.', 'CS Department', 'CL003', '2026-03-25', '08:00', '08:00', 'CS Block', 100, 78, 150, 'pending', null, 0],
    ['EVT004', 'Career Guidance Seminar', 'seminar', 'Academic', 'Industry experts share insights on career paths, interview preparation, and skill development.', 'Placement Cell', 'CL004', '2026-04-05', '14:00', '17:00', 'Auditorium B', 200, 156, 0, 'approved', 'Dr. Sarah Johnson', 1],
    ['EVT005', 'Inter-College Sports Meet', 'sports', 'Sports', 'Annual sports competition featuring athletics, cricket, football, and basketball.', 'Sports Committee', 'CL005', '2026-04-10', '07:00', '17:00', 'Sports Ground', 300, 245, 100, 'rejected', null, 0],
  ];
  for (const row of events) insertEvent.run(...row);

  const insertParticipant = db.prepare(`INSERT INTO participants
    (id, name, studentId, department, year, email, phone, eventId, registrationDate, paymentStatus, paymentId, attendance, certificateIssued)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`);
  const participants = [
    ['P001', 'Emma Wilson', 'STU2024001', 'Electronics', '3rd Year', 'emma.wilson@student.edu', '+91 9876543210', 'EVT001', '2026-03-01', 'paid', 'PAY001', 1, 0],
    ['P002', 'Rahul Sharma', 'STU2024002', 'Computer Science', '2nd Year', 'rahul.sharma@student.edu', '+91 9876543211', 'EVT001', '2026-03-02', 'paid', 'PAY002', 1, 0],
    ['P003', 'Priya Patel', 'STU2024003', 'Mechanical', '4th Year', 'priya.patel@student.edu', '+91 9876543212', 'EVT001', '2026-03-03', 'pending', null, 0, 0],
  ];
  for (const row of participants) insertParticipant.run(...row);

  const insertResource = db.prepare(`INSERT INTO resources
    (id, name, type, capacity, location, facilities, status, incharge, department)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`);
  const resources = [
    ['RES001', 'Computer Lab 1', 'lab', 60, 'CS Block, Floor 2', JSON.stringify(['Projector', 'AC', 'High-speed WiFi', '60 Workstations']), 'available', 'Dr. Sarah Johnson', 'Computer Science'],
    ['RES002', 'Main Auditorium', 'auditorium', 500, 'Administrative Block', JSON.stringify(['Sound System', 'Projector', 'AC', 'Stage', 'Green Room']), 'available', 'Prof. Michael Chen', 'Administration'],
    ['RES003', 'Seminar Hall A', 'room', 100, 'Library Block, Floor 3', JSON.stringify(['Projector', 'AC', 'Whiteboard', 'WiFi']), 'occupied', 'Dr. Emily Davis', 'Library'],
    ['RES004', 'Sports Ground', 'ground', 1000, 'Behind Main Building', JSON.stringify(['Cricket Pitch', 'Football Field', 'Running Track', 'Seating']), 'available', 'Coach Rajesh Kumar', 'Physical Education'],
  ];
  for (const row of resources) insertResource.run(...row);

  const insertSlot = db.prepare(`INSERT INTO slot_bookings
    (id, resourceId, eventId, requestedBy, date, startTime, endTime, purpose, status, conflict)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`);
  const slots = [
    ['SLT001', 'RES001', 'EVT001', 'Tech Club', '2026-03-15', '10:00', '16:00', 'AI & ML Workshop', 'approved', 0],
    ['SLT002', 'RES002', 'EVT002', 'Cultural Committee', '2026-03-20', '09:00', '18:00', 'Tech Fest', 'approved', 0],
    ['SLT003', 'RES001', null, 'CS Department', '2026-03-25', '10:00', '16:00', 'Coding Competition', 'pending', 1],
  ];
  for (const row of slots) insertSlot.run(...row);

  const insertStudent = db.prepare(`INSERT INTO students (id, name, email, department, year, rollNumber, phone, status) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`);
  const students = [
    ['STU001', 'Emma Wilson', 'emma.w@student.edu', 'Electronics', '3rd', 'EC21001', '+91 9876543210', 'active'],
    ['STU002', 'Rahul Sharma', 'rahul.s@student.edu', 'Computer Science', '2nd', 'CS22001', '+91 9876543211', 'active'],
    ['STU003', 'Priya Patel', 'priya.p@student.edu', 'Mechanical', '4th', 'ME20001', '+91 9876543212', 'active'],
  ];
  for (const row of students) insertStudent.run(...row);

  const insertFaculty = db.prepare(`INSERT INTO faculty (id, name, email, department, designation, phone, role, status) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`);
  const faculty = [
    ['FAC001', 'Dr. Sarah Johnson', 'sarah.j@asss.edu', 'Administration', 'Principal', '+91 9800000001', 'principal', 'active'],
    ['FAC002', 'Prof. Michael Chen', 'michael.c@asss.edu', 'Computer Science', 'HOD', '+91 9800000002', 'hod', 'active'],
    ['FAC003', 'Dr. Anita Desai', 'anita.d@asss.edu', 'Electronics', 'Associate Professor', '+91 9800000003', 'faculty', 'active'],
  ];
  for (const row of faculty) insertFaculty.run(...row);

  const insertClubLead = db.prepare(`INSERT INTO club_leads (id, name, email, department, clubName, studentId, phone, status) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`);
  const clubLeads = [
    ['CL001', 'Alex Kumar', 'alex.k@student.edu', 'Computer Science', 'Tech Club', 'CS21045', '+91 9700000001', 'active'],
    ['CL002', 'Maya Reddy', 'maya.r@student.edu', 'Electronics', 'Cultural Committee', 'EC21023', '+91 9700000002', 'active'],
    ['CL003', 'Arjun Mehta', 'arjun.m@student.edu', 'Mechanical', 'Sports Committee', 'ME21067', '+91 9700000003', 'active'],
  ];
  for (const row of clubLeads) insertClubLead.run(...row);

  console.log('Database seeded with initial data.');
}

module.exports = db;
