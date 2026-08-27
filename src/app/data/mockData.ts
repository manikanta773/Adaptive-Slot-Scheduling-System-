// Mock data for the scheduling system

export interface Event {
  id: string;
  title: string;
  type: 'workshop' | 'seminar' | 'competition' | 'cultural' | 'sports' | 'academic';
  category: string;
  description: string;
  organizer: string;
  organizerId: string;
  date: string;
  startTime: string;
  endTime: string;
  venue: string;
  capacity: number;
  registered: number;
  fee: number;
  status: 'pending' | 'approved' | 'rejected' | 'completed';
  approvedBy?: string;
  certificateReady: boolean;
}

export interface Participant {
  id: string;
  name: string;
  studentId: string;
  department: string;
  year: string;
  email: string;
  phone: string;
  eventId: string;
  registrationDate: string;
  paymentStatus: 'paid' | 'unpaid' | 'pending';
  paymentId?: string;
  attendance: boolean;
  certificateIssued: boolean;
}

export interface Resource {
  id: string;
  name: string;
  type: 'room' | 'lab' | 'auditorium' | 'ground' | 'equipment';
  capacity: number;
  location: string;
  facilities: string[];
  status: 'available' | 'occupied' | 'maintenance';
  incharge?: string;
  department?: string;
}

export interface SlotBooking {
  id: string;
  resourceId: string;
  eventId?: string;
  requestedBy: string;
  date: string;
  startTime: string;
  endTime: string;
  purpose: string;
  status: 'pending' | 'approved' | 'rejected' | 'blocked';
  conflict: boolean;
}

export interface Student {
  id: string;
  name: string;
  email: string;
  department: string;
  year: string;
  rollNumber: string;
  phone: string;
  status: 'active' | 'inactive';
}

export interface Faculty {
  id: string;
  name: string;
  email: string;
  department: string;
  designation: string;
  phone: string;
  role: 'faculty' | 'hod' | 'principal';
  status: 'active' | 'inactive';
}

export interface ClubLead {
  id: string;
  name: string;
  email: string;
  department: string;
  clubName: string;
  studentId: string;
  phone: string;
  status: 'active' | 'inactive';
}

// Mock Events
export const mockEvents: Event[] = [
  {
    id: 'EVT001',
    title: 'AI & Machine Learning Workshop',
    type: 'workshop',
    category: 'Technical',
    description: 'Hands-on workshop covering fundamentals of AI and ML with real-world applications.',
    organizer: 'Tech Club',
    organizerId: 'CL001',
    date: '2026-03-15',
    startTime: '10:00',
    endTime: '16:00',
    venue: 'Computer Lab 1',
    capacity: 50,
    registered: 45,
    fee: 200,
    status: 'approved',
    approvedBy: 'Dr. Sarah Johnson',
    certificateReady: true,
  },
  {
    id: 'EVT002',
    title: 'Annual Tech Fest 2026',
    type: 'cultural',
    category: 'Cultural',
    description: 'Three-day technical and cultural festival with competitions, exhibitions, and performances.',
    organizer: 'Cultural Committee',
    organizerId: 'CL002',
    date: '2026-03-20',
    startTime: '09:00',
    endTime: '18:00',
    venue: 'Main Auditorium',
    capacity: 500,
    registered: 387,
    fee: 0,
    status: 'approved',
    approvedBy: 'Dr. Sarah Johnson',
    certificateReady: false,
  },
  {
    id: 'EVT003',
    title: 'Coding Competition - Code Sprint',
    type: 'competition',
    category: 'Technical',
    description: '24-hour coding hackathon with exciting prizes and networking opportunities.',
    organizer: 'CS Department',
    organizerId: 'CL003',
    date: '2026-03-25',
    startTime: '08:00',
    endTime: '08:00',
    venue: 'CS Block',
    capacity: 100,
    registered: 78,
    fee: 150,
    status: 'pending',
    certificateReady: false,
  },
  {
    id: 'EVT004',
    title: 'Career Guidance Seminar',
    type: 'seminar',
    category: 'Academic',
    description: 'Industry experts share insights on career paths, interview preparation, and skill development.',
    organizer: 'Placement Cell',
    organizerId: 'CL004',
    date: '2026-04-05',
    startTime: '14:00',
    endTime: '17:00',
    venue: 'Auditorium B',
    capacity: 200,
    registered: 156,
    fee: 0,
    status: 'approved',
    approvedBy: 'Dr. Sarah Johnson',
    certificateReady: true,
  },
  {
    id: 'EVT005',
    title: 'Inter-College Sports Meet',
    type: 'sports',
    category: 'Sports',
    description: 'Annual sports competition featuring athletics, cricket, football, and basketball.',
    organizer: 'Sports Committee',
    organizerId: 'CL005',
    date: '2026-04-10',
    startTime: '07:00',
    endTime: '17:00',
    venue: 'Sports Ground',
    capacity: 300,
    registered: 245,
    fee: 100,
    status: 'rejected',
    certificateReady: false,
  },
];

