// Utility to generate realistic participant data

const firstNames = [
  'Aarav', 'Vivaan', 'Aditya', 'Vihaan', 'Arjun', 'Sai', 'Arnav', 'Ayaan', 'Krishna', 'Ishaan',
  'Ananya', 'Diya', 'Pari', 'Aadhya', 'Navya', 'Sara', 'Anika', 'Kiara', 'Myra', 'Saanvi',
  'Rohan', 'Karan', 'Varun', 'Rahul', 'Amit', 'Yash', 'Akash', 'Nikhil', 'Aditya', 'Siddharth',
  'Priya', 'Neha', 'Sneha', 'Pooja', 'Anjali', 'Riya', 'Tanvi', 'Ishita', 'Shreya', 'Kavya'
];

const lastNames = [
  'Sharma', 'Kumar', 'Patel', 'Singh', 'Verma', 'Reddy', 'Gupta', 'Joshi', 'Mehta', 'Nair',
  'Iyer', 'Rao', 'Pillai', 'Agarwal', 'Shah', 'Desai', 'Kulkarni', 'Bhat', 'Menon', 'Setty',
  'Chopra', 'Malhotra', 'Kapoor', 'Bansal', 'Agrawal', 'Jain', 'Sinha', 'Das', 'Ghosh', 'Pandey'
];

const departments = [
  'Computer Science',
  'Electronics',
  'Mechanical',
  'Civil',
  'Electrical',
  'Information Technology',
  'Biotechnology',
  'Chemical'
];

const years = ['1st Year', '2nd Year', '3rd Year', '4th Year'];

export function generateParticipantName(index: number): string {
  const firstName = firstNames[index % firstNames.length];
  const lastName = lastNames[Math.floor(index / firstNames.length) % lastNames.length];
  return `${firstName} ${lastName}`;
}

export function generateParticipants(eventId: string, count: number, eventFee: number) {
  const participants = [];
  const paidCount = Math.floor(count * 0.9); // 90% paid
  
  for (let i = 0; i < count; i++) {
    const name = generateParticipantName(i);
    const department = departments[i % departments.length];
    const year = years[i % years.length];
    const studentNum = String(2024001 + i).padStart(7, '0');
    const isPaid = i < paidCount;
    
    participants.push({
      id: `P${eventId}_${String(i + 1).padStart(3, '0')}`,
      name,
      studentId: `STU${studentNum}`,
      department,
      year,
      email: `${name.toLowerCase().replace(' ', '.')}@student.edu`,
      phone: `+91 ${9000000000 + i}`,
      eventId,
      registrationDate: new Date(2026, 2, Math.floor(Math.random() * 10) + 1).toISOString().split('T')[0],
      paymentStatus: isPaid ? 'paid' as const : 'pending' as const,
      paymentId: isPaid ? `PAY${eventId}_${String(i + 1).padStart(3, '0')}` : undefined,
      attendance: Math.random() > 0.1, // 90% attendance
      certificateIssued: false,
    });
  }
  
  return participants;
}

export function calculateEventRevenue(participants: any[], eventFee: number): number {
  const paidParticipants = participants.filter(p => p.paymentStatus === 'paid');
  return paidParticipants.length * eventFee;
}
