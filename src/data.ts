export const profile = {
  name: 'Mariam Khaled',
  firstName: 'Mariam',
  role: 'Full-Stack Developer',
  roles: [
    'Full-Stack Developer',
    'React & Node.js Engineer',
    'MERN Stack Developer',
    'TypeScript Developer',
  ],
  location: 'Cairo, Egypt',
  email: 'dahmashmariam@gmail.com',
  phone: '+20 101 762 4675',
  phoneHref: '+201017624675',
  github: 'https://github.com/mariamdahmash',
  linkedin: 'https://www.linkedin.com/in/mariamkhaled-fullstack',
  cv: '/Mariam-Khaled-CV.pdf',
  whatsapp: 'https://wa.me/201017624675',
  tagline:
    'I design and build full-stack web products end to end — from database models and APIs to the interface people actually use.',
  summary:
    'Computer Science graduate and Full-Stack Developer with hands-on experience shipping web applications across the frontend and backend. I work mainly with React, Next.js, Node.js, Express and MongoDB, with production experience in API integration, payment workflows and real-time communication with Socket.IO. I have also taught programming, so I am used to breaking complex systems into pieces other people can follow.',
}

export const stats = [
  { value: 4, suffix: '', label: 'Products shipped' },
  { value: 2, suffix: '', label: 'AWS certifications' },
  { value: 2, suffix: '', label: 'Live SaaS tenants' },
]

export type ExperienceItem = {
  role: string
  company: string
  meta: string
  period: string
  current?: boolean
  bullets: string[]
  stack: string[]
}

export const experience: ExperienceItem[] = [
  {
    role: 'Junior Full-Stack Developer',
    company: 'SYM',
    meta: 'Obour City, Egypt · Full-time',
    period: 'From Dec 2026',
    current: true,
    bullets: [
      'Building and maintaining full-stack features for a light-transport (scooter) company.',
      'Working across the frontend and backend of internal and customer-facing web apps.',
    ],
    stack: ['React', 'Node.js', 'Full-stack'],
  },
  {
    role: 'Full-Stack Developer (MERN)',
    company: 'Tech Zone',
    meta: 'Remote · Part-time',
    period: 'Present',
    current: true,
    bullets: [
      'Develop and maintain full-stack features with MongoDB, Express, React and Node.js.',
      'Build reusable, responsive React components used across the e-learning platform.',
      'Implement REST APIs and wire the frontend to them, including payment workflows.',
      'Add real-time, bidirectional updates with Socket.IO.',
      'Debug and improve reliability, performance and overall user experience.',
    ],
    stack: ['React', 'Node.js', 'Express', 'MongoDB', 'Socket.IO'],
  },
  {
    role: 'Clinic Management SaaS — Training Project',
    company: 'Badr University (BUC)',
    meta: 'Full-stack build · Multi-tenant',
    period: 'Nov 2026 – Dec 2026',
    bullets: [
      'Built a multi-tenant clinic platform: super admin → clinics → clinic admins, with isolated data per tenant.',
      'Public clinic landing pages with specialties, doctors, services and pricing, plus appointment booking.',
      'Real-time notifications for new bookings with Socket.IO; deployed with MongoDB Atlas and Render.',
      'Handed over to the university with live Badr and Shorouk clinic pages.',
    ],
    stack: ['React', 'Node.js', 'MongoDB', 'Socket.IO', 'SaaS'],
  },
  {
    role: 'Programming Instructor',
    company: 'Apex Academy',
    meta: 'Full-time · 8 months',
    period: '2024 – 2025',
    bullets: [
      'Delivered programming concepts through interactive, project-based learning.',
      'Designed coding exercises to strengthen problem-solving and logical thinking.',
      'Mentored students on Object-Oriented Programming and core web fundamentals.',
    ],
    stack: ['JavaScript', 'OOP', 'Teaching'],
  },
]

export type Project = {
  id: string
  name: string
  kicker: string
  badge?: string
  description: string
  highlights: string[]
  stack: string[]
  image?: string
  links: { label: string; href: string; kind: 'live' | 'code' }[]
  accent: string
}