// Mock Participants
export const mockParticipants: Participant[] = [
  {
    id: 'P001',
    name: 'Emma Wilson',
    studentId: 'STU2024001',
    department: 'Electronics',
    year: '3rd Year',
    email: 'emma.wilson@student.edu',
    phone: '+91 9876543210',
    eventId: 'EVT001',
    registrationDate: '2026-03-01',
    paymentStatus: 'paid',
    paymentId: 'PAY001',
    attendance: true,
    certificateIssued: false,
  },
  {
    id: 'P002',
    name: 'Rahul Sharma',
    studentId: 'STU2024002',
    department: 'Computer Science',
    year: '2nd Year',
    email: 'rahul.sharma@student.edu',
    phone: '+91 9876543211',
    eventId: 'EVT001',
    registrationDate: '2026-03-02',
    paymentStatus: 'paid',
    paymentId: 'PAY002',
    attendance: true,
    certificateIssued: false,
  },
  {
    id: 'P003',
    name: 'Priya Patel',
    studentId: 'STU2024003',
    department: 'Mechanical',
    year: '4th Year',
    email: 'priya.patel@student.edu',
    phone: '+91 9876543212',
    eventId: 'EVT001',
    registrationDate: '2026-03-03',
    paymentStatus: 'pending',
    attendance: false,
    certificateIssued: false,
  },
];

// Mock Resources
export const mockResources: Resource[] = [
  {
    id: 'RES001',
    name: 'Computer Lab 1',
    type: 'lab',
    capacity: 60,
    location: 'CS Block, Floor 2',
    facilities: ['Projector', 'AC', 'High-speed WiFi', '60 Workstations'],
    status: 'available',
    incharge: 'Dr. Sarah Johnson',
    department: 'Computer Science',
  },
  {
    id: 'RES002',
    name: 'Main Auditorium',
    type: 'auditorium',
    capacity: 500,
    location: 'Administrative Block',
    facilities: ['Sound System', 'Projector', 'AC', 'Stage', 'Green Room'],
    status: 'available',
    incharge: 'Prof. Michael Chen',
    department: 'Administration',
  },
  {
    id: 'RES003',
    name: 'Seminar Hall A',
    type: 'room',
    capacity: 100,
    location: 'Library Block, Floor 3',
    facilities: ['Projector', 'AC', 'Whiteboard', 'WiFi'],
    status: 'occupied',
    incharge: 'Dr. Emily Davis',
    department: 'Library',
  },
  {
    id: 'RES004',
    name: 'Sports Ground',
    type: 'ground',
    capacity: 1000,
    location: 'Behind Main Building',
    facilities: ['Cricket Pitch', 'Football Field', 'Running Track', 'Seating'],
    status: 'available',
    incharge: 'Coach Rajesh Kumar',
    department: 'Physical Education',
  },
];

