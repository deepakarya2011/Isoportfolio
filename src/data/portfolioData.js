// Central data store for the portfolio.

export const PROFILE = {
  name: 'Deepak Arya',
  initials: 'DA',
  headline: 'Full Stack Developer | AI Integration | Software Engineer',
  roles: [
    'Full Stack Developer + AI Integration',
    'Frontend Developer + AI Integration',
    'Backend Developer (Node.js, Express.js) + AI Integration',
    'Web Developer',
    'Software Engineer',
    'AI Integration Developer',
    'AI Application Developer',
    'React.js Developer',
  ],
  description:
    'B.Tech graduate in Artificial Intelligence and Machine Learning with 6 months of freelance Full Stack Development experience. I build modern web applications, backend systems, AI-powered applications, and developer tools using JavaScript, React, Node.js, Python, and LLM APIs. Interested in building practical software products with AI integration.',
  email: 'deepakarya20112000@gmail.com',
  location: 'Lucknow, Uttar Pradesh, India',
  resumeUrl: '/Resume/deepak-arya.pdf',
  avatar: '/Profile/profile.webp',
  logo: '/Navbar logo/navbar logo.webp',
}

export const SOCIAL_LINKS = {
  github: 'https://github.com/deepakarya2011',
  linkedin: 'https://www.linkedin.com/in/deepak-arya-860881276/',
  portfolio: 'https://aboutarya.vercel.app/',
}

export const GITHUB_USERNAME = 'deepakarya2011'

// Desktop nav — primary links
export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
]

// Secondary links (hamburger / mobile menu)
export const HAMBURGER_LINKS = [
  { label: 'Education', href: '#education' },
  { label: 'Certificates', href: '#certificates' },
]

export const CAREER_ROLES = [
  'Full Stack Developer + AI Integration',
  'Frontend Developer + AI Integration',
  'Backend Developer (Node.js, Express.js) + AI Integration',
  'Web Developer',
  'Software Engineer',
  'AI Integration Developer',
  'AI Application Developer',
  'React.js Developer',
]

export const HERO_TECH_ICONS = [
  'react',
  'node',
  'python',
  'javascript',
  'mongodb',
  'fastapi',
  'gemini',
  'git',
]

export const HIGHLIGHTS = [
  { title: 'Full Stack Web Apps', icon: 'layers' },
  { title: 'AI & LLM Integration', icon: 'brain' },
  { title: 'REST APIs & Backend', icon: 'api' },
  { title: 'Desktop Developer Tools', icon: 'desktop' },
  { title: 'Responsive UI Design', icon: 'device' },
  { title: 'Problem Solving', icon: 'puzzle' },
]

