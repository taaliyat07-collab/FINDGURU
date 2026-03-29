// ============================================
// FindGuru — Mock Data
// ============================================

const DOMAINS = [
  { id: 'd1', name: 'Academics', icon: '📚', desc: 'School & college subjects from expert tutors', count: 1240 },
  { id: 'd2', name: 'Competitive Exams', icon: '🎯', desc: 'JEE, NEET, UPSC, CAT & more prep', count: 860 },
  { id: 'd3', name: 'Career Guidance', icon: '🧠', desc: 'Counseling, resume building & interview prep', count: 430 },
  { id: 'd4', name: 'Extracurricular', icon: '🎨', desc: 'Music, art, dance, coding & hobbies', count: 650 },
];

const SUBJECTS = [
  { id: 's1', domainId: 'd1', name: 'Mathematics', slug: 'mathematics' },
  { id: 's2', domainId: 'd1', name: 'Physics', slug: 'physics' },
  { id: 's3', domainId: 'd1', name: 'Chemistry', slug: 'chemistry' },
  { id: 's4', domainId: 'd1', name: 'Biology', slug: 'biology' },
  { id: 's5', domainId: 'd1', name: 'English', slug: 'english' },
  { id: 's6', domainId: 'd1', name: 'Computer Science', slug: 'computer-science' },
  { id: 's7', domainId: 'd2', name: 'JEE Mains', slug: 'jee-mains' },
  { id: 's8', domainId: 'd2', name: 'JEE Advanced', slug: 'jee-advanced' },
  { id: 's9', domainId: 'd2', name: 'NEET', slug: 'neet' },
  { id: 's10', domainId: 'd2', name: 'UPSC', slug: 'upsc' },
  { id: 's11', domainId: 'd2', name: 'CAT', slug: 'cat' },
  { id: 's12', domainId: 'd3', name: 'Career Counseling', slug: 'career-counseling' },
  { id: 's13', domainId: 'd3', name: 'Resume Building', slug: 'resume-building' },
  { id: 's14', domainId: 'd3', name: 'Interview Prep', slug: 'interview-prep' },
  { id: 's15', domainId: 'd4', name: 'Guitar', slug: 'guitar' },
  { id: 's16', domainId: 'd4', name: 'Painting', slug: 'painting' },
  { id: 's17', domainId: 'd4', name: 'Dance', slug: 'dance' },
  { id: 's18', domainId: 'd4', name: 'Python Programming', slug: 'python-programming' },
];