export const projects: Project[] = [
  {
    id: 'badr',
    name: 'Clinic Management SaaS',
    kicker: 'Badr University · Multi-tenant platform',
    badge: 'SaaS',
    description:
      'A multi-tenant clinic management platform: a super admin manages clinics, each clinic has its own admin, doctors, specialties, services and pricing, and every clinic gets a public landing page with online appointment booking.',
    highlights: [
      'Tenant isolation across clinics with role-based access',
      'Public landing pages with specialties, doctors, services and prices',
      'Appointment booking with real-time notifications',
    ],
    stack: ['React', 'Node.js', 'Express', 'MongoDB', 'Socket.IO'],
    image: '/shots/badr.png',
    links: [
      { label: 'Badr clinic', href: 'https://buc-clinic-front.onrender.com/badr-clinic', kind: 'live' },
      { label: 'Shorouk clinic', href: 'https://buc-clinic-front.onrender.com/shorouk-clinic', kind: 'live' },
    ],
    accent: '#22d3ee',
  },
  {
    id: 'fn',
    name: 'FN Academy',
    kicker: 'Full-stack LMS',
    description:
      'A learning management system covering course management, enrollment, payment verification, session scheduling, attendance and student progress — with separate student, operations and admin dashboards.',
    highlights: [
      'Role-based access for admin, operations and students',
      'Online and offline course tracks in one platform',
      'Payment verification workflow and progress tracking',
    ],
    stack: ['React', 'Node.js', 'Express', 'MongoDB', 'Tailwind CSS'],
    image: '/shots/fn.png',
    links: [{ label: 'Code', href: 'https://github.com/mariamdahmash/FN-Academy-', kind: 'code' }],
    accent: '#818cf8',
  },
  {
    id: 'kemet',
    name: 'Kemet Gate',
    kicker: 'Virtual tourism platform',
    description:
      'A virtual tourism platform with immersive 360° panoramic tours, interactive hotspots and narrated stories, connecting visitors with verified tourism companies for real-world trips.',
    highlights: [
      '360° tours with hotspots and audio storytelling',
      'Company registration, verification and moderation',
      'Free and premium plans with real trip booking',
    ],
    stack: ['React', 'Node.js', 'MongoDB', 'Socket.IO', 'Tailwind CSS'],
    image: '/shots/kemet.png',
    links: [
      { label: 'Live demo', href: 'https://drive.google.com/file/d/1RWef2dN3FRcr__9obSP2kQ1LpjCGKe7K/view?usp=sharing', kind: 'live' },
      { label: 'Code', href: 'https://github.com/shahdyasser126/Kemet-Gate', kind: 'code' },
    ],
    accent: '#f59e0b',
  },
  {
    id: 'diwaniya',
    name: 'Diwaniya',
    kicker: 'Mathematics LMS · Kuwait',
    description:
      'A mathematics learning platform for grades 10–12 in Kuwait: video lessons, PDF material, subscription management and online payments, with dedicated student and admin dashboards. Built and delivered for a paying client, now in production.',
    highlights: [
      'In production for a paying client',
      'Subscriptions and online payment integration',
      'Student and admin dashboards with content management',
    ],
    stack: ['React', 'TypeScript', 'Node.js', 'MongoDB', 'Vite'],
    image: '/shots/diwaniya.png',
    links: [
      { label: 'Live site', href: 'https://www.aldiwaniyah.com/', kind: 'live' },
      { label: 'Code', href: 'https://github.com/apexteczone/Aldiwanya-', kind: 'code' },
    ],
    accent: '#34d399',
  },
]

export const skillGroups = [
  {
    title: 'Frontend',
    items: ['React.js', 'Next.js', 'TypeScript', 'JavaScript (ES6+)', 'HTML5', 'CSS3', 'Tailwind CSS', 'Sass', 'Bootstrap', 'Responsive design'],
  },
  {
    title: 'Backend',
    items: ['Node.js', 'Express.js', 'REST APIs', 'JWT authentication', 'Socket.IO', 'MongoDB', 'MySQL'],
  },
  {
    title: 'AI for developers',
    items: ['AI-assisted coding', 'Prompt engineering', 'GitHub Copilot'],
  },
  {
    title: 'Tools & practices',
    items: ['Git & GitHub', 'Postman', 'VS Code', 'Agile & Scrum', 'OWASP Top 10'],
  },
  {
    title: 'Cloud',
    items: ['AWS (Certified Cloud Practitioner)', 'AWS (Certified Developer Associate)', 'Docker', 'Kubernetes', 'Terraform', 'Render', 'MongoDB Atlas'],
  },
]

export const education = {
  degree: 'BSc Computer Science',
  school: 'South Valley University, Egypt',
  period: '2020 – 2024',
  note: 'Graduation project: Excellent',
}

export const certifications = [
  { title: 'AI-based Software Development Diploma', issuer: 'DiGiLiANS · MCIT & Egyptian Military Academy' },
  { title: 'AWS Certified Cloud Practitioner', issuer: 'Amazon Web Services' },
  { title: 'AWS Certified Developer Associate', issuer: 'Amazon Web Services' },
  { title: 'Front-End Development', issuer: 'Sprints' },
  { title: 'Software Development', issuer: 'Orange Digital Center' },
  { title: 'Front-End Developer Professional Certificate', issuer: 'Coursera' },
  { title: 'DevOps Complete Course Specialization', issuer: 'Coursera' },
  { title: 'Berlitz English Certification (B2)', issuer: 'Berlitz' },
]

export const activities = [
  'ACPC programming contest',
  'IEEE student member',
  'Google Developer Groups',
  'Hackathons & robotics',
]