export const SKILL_GROUPS = [
  {
    category: 'Languages',
    accent: '#38bdf8',
    skills: [
      { name: 'JavaScript (ES6+)', icon: 'javascript' },
      { name: 'HTML5', icon: 'html5' },
      { name: 'CSS3', icon: 'css3' },
      { name: 'Python', icon: 'python' },
    ],
  },
  {
    category: 'AI Integration',
    accent: '#a78bfa',
    skills: [
      { name: 'LLM APIs (OpenAI, Google Gemini, Anthropic Claude)', icon: 'brain' },
      { name: 'Prompt Engineering', icon: 'sparkles' },
      { name: 'AI-powered Features', icon: 'robot' },
      { name: 'Local LLM', icon: 'ollama' },
    ],
  },
  {
    category: 'Frontend',
    accent: '#60a5fa',
    skills: [
      { name: 'React.js', icon: 'react' },
      { name: 'React Native', icon: 'reactnative' },
      { name: 'Bootstrap', icon: 'bootstrap' },
      { name: 'React Router', icon: 'reactrouter' },
      { name: 'Responsive Design', icon: 'device' },
      { name: 'DOM Manipulation', icon: 'code' },
    ],
  },
  {
    category: 'Backend',
    accent: '#22d3ee',
    skills: [
      { name: 'Node.js', icon: 'node' },
      { name: 'Express.js', icon: 'express' },
      { name: 'REST APIs', icon: 'api' },
      { name: 'JWT Authentication', icon: 'jwt' },
      { name: 'Authentication & Authorization', icon: 'shield' },
      { name: 'FastAPI', icon: 'fastapi' },
    ],
  },
  {
    category: 'Database',
    accent: '#34d399',
    skills: [
      { name: 'MongoDB', icon: 'mongodb' },
      { name: 'MongoDB Atlas', icon: 'database' },
    ],
  },
  {
    category: 'Tools',
    accent: '#60a5fa',
    skills: [
      { name: 'Git', icon: 'git' },
      { name: 'GitHub', icon: 'github' },
      { name: 'VS Code', icon: 'vscode' },
      { name: 'Postman', icon: 'postman' },
      { name: 'Cloudinary', icon: 'cloudinary' },
      { name: 'Vercel', icon: 'vercel' },
      { name: 'Railway', icon: 'railway' },
      { name: 'Render', icon: 'render' },
    ],
  },
  {
    category: 'Concepts',
    accent: '#a78bfa',
    skills: [
      { name: 'CRUD Operations', icon: 'database' },
      { name: 'API Integration', icon: 'api' },
      { name: 'Role-Based Access Control (RBAC)', icon: 'shield' },
      { name: 'Real-Time Communication (Socket.IO)', icon: 'socketio' },
      { name: 'Client-Server Architecture', icon: 'server' },
      { name: 'Version Control', icon: 'git' },
      { name: 'Object-Oriented Programming (OOP)', icon: 'oop' },
      { name: 'Data Structures & Algorithms (Basic)', icon: 'dsa' },
      { name: 'Problem Solving', icon: 'puzzle' },
    ],
  },
]