const TUTORS = [
  {
    id: 't1', name: 'Dr. Priya Sharma', initials: 'PS',
    headline: 'PhD Mathematics | IIT Delhi | 12 Years Experience',
    bio: 'Passionate about making mathematics intuitive and fun. I specialize in helping students build strong foundations from Class 8 to competitive exam level. My teaching method focuses on conceptual clarity, problem-solving techniques, and real-world applications.',
    subjects: ['s1', 's7', 's8'],
    domains: ['d1', 'd2'],
    rating: 4.9, reviews: 247, sessions: 1850,
    experience: 12, hourlyRate: 800,
    verified: true, premium: true,
    teachingMode: 'both',
    education: [{ degree: 'PhD Mathematics', institution: 'IIT Delhi', year: 2014 }, { degree: 'M.Sc Mathematics', institution: 'Delhi University', year: 2010 }],
    location: { lat: 28.6139, lng: 77.2090, address: 'Connaught Place, New Delhi', city: 'New Delhi' },
    maxTravelKm: 10,
    availability: {
      0: [{ start: '09:00', end: '12:00' }, { start: '14:00', end: '18:00' }],
      1: [{ start: '10:00', end: '13:00' }, { start: '15:00', end: '19:00' }],
      2: [{ start: '09:00', end: '12:00' }, { start: '14:00', end: '18:00' }],
      3: [{ start: '10:00', end: '13:00' }, { start: '15:00', end: '19:00' }],
      4: [{ start: '09:00', end: '12:00' }, { start: '14:00', end: '17:00' }],
      5: [{ start: '10:00', end: '14:00' }],
      6: []
    }
  },
  {
    id: 't2', name: 'Rahul Verma', initials: 'RV',
    headline: 'NEET Expert | AIIMS Graduate | 8 Years',
    bio: 'As an AIIMS graduate, I bring practical medical knowledge to NEET preparation. My students consistently score 650+ in NEET. I focus on high-yield topics, mnemonics, and strategic study planning.',
    subjects: ['s3', 's4', 's9'],
    domains: ['d1', 'd2'],
    rating: 4.8, reviews: 189, sessions: 1420,
    experience: 8, hourlyRate: 700,
    verified: true, premium: false,
    teachingMode: 'offline',
    education: [{ degree: 'MBBS', institution: 'AIIMS Delhi', year: 2016 }],
    location: { lat: 28.5672, lng: 77.2100, address: 'South Delhi', city: 'New Delhi' },
    maxTravelKm: 8,
    availability: {
      0: [{ start: '16:00', end: '20:00' }],
      1: [{ start: '16:00', end: '20:00' }],
      2: [{ start: '16:00', end: '20:00' }],
      3: [{ start: '16:00', end: '20:00' }],
      4: [{ start: '16:00', end: '20:00' }],
      5: [{ start: '10:00', end: '18:00' }],
      6: [{ start: '10:00', end: '14:00' }]
    }
  },
  {
    id: 't3', name: 'Ananya Patel', initials: 'AP',
    headline: 'Career Coach | MBA IIM-A | Corporate Trainer',
    bio: 'Former McKinsey consultant turned career coach. I help students and young professionals navigate career decisions, ace interviews, and build powerful resumes that stand out.',
    subjects: ['s12', 's13', 's14'],
    domains: ['d3'],
    rating: 4.7, reviews: 94, sessions: 620,
    experience: 6, hourlyRate: 1200,
    verified: true, premium: true,
    teachingMode: 'both',
    education: [{ degree: 'MBA', institution: 'IIM Ahmedabad', year: 2018 }],
    location: { lat: 28.6304, lng: 77.2177, address: 'Karol Bagh, New Delhi', city: 'New Delhi' },
    maxTravelKm: 5,
    availability: {
      0: [], 1: [{ start: '18:00', end: '21:00' }],
      2: [{ start: '18:00', end: '21:00' }],
      3: [{ start: '18:00', end: '21:00' }],
      4: [{ start: '18:00', end: '21:00' }],
      5: [{ start: '11:00', end: '17:00' }],
      6: [{ start: '11:00', end: '17:00' }]
    }
  },
  {
    id: 't4', name: 'Vikram Singh', initials: 'VS',
    headline: 'Physics Wizard | NIT Grad | Concept Builder',
    bio: 'NIT alumnus with a gift for breaking down complex physics concepts into simple, memorable explanations. Board exam and JEE specialist.',
    subjects: ['s2', 's7', 's8'],
    domains: ['d1', 'd2'],
    rating: 4.6, reviews: 156, sessions: 980,
    experience: 5, hourlyRate: 600,
    verified: true, premium: false,
    teachingMode: 'offline',
    education: [{ degree: 'B.Tech ECE', institution: 'NIT Warangal', year: 2019 }],
    location: { lat: 28.6508, lng: 77.2334, address: 'Rajouri Garden, New Delhi', city: 'New Delhi' },
    maxTravelKm: 7,
    availability: {
      0: [{ start: '09:00', end: '13:00' }, { start: '15:00', end: '20:00' }],
      1: [{ start: '09:00', end: '13:00' }, { start: '15:00', end: '20:00' }],
      2: [{ start: '09:00', end: '13:00' }],
      3: [{ start: '09:00', end: '13:00' }, { start: '15:00', end: '20:00' }],
      4: [{ start: '09:00', end: '13:00' }, { start: '15:00', end: '20:00' }],
      5: [{ start: '09:00', end: '17:00' }], 6: []
    }
  },
  {
    id: 't5', name: 'Meera Krishnan', initials: 'MK',
    headline: 'Guitar & Music Theory | Berklee Certified',
    bio: 'Berklee-certified music instructor bringing world-class guitar and music theory education to your doorstep. From beginners to advanced players, I tailor my approach to each student.',
    subjects: ['s15'],
    domains: ['d4'],
    rating: 4.9, reviews: 78, sessions: 520,
    experience: 7, hourlyRate: 900,
    verified: true, premium: false,
    teachingMode: 'offline',
    education: [{ degree: 'Berklee Online Certificate', institution: 'Berklee College of Music', year: 2017 }],
    location: { lat: 28.5355, lng: 77.2510, address: 'Saket, New Delhi', city: 'New Delhi' },
    maxTravelKm: 6,
    availability: {
      0: [{ start: '10:00', end: '18:00' }],
      1: [{ start: '14:00', end: '20:00' }],
      2: [{ start: '14:00', end: '20:00' }],
      3: [{ start: '14:00', end: '20:00' }],
      4: [{ start: '14:00', end: '20:00' }],
      5: [{ start: '10:00', end: '18:00' }],
      6: [{ start: '10:00', end: '14:00' }]
    }
  },
  {
    id: 't6', name: 'Arjun Kapoor', initials: 'AK',
    headline: 'UPSC Mentor | IAS 2020 | Political Science',
    bio: 'Cleared UPSC CSE in my second attempt. I mentor aspirants with strategic planning, answer writing skills, and optional subject preparation for Political Science.',
    subjects: ['s10'],
    domains: ['d2'],
    rating: 4.8, reviews: 62, sessions: 340,
    experience: 4, hourlyRate: 1500,
    verified: true, premium: true,
    teachingMode: 'both',
    education: [{ degree: 'M.A. Political Science', institution: 'JNU', year: 2018 }],
    location: { lat: 28.6100, lng: 77.2300, address: 'Old Rajinder Nagar, New Delhi', city: 'New Delhi' },
    maxTravelKm: 5,
    availability: {
      0: [{ start: '07:00', end: '10:00' }, { start: '18:00', end: '21:00' }],
      1: [{ start: '07:00', end: '10:00' }],
      2: [{ start: '07:00', end: '10:00' }, { start: '18:00', end: '21:00' }],
      3: [{ start: '07:00', end: '10:00' }],
      4: [{ start: '07:00', end: '10:00' }, { start: '18:00', end: '21:00' }],
      5: [{ start: '09:00', end: '15:00' }], 6: []
    }
  },
  {
    id: 't7', name: 'Sneha Gupta', initials: 'SG',
    headline: 'English & Communication | Cambridge Certified',
    bio: 'Cambridge CELTA certified English teacher. I specialize in spoken English, business communication, creative writing, and exam preparation for IELTS/TOEFL.',
    subjects: ['s5'],
    domains: ['d1'],
    rating: 4.7, reviews: 132, sessions: 890,
    experience: 9, hourlyRate: 550,
    verified: true, premium: false,
    teachingMode: 'both',
    education: [{ degree: 'CELTA', institution: 'Cambridge University', year: 2015 }, { degree: 'M.A. English', institution: 'Jamia Millia Islamia', year: 2013 }],
    location: { lat: 28.5921, lng: 77.2460, address: 'Lajpat Nagar, New Delhi', city: 'New Delhi' },
    maxTravelKm: 8,
    availability: {
      0: [{ start: '08:00', end: '12:00' }],
      1: [{ start: '08:00', end: '12:00' }, { start: '16:00', end: '20:00' }],
      2: [{ start: '08:00', end: '12:00' }, { start: '16:00', end: '20:00' }],
      3: [{ start: '08:00', end: '12:00' }],
      4: [{ start: '08:00', end: '12:00' }, { start: '16:00', end: '20:00' }],
      5: [{ start: '10:00', end: '16:00' }],
      6: [{ start: '10:00', end: '14:00' }]
    }
  },
  {
    id: 't8', name: 'Rohan Mehta', initials: 'RM',
    headline: 'Python & Web Dev | IIT Bombay | Full Stack',
    bio: 'IIT Bombay CS grad and full-stack developer. Teaching Python programming, web development, and data structures. From zero to hero — learn coding the practical way.',
    subjects: ['s6', 's18'],
    domains: ['d1', 'd4'],
    rating: 4.8, reviews: 203, sessions: 1100,
    experience: 6, hourlyRate: 750,
    verified: true, premium: true,
    teachingMode: 'both',
    education: [{ degree: 'B.Tech CS', institution: 'IIT Bombay', year: 2018 }],
    location: { lat: 28.6280, lng: 77.1780, address: 'Janakpuri, New Delhi', city: 'New Delhi' },
    maxTravelKm: 10,
    availability: {
      0: [{ start: '10:00', end: '20:00' }],
      1: [{ start: '18:00', end: '22:00' }],
      2: [{ start: '18:00', end: '22:00' }],
      3: [{ start: '18:00', end: '22:00' }],
      4: [{ start: '18:00', end: '22:00' }],
      5: [{ start: '10:00', end: '20:00' }],
      6: [{ start: '10:00', end: '16:00' }]
    }
  }
];

