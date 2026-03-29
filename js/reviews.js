// ============================================
// FindGuru — Reviews & Ratings Data
// ============================================

const REVIEWS = [
  { id: 'r1', tutorId: 't1', studentName: 'Aditya Kumar', studentInitials: 'AK', rating: 5, date: '2026-03-15', text: 'Dr. Priya is absolutely phenomenal! My JEE Mains math score jumped from 62 to 94 in just 3 months. She breaks down complex problems into simple steps and her patience is unmatched.' },
  { id: 'r2', tutorId: 't1', studentName: 'Meghna Rao', studentInitials: 'MR', rating: 5, date: '2026-03-01', text: 'Best mathematics tutor I have ever had. She makes calculus feel like a breeze. Highly recommended for anyone preparing for JEE!' },
  { id: 'r3', tutorId: 't1', studentName: 'Sahil Jain', studentInitials: 'SJ', rating: 4, date: '2026-02-18', text: 'Great teaching style and very thorough with concepts. Sometimes sessions run a bit long but that\'s because she ensures you truly understand.' },
  { id: 'r4', tutorId: 't2', studentName: 'Prachi Gupta', studentInitials: 'PG', rating: 5, date: '2026-03-20', text: 'Rahul sir made NEET Biology and Chemistry so much easier to understand. His mnemonics are life-saving during exams!' },
  { id: 'r5', tutorId: 't2', studentName: 'Vivek Nair', studentInitials: 'VN', rating: 5, date: '2026-02-25', text: 'Scored 670 in NEET thanks to Rahul sir\'s strategic preparation plan. He knows exactly what NEET asks.' },
  { id: 'r6', tutorId: 't3', studentName: 'Neha Reddy', studentInitials: 'NR', rating: 5, date: '2026-03-10', text: 'Ananya\'s career coaching changed my life. I went from a confused graduate to landing a job at a top MNC within 2 months.' },
  { id: 'r7', tutorId: 't3', studentName: 'Karthik Menon', studentInitials: 'KM', rating: 4, date: '2026-02-28', text: 'Very insightful sessions. She helped me identify my strengths and prepare for interviews with real-world scenarios.' },
  { id: 'r8', tutorId: 't4', studentName: 'Riya Sharma', studentInitials: 'RS', rating: 5, date: '2026-03-18', text: 'Vikram sir makes Physics come alive! His real-world examples help you visualize concepts instead of just memorizing formulas.' },
  { id: 'r9', tutorId: 't4', studentName: 'Aryan Patel', studentInitials: 'AP', rating: 4, date: '2026-03-05', text: 'Solid teaching for JEE Physics. He focuses on building intuition which is exactly what competitive exams need.' },
  { id: 'r10', tutorId: 't5', studentName: 'Rajesh Sharma', studentInitials: 'RS', rating: 5, date: '2026-03-12', text: 'My daughter learned guitar from Meera and now performs at school events! The convenience of having a nearby tutor is unbeatable.' },
  { id: 'r11', tutorId: 't5', studentName: 'Tanya Kapoor', studentInitials: 'TK', rating: 5, date: '2026-02-20', text: 'Meera is incredibly talented and patient. She adapts her teaching to your level and makes learning music pure joy.' },
  { id: 'r12', tutorId: 't6', studentName: 'Deepak Singh', studentInitials: 'DS', rating: 5, date: '2026-03-08', text: 'Arjun sir\'s strategy for UPSC Mains is gold. His answer writing sessions improved my marks dramatically.' },
  { id: 'r13', tutorId: 't7', studentName: 'Fatima Khan', studentInitials: 'FK', rating: 5, date: '2026-03-16', text: 'Sneha ma\'am improved my IELTS speaking score from 6.0 to 7.5. Her techniques for communication are practical and effective.' },
  { id: 'r14', tutorId: 't7', studentName: 'Amit Verma', studentInitials: 'AV', rating: 4, date: '2026-02-22', text: 'Good English teacher. Helped me gain confidence in speaking and presentation skills for my corporate role.' },
  { id: 'r15', tutorId: 't8', studentName: 'Shreya Das', studentInitials: 'SD', rating: 5, date: '2026-03-19', text: 'Rohan sir taught me Python from absolute zero. In 2 months I built my first web app! His project-based approach is amazing.' },
  { id: 'r16', tutorId: 't8', studentName: 'Nikhil Joshi', studentInitials: 'NJ', rating: 5, date: '2026-03-02', text: 'IIT-level coding education at your doorstep. Rohan sir covers DSA, web dev, and even system design. Highly recommend!' },
];