// Featured Projects — ordered strongest and newest first (no duplicates)
export const FEATURED_PROJECTS = [
  {
    id: 'codaryai-ide',
    title: 'CodAryAI IDE',
    type: 'Desktop App',
    platform: 'Desktop Software',
    description:
      'AI-powered local-first desktop coding IDE with Electron, React, TypeScript, Monaco Editor, SQLite, AI providers, agent modes, integrated terminal, Git tools, and live preview.',
    highlight:
      'Local-first AI coding environment with file operations, terminal, Git integration, and multiple AI providers.',
    tech: [
      'Electron',
      'React',
      'TypeScript',
      'Monaco Editor',
      'SQLite',
      'AI Agents',
      'Ollama',
      'OpenAI',
      'Gemini',
    ],
    github: 'https://github.com/deepakarya2011/CodaryAI-IDE',
    demo: null,
    motif: { icon: 'terminal', label: 'LOCAL-FIRST AI IDE', accent: '#38bdf8' },
  },
  {
    id: 'meetdoc-ai',
    title: 'MeetDoc AI',
    type: 'Web App',
    platform: 'Web Application',
    description:
      'AI-powered meeting and video conferencing platform with LiveKit video calling, real-time transcription, meeting history, summaries, action items, and Gemini-powered meeting intelligence.',
    highlight:
      'Real-time meeting transcription in English, Hindi, and Roman-script Hinglish, plus AI summaries and cross-meeting Q&A.',
    tech: [
      'React',
      'Node.js',
      'Express',
      'MongoDB',
      'Python',
      'FastAPI',
      'WebSockets',
      'LiveKit',
      'Whisper',
      'Gemini',
    ],
    github: 'https://github.com/deepakarya2011/MeetDoc-AI',
    demo: 'https://meetdocuflix-ai.vercel.app/dashboard',
    motif: { icon: 'video', label: 'AI MEETING INTELLIGENCE', accent: '#8b5cf6' },
  },
  {
    id: 'motionaryai',
    title: 'MotionaryAI',
    type: 'Desktop App',
    platform: 'Windows Desktop Software',
    description:
      'Windows desktop motion graphics studio for importing, previewing, and rendering HTML/CSS/JavaScript animations with Chromium, Playwright, and FFmpeg. Optional AI-assisted generation.',
    highlight:
      'Desktop motion-graphics workflow with timeline preview and video rendering.',
    licenseNote:
      'Custom repository license — not open-source. Refer to the repository for license terms.',
    tech: [
      'Python',
      'PySide6',
      'Qt WebEngine',
      'Playwright',
      'FFmpeg',
      'Gemini',
      'OpenRouter',
    ],
    github: 'https://github.com/deepakarya2011/MotionaryAI',
    demo: null,
    motif: { icon: 'film', label: 'DESKTOP MOTION STUDIO', accent: '#22d3ee' },
  },
  {
    id: 'datasentinel-ai',
    title: 'DataSentinel AI',
    type: 'Web App',
    platform: 'Web Application',
    description:
      'Data management and ETL web application built with a React and Vite frontend and backend integration, focused on structured data extraction, validation, cleaning, and reporting workflows.',
    highlight:
      'Structured ETL and data validation interface with frontend and backend integration.',
    tech: ['React', 'Vite', 'SQL', 'ETL', 'Data Validation'],
    github: 'https://github.com/deepakarya2011/datasentinel',
    demo: 'https://mydatasentinel.vercel.app/',
    motif: { icon: 'database', label: 'ETL & DATA VALIDATION', accent: '#3b82f6' },
  },
  {
    id: 'sharedrop',
    title: 'ShareDrop — File Sharing Application',
    shortTitle: 'ShareDrop',
    type: 'Web App',
    platform: 'Web Application',
    description:
      'Web-based file-sharing frontend application built with React and Vite for a clean, browser-based file upload and sharing experience.',
    highlight: 'Lightweight React/Vite interface for sharing files online.',
    tech: ['React', 'Vite', 'Frontend', 'File Sharing'],
    github: 'https://github.com/deepakarya2011/FilesharingFrontend',
    demo: 'https://mysharedrop.vercel.app/',
    motif: { icon: 'upload', label: 'WEB FILE SHARING', accent: '#FF8A00' },
  },
  {
    id: 'careerconnect',
    title: 'CareerConnect Job Portal',
    shortTitle: 'CareerConnect',
    type: 'Web App',
    platform: 'Web Application',
    description:
      'Full-stack job portal built with React, Node.js, Express, and MongoDB. Users can browse job listings, search by role or location, and view detailed job information.',
    highlight: 'End-to-end MERN stack job listing, search, and details workflow.',
    tech: ['React', 'Node.js', 'Express', 'MongoDB', 'REST APIs'],
    github: null,
    demo: 'https://careerconnectfrontend.vercel.app/',
    motif: { icon: 'briefcase', label: 'MERN JOB PORTAL', accent: '#FF8A00' },
  },
  {
    id: 'ai-pdf-chatbot',
    title: 'AI PDF Chatbot',
    type: 'AI Tool',
    platform: 'AI Application',
    description:
      'AI-powered PDF question-answering project that allows users to interact with document content through LLM API integration.',
    highlight: 'Interactive document Q&A workflow powered by LLM integration.',
    tech: ['Python', 'LLM APIs', 'PDF Q&A'],
    github: null,
    demo: null,
    motif: { icon: 'filetext', label: 'DOCUMENT Q&A TOOL', accent: '#FF8A00' },
  },
  {
    id: 'caparyai',
    title: 'CaparyAI — Video Caption & Transcription Tool',
    shortTitle: 'CaparyAI',
    type: 'AI Tool',
    platform: 'AI / Media Tool',
    description:
      'Video captioning and transcription workflow with ASR integration, language selection, and Hinglish transliteration support.',
    highlight: 'Streamlined captioning pipeline with multilingual ASR and language selection.',
    tech: ['Python', 'ASR', 'Transcription', 'Hinglish'],
    github: 'https://github.com/deepakarya2011/CaparyAI',
    demo: null,
    motif: { icon: 'captions', label: 'VIDEO TRANSCRIPTION', accent: '#FF8A00' },
  },
]