// Simulated bookings
const BOOKINGS = [
  { id: 'b1', studentId: 'u1', tutorId: 't1', subjectId: 's1', date: '2026-04-02', startTime: '10:00', endTime: '11:00', status: 'confirmed', fee: 800 },
  { id: 'b2', studentId: 'u1', tutorId: 't4', subjectId: 's2', date: '2026-04-04', startTime: '15:00', endTime: '16:00', status: 'pending', fee: 600 },
  { id: 'b3', studentId: 'u1', tutorId: 't5', subjectId: 's15', date: '2026-03-25', startTime: '14:00', endTime: '15:00', status: 'completed', fee: 900 },
  { id: 'b4', studentId: 'u1', tutorId: 't7', subjectId: 's5', date: '2026-03-20', startTime: '08:00', endTime: '09:00', status: 'completed', fee: 550 },
];

// App State
const AppState = {
  currentUser: null,
  isAuthenticated: false,
  searchFilters: { domain: null, subject: null, rating: null, maxPrice: null, teachingMode: null, radius: 10, sort: 'relevance' },
  bookingDraft: null,
};

// Helper to get subject name by ID
function getSubjectName(id) {
  const s = SUBJECTS.find(s => s.id === id);
  return s ? s.name : 'Unknown';
}

// Helper to get domain by ID
function getDomain(id) {
  return DOMAINS.find(d => d.id === id);
}

// Helper to get tutor by ID
function getTutor(id) {
  return TUTORS.find(t => t.id === id);
}