// Chatbot responses
const CHATBOT_RESPONSES = {
  greetings: [
    "Hey there! 👋 I'm GuruBot, your learning assistant. How can I help you today?",
    "Welcome to FindGuru! I can help you find tutors, book sessions, or answer questions about our platform."
  ],
  find_tutor: [
    "I'd love to help you find the perfect tutor! 🎓 What subject are you looking for? You can also tell me your preferred location and budget.",
    "Sure! Tell me what you'd like to learn — I can search across Academics, Competitive Exams, Career Guidance, and Extracurricular domains."
  ],
  subjects: [
    "We cover a wide range! 📚 Here are our top domains:\n\n• **Academics** — Math, Physics, Chemistry, Biology, English, CS\n• **Competitive Exams** — JEE, NEET, UPSC, CAT\n• **Career Guidance** — Counseling, Resume, Interview Prep\n• **Extracurricular** — Guitar, Painting, Dance, Python\n\nWhich area interests you?",
  ],
  pricing: [
    "Our tutor rates range from ₹500 to ₹1,500 per hour depending on expertise and domain. 💰 Career coaching tends to be higher, while academic tutoring starts from ₹500/hr. There's also a small 10% platform fee.",
  ],
  how_it_works: [
    "It's super simple! 🚀\n\n1️⃣ **Search** — Find tutors by subject or location\n2️⃣ **Choose** — Compare profiles, ratings, and reviews\n3️⃣ **Book** — Pick a time slot and confirm\n\nAll sessions are offline, face-to-face with verified tutors near you!",
  ],
  booking: [
    "To book a session:\n\n1. Go to a tutor's profile\n2. Click 'Book Session'\n3. Select a date and available time slot\n4. Add session details\n5. Confirm and you're done! ✅\n\nWant me to help you find a tutor first?",
  ],
  default: [
    "That's a great question! Let me help you with that. You can:\n\n• 🔍 Search for tutors by subject\n• 📅 Book a session\n• 💬 Ask about pricing\n• ℹ️ Learn how FindGuru works\n\nWhat would you like to know?",
    "I'm still learning! 🤖 For now, I can help with finding tutors, understanding pricing, and booking sessions. Try asking me about any of those!",
  ]
};

function getReviewsForTutor(tutorId) {
  return REVIEWS.filter(r => r.tutorId === tutorId);
}

function getChatbotResponse(message) {
  const msg = message.toLowerCase();
  if (msg.match(/hi|hello|hey|namaskar|namaste/)) return CHATBOT_RESPONSES.greetings[Math.floor(Math.random() * CHATBOT_RESPONSES.greetings.length)];
  if (msg.match(/find|search|look|need|want.*tutor/)) return CHATBOT_RESPONSES.find_tutor[0];
  if (msg.match(/subject|learn|teach|domain|what.*offer/)) return CHATBOT_RESPONSES.subjects[0];
  if (msg.match(/price|cost|fee|charge|rate|how much/)) return CHATBOT_RESPONSES.pricing[0];
  if (msg.match(/how.*work|process|step/)) return CHATBOT_RESPONSES.how_it_works[0];
  if (msg.match(/book|schedule|session|appointment/)) return CHATBOT_RESPONSES.booking[0];
  return CHATBOT_RESPONSES.default[Math.floor(Math.random() * CHATBOT_RESPONSES.default.length)];
}