// Additional projects shown in the unified Projects grid
export const OTHER_PROJECTS = [
  {
    id: 'flixerchat',
    title: 'FlixerChat — Real-Time Chat App',
    shortTitle: 'FlixerChat',
    type: 'Web App',
    description:
      'Real-time chat platform with JWT authentication, Socket.IO messaging, and a responsive UI built on the MERN stack.',
    tech: ['React.js', 'Node.js', 'Socket.IO', 'MongoDB'],
    github: null,
    demo: 'https://flixerchat.vercel.app/',
    motif: { icon: 'chat', label: 'REAL-TIME CHAT APP', accent: '#FF8A00' },
  },
  {
    id: 'taskflow',
    title: 'TaskFlow Manager',
    type: 'Web App',
    description:
      'Task management application supporting creating, updating, deleting, and tracking tasks with backend storage.',
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB'],
    github: null,
    demo: 'https://aryatodolist.vercel.app/',
    motif: { icon: 'tasks', label: 'TASK MANAGEMENT', accent: '#FF8A00' },
  },
  {
    id: 'expense-tracker',
    title: 'Expense Tracker Pro',
    type: 'Web App',
    description:
      'Expense tracking application for managing income and expenses with CRUD operations and an analytics view.',
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB'],
    github: null,
    demo: 'https://expense-tracker-app-ruddy-ten.vercel.app/',
    motif: { icon: 'chart', label: 'FINANCE & ANALYTICS', accent: '#FF8A00' },
  },
  {
    id: 'ai-text-utility',
    title: 'AI Text Utility Tool',
    type: 'Web App',
    description:
      'Productivity web tool for text transformation, formatting, case conversion, word counting, and text analysis.',
    tech: ['React.js', 'JavaScript', 'CSS'],
    github: null,
    demo: null,
    motif: { icon: 'code', label: 'TEXT UTILITY TOOL', accent: '#FF8A00' },
  },
  {
    id: 'qr-generator',
    title: 'QR Code Generator',
    type: 'Web App',
    description:
      'Lightweight tool that generates downloadable QR codes from user input with a clean interface.',
    tech: ['Python', 'JavaScript', 'HTML', 'CSS'],
    github: null,
    demo: null,
    motif: { icon: 'qrcode', label: 'UTILITY GENERATOR', accent: '#FF8A00' },
  },
]

export const EDUCATION = [
  {
    degree: 'Bachelor of Technology (B.Tech)',
    field: 'Artificial Intelligence & Machine Learning',
    school: 'Ambalika Institute of Management and Technology (AKTU)',
    period: 'Graduated: 2026',
    description:
      'Completed B.Tech in Artificial Intelligence & Machine Learning with a focus on AI/ML fundamentals, data structures, OOP, and practical full-stack software engineering.',
  },
  {
    degree: 'Higher Secondary Education (XII)',
    field: 'Science (PCM)',
    school: 'Uttar Pradesh Board',
    period: 'Completed',
    description:
      'Built a strong foundation in mathematics and computer fundamentals that sparked an interest in programming and software development.',
  },
]

export const CERTIFICATES = [
  { title: 'Full Stack Web Development', issuer: 'Self-Paced Program', year: '2024' },
  { title: 'JavaScript Algorithms & Data Structures', issuer: 'freeCodeCamp', year: '2023' },
  { title: 'MongoDB Basics', issuer: 'MongoDB University', year: '2024' },
  { title: 'React.js Essentials', issuer: 'Online Certification', year: '2024' },
  { title: 'Git & GitHub Mastery', issuer: 'Online Certification', year: '2023' },
  { title: 'Problem Solving (Basic)', issuer: 'HackerRank', year: '2023' },
]