// Mock Slot Bookings
export const mockSlotBookings: SlotBooking[] = [
  {
    id: 'SLT001',
    resourceId: 'RES001',
    eventId: 'EVT001',
    requestedBy: 'Tech Club',
    date: '2026-03-15',
    startTime: '10:00',
    endTime: '16:00',
    purpose: 'AI & ML Workshop',
    status: 'approved',
    conflict: false,
  },
  {
    id: 'SLT002',
    resourceId: 'RES002',
    eventId: 'EVT002',
    requestedBy: 'Cultural Committee',
    date: '2026-03-20',
    startTime: '09:00',
    endTime: '18:00',
    purpose: 'Tech Fest',
    status: 'approved',
    conflict: false,
  },
  {
    id: 'SLT003',
    resourceId: 'RES001',
    requestedBy: 'CS Department',
    date: '2026-03-25',
    startTime: '10:00',
    endTime: '16:00',
    purpose: 'Coding Competition',
    status: 'pending',
    conflict: true,
  },
];

// Mock Students
export const mockStudents: Student[] = [
  { id: 'STU001', name: 'Emma Wilson', email: 'emma.w@student.edu', department: 'Electronics', year: '3rd', rollNumber: 'EC21001', phone: '+91 9876543210', status: 'active' },
  { id: 'STU002', name: 'Rahul Sharma', email: 'rahul.s@student.edu', department: 'Computer Science', year: '2nd', rollNumber: 'CS22001', phone: '+91 9876543211', status: 'active' },
  { id: 'STU003', name: 'Priya Patel', email: 'priya.p@student.edu', department: 'Mechanical', year: '4th', rollNumber: 'ME20001', phone: '+91 9876543212', status: 'active' },
];

// Mock Faculty
export const mockFaculty: Faculty[] = [
  { id: 'FAC001', name: 'Dr. Sarah Johnson', email: 'sarah.j@asss.edu', department: 'Administration', designation: 'Principal', phone: '+91 9800000001', role: 'principal', status: 'active' },
  { id: 'FAC002', name: 'Prof. Michael Chen', email: 'michael.c@asss.edu', department: 'Computer Science', designation: 'HOD', phone: '+91 9800000002', role: 'hod', status: 'active' },
  { id: 'FAC003', name: 'Dr. Anita Desai', email: 'anita.d@asss.edu', department: 'Electronics', designation: 'Associate Professor', phone: '+91 9800000003', role: 'faculty', status: 'active' },
];

// Mock Club Leads
export const mockClubLeads: ClubLead[] = [
  { id: 'CL001', name: 'Alex Kumar', email: 'alex.k@student.edu', department: 'Computer Science', clubName: 'Tech Club', studentId: 'CS21045', phone: '+91 9700000001', status: 'active' },
  { id: 'CL002', name: 'Maya Reddy', email: 'maya.r@student.edu', department: 'Electronics', clubName: 'Cultural Committee', studentId: 'EC21023', phone: '+91 9700000002', status: 'active' },
  { id: 'CL003', name: 'Arjun Mehta', email: 'arjun.m@student.edu', department: 'Mechanical', clubName: 'Sports Committee', studentId: 'ME21067', phone: '+91 9700000003', status: 'active' },
];

// Analytics data
export const analyticsData = {
  totalEvents: 45,
  activeEvents: 12,
  totalParticipants: 2340,
  revenue: 156000,
  monthlyRegistrations: [
    { id: 'oct-2024', month: 'Oct', count: 234 },
    { id: 'nov-2024', month: 'Nov', count: 345 },
    { id: 'dec-2024', month: 'Dec', count: 289 },
    { id: 'jan-2025', month: 'Jan', count: 412 },
    { id: 'feb-2025', month: 'Feb', count: 378 },
    { id: 'mar-2025', month: 'Mar', count: 682 },
  ],
  eventsByType: [
    { id: 'workshop', type: 'Workshop', count: 15, color: '#2F5DAB' },
    { id: 'seminar', type: 'Seminar', count: 12, color: '#43A047' },
    { id: 'competition', type: 'Competition', count: 8, color: '#FFA726' },
    { id: 'cultural', type: 'Cultural', count: 6, color: '#E53935' },
    { id: 'sports', type: 'Sports', count: 4, color: '#8E24AA' },
  ],
};