// EmailJS configuration
export const RESUMES = [
  {
    id: 'fsd',
    title: 'Full Stack MERN Developer',
    shortLabel: 'Full Stack MERN',
    subtitle: 'MongoDB · Express.js · React.js · Node.js · AI Integration',
    file: '/Resume/FULL%20STACK%20MERN/Deepak-Arya-Resume(FSD).pdf',
    downloadName: 'Deepak-Arya-Resume(FSD).pdf',
    icon: 'layers',
  },
  {
    id: 'webdev',
    title: 'Web Developer',
    shortLabel: 'Web Development',
    subtitle: 'React.js · JavaScript · HTML5 · CSS3 · Responsive UI',
    file: '/Resume/web%20dev/Deepak-Arya-Resume(WEBDEV).pdf',
    downloadName: 'Deepak-Arya-Resume(WEBDEV).pdf',
    icon: 'code',
  },
  {
    id: 'sde',
    title: 'Software Developer (SDE)',
    shortLabel: 'Software',
    subtitle: 'DSA · OOP · Full Stack · Python · Problem Solving',
    file: '/Resume/software%20dev/Deepak-Arya-Resume(SDE).pdf',
    downloadName: 'Deepak-Arya-Resume(SDE).pdf',
    icon: 'terminal',
  },
  {
    id: 'frontend',
    title: 'Frontend Developer',
    shortLabel: 'Frontend',
    subtitle: 'React.js · React Router · Bootstrap · Modern UI/UX',
    file: '/Resume/Frontend/Deepak-Arya-Resume(frontend).pdf',
    downloadName: 'Deepak-Arya-Resume(frontend).pdf',
    icon: 'device',
  },
  {
    id: 'backend',
    title: 'Backend Developer',
    shortLabel: 'Backend',
    subtitle: 'Node.js · Express.js · FastAPI · REST APIs · MongoDB',
    file: '/Resume/backend/Deepak-Arya-Resume(backend).pdf',
    downloadName: 'Deepak-Arya-Resume(backend).pdf',
    icon: 'server',
  },
  {
    id: 'aiappdev',
    title: 'AI Application Developer',
    shortLabel: 'AI',
    subtitle: 'LLM APIs · Prompt Engineering · Local LLMs · Python',
    file: '/Resume/AI%20app%20dev/Deepak-Arya-Resume(AIappdev).pdf',
    downloadName: 'Deepak-Arya-Resume(AIappdev).pdf',
    icon: 'brain',
  },
]

export const EMAILJS_CONFIG = {
  serviceId: 'service_6px5ygm',
  templateId: 'template_ymvr4h4',
  publicKey: 'Qm4V52W9QS9CWq8TP',
}

export const EXPERIENCE = [
  {
    id: 'freelance-fullstack',
    role: 'Freelance Full Stack Developer',
    duration: 'April 2026 – October 2026',
    periodLength: '6 Months',
    employmentType: 'Freelance / Contract',
    status: 'Completed',
    description:
      'Worked as a freelance Full Stack Developer for 6 months building modern, responsive web applications and a custom MERN Stack Content Management System (CMS) to streamline content planning, script writing, production workflows, SEO management, and publishing from a unified dashboard.',
    responsibilities: [
      'Gathered requirements and translated them into responsive, production-ready web interfaces.',
      'Built full-stack features using React.js on the frontend and Node.js with Express.js on the backend.',
      'Designed REST APIs and integrated MongoDB for structured application data storage.',
      'Implemented JWT authentication, protected routes, and role-aware access flows.',
      'Developed content planning, script editing, SEO management, and workflow status tracking features.',
      'Built search, filtering, labels, and category management across desktop, tablet, and mobile viewports.',
    ],
    techStack: [
      'React.js',
      'Node.js',
      'Express.js',
      'MongoDB',
      'JWT Authentication',
      'REST APIs',
      'HTML5',
      'CSS3',
      'JavaScript',
      'Git',
      'GitHub',
    ],
    highlights: [
      'Full Stack Development',
      'MERN Stack',
      'REST APIs',
      'JWT Authentication',
      'Responsive UI',
      'CMS & Workflow Features',
    ],
  },
]
