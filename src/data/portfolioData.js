/**
 * ============================================================================
 *  CENTRAL PORTFOLIO DATA
 * ----------------------------------------------------------------------------
 *  Every piece of content on the site is driven from this single file.
 *  To customise the portfolio, edit the values below — no component changes
 *  are required.
 *
 *  Portfolio content includes details from Dawar's CV and public GitHub
 *  profile and repositories.
 * ============================================================================
 */

export const personalInfo = {
  name: 'Dawar Abbas Toor',
  firstName: 'Dawar',
  // Rotating titles used by the Hero typing animation.
  roles: ['Full Stack Developer', 'Backend Developer', 'Node.js Engineer', 'Problem Solver'],
  headline: 'Full Stack Developer',
  tagline:
    'Building scalable backend systems with Node.js & Express | MongoDB · PostgreSQL · Supabase',
  summary:
    "I'm a Full Stack Developer focused on the backend — designing scalable, well-architected APIs with Node.js and Express. I care about clean architecture, performance, and building systems that stay reliable as they grow. Currently a Back End Developer at Burak Tec and a Software Engineering student at National Textile University.",
  about:
    "I'm a Computer Software Engineering student and backend-focused developer based in Faisalabad, Pakistan. My day-to-day is designing and shipping REST APIs, modelling data with Mongoose and Prisma, and squeezing performance out of systems with smart caching. I enjoy turning fuzzy requirements into clean, maintainable services — and I'm steadily broadening into full-stack work so I can own features end to end. When I'm not writing code, I'm usually learning something new about databases, DevOps, or system design.",
  email: 'dawartoor30@gmail.com',
  location: 'Faisalabad, Punjab, Pakistan',
  availability: 'Open to opportunities',
  responseTime: 'Usually responds within 24 hours',
  resumeUrl: '/Dawar-Abbas-Resume.pdf',
  // Real GitHub avatar — loads the actual profile photo, with a gradient fallback in-app.
  avatar: 'https://github.com/Dawar30.png',
}

export const socials = {
  github: 'https://github.com/Dawar30',
  linkedin: 'https://www.linkedin.com/in/dawar-abbas-252311331/',
  email: 'mailto:dawartoor30@gmail.com',
}

/**
 * Headline stats for the Hero / About sections.
 * `value` is animated with react-countup.
 */
export const stats = [
  { label: 'Months at Burak Tec', value: 13, suffix: '+' },
  { label: 'Core Technologies', value: 12, suffix: '+' },
  { label: 'Public GitHub Repositories', value: 25, suffix: '+' },
  { label: 'Based in', value: 0, display: 'Faisalabad, PK' },
]

/**
 * Skills grouped by category. Icons are rendered as short text labels/emoji
 * inside a glass card (no progress bars, per design spec).
 */
export const skills = [
  {
    category: 'Backend',
    accent: 'from-emerald-400/20 to-emerald-500/5',
    items: [
      { name: 'Node.js', icon: '🟢' },
      { name: 'Express.js', icon: '🚂' },
      { name: 'REST APIs', icon: '🔌' },
      { name: 'GraphQL', icon: '◈' },
      { name: 'Cache Management', icon: '⚡' },
    ],
  },
  {
    category: 'Database',
    accent: 'from-sky-400/20 to-sky-500/5',
    items: [
      { name: 'PostgreSQL', icon: '🐘' },
      { name: 'MongoDB', icon: '🍃' },
      { name: 'Prisma ORM', icon: '△' },
      { name: 'Redis', icon: '🔴' },
      { name: 'Supabase', icon: '⚡' },
    ],
  },
  {
    category: 'Frontend',
    accent: 'from-blue-400/20 to-blue-500/5',
    items: [
      { name: 'React', icon: '⚛️' },
      { name: 'JavaScript', icon: '🟨' },
      { name: 'TypeScript', icon: '🔷' },
      { name: 'Tailwind CSS', icon: '🌊' },
      { name: 'HTML & CSS', icon: '📄' },
    ],
  },
  // {
  //   category: 'Mobile',
  //   accent: 'from-cyan-400/20 to-cyan-500/5',
  //   items: [
  //     { name: 'Flutter', icon: '🦋' },
  //     { name: 'Dart', icon: '🎯' },
  //     { name: 'Firebase', icon: '🔥' },
  //   ],
  // },
  {
    category: 'DevOps & Cloud',
    accent: 'from-orange-400/20 to-orange-500/5',
    items: [
      { name: 'Docker', icon: '🐳' },
      { name: 'CI/CD', icon: '🔁' },
      { name: 'DevOps', icon: '♾️' },
      { name: 'Linux', icon: '🐧' },
    ],
  },
  {
    category: 'Tools',
    accent: 'from-violet-400/20 to-violet-500/5',
    items: [
      { name: 'Git & GitHub', icon: '🌿' },
      { name: 'Postman', icon: '📮' },
      { name: 'VS Code', icon: '💻' },
      { name: 'Vercel', icon: '▲' },
    ],
  },
]

/**
 * Featured projects from Dawar's public GitHub repositories.
 * `image` may be null to render a generated gradient cover.
 */
export const projects = [
  {
    slug: 'panda-chat',
    title: 'Panda Chat',
    tagline: 'Real-time messaging backend with MongoDB, Socket.IO, and Redis.',
    description:
      'A Node.js and Express backend for messaging, with JWT authentication, MongoDB persistence, Socket.IO notifications, Redis-backed caching, and Cloudinary file uploads.',
    tech: ['Node.js', 'Express', 'MongoDB', 'Mongoose', 'Socket.IO', 'Redis', 'JWT', 'Cloudinary'],
    github: 'https://github.com/Dawar30/Panda-Chat',
    demo: null,
    featured: true,
    image: null,
    overview:
      'A messaging backend repository with API routes for users, contacts, conversations, groups, and messages.',
    problem:
      'Messaging applications need to persist conversations and messages while supporting authenticated users, attachments, and timely notifications.',
    solution:
      'The project combines Express controllers and Mongoose models with Socket.IO notifications, Cloudinary uploads, and Redis caching.',
    architecture:
      'Express routes delegate to controllers, Mongoose models persist data in MongoDB, Socket.IO handles real-time events, and Redis supports caching and the Socket.IO adapter.',
    challenges: [
      'Message reads use pagination with a maximum page size.',
      'Message creation and deletion invalidate related cached message data.',
    ],
    lessons: [
      'The repository includes Redis-backed cache helpers and message cache invalidation.',
      'Real-time notifications are integrated with message creation.',
    ],
    improvements: ['Add automated tests for message and upload flows', 'Document environment setup and deployment'],
    results: ['Includes APIs for users, contacts, conversations, groups, and messages', 'Supports file uploads and real-time message notifications'],
  },
  {
    slug: 'devops-project',
    title: 'Markdown-to-HTML Course Pipeline',
    tagline: 'Build and serve HTML pages generated from Markdown course content.',
    description:
      'A Node.js tool that renders course Markdown sources into HTML, with YAML configuration, a local server, and automated tests for its build and rendering workflows.',
    tech: ['Node.js', 'JavaScript', 'Markdown-It', 'YAML', 'Node.js Test Runner'],
    github: 'https://github.com/Dawar30/Devops-Project',
    demo: null,
    featured: true,
    image: null,
    overview:
      'A course-content pipeline that turns Markdown source files into HTML pages.',
    problem: 'Course materials authored in Markdown need to be rendered into pages that can be served and viewed.',
    solution: 'The project provides a build tool, configuration handling, duplicate checks, and a local server for the generated pages.',
    architecture:
      'Node.js build and server utilities use Markdown-It for rendering and js-yaml for configuration. Node’s test runner covers build, configuration, duplicate detection, rendering, and server behavior.',
    challenges: ['The test suite includes configuration and duplicate-source checks.', 'The pipeline has separate build, rendering, and serving utilities.'],
    lessons: ['Automated tests cover the generated content and server workflows.', 'Markdown rendering and YAML configuration are handled by dedicated dependencies.'],
    improvements: ['Add a published live demo', 'Document example course input and generated output'],
    results: ['Builds HTML pages from Markdown sources', 'Includes tests for build, configuration, duplicate detection, rendering, and serving'],
  },
  {
    slug: 'doctor-appointment-app',
    title: 'Doctor Appointment App',
    tagline: 'Flutter app for finding doctors and booking appointments.',
    description:
      'A Flutter mobile app with patient sign-in, doctor listings and profiles, appointment booking, a user profile, and a doctor dashboard, using Firebase Authentication and Cloud Firestore.',
    tech: ['Flutter', 'Dart', 'Firebase', 'Firebase Authentication', 'Cloud Firestore'],
    github: 'https://github.com/Dawar30/on-demad-doctor-appointment-app',
    demo: null,
    featured: true,
    image: null,
    overview:
      'A Flutter application for booking appointments with doctors remotely.',
    problem: 'Patients need to browse available doctors and book appointments from the app.',
    solution: 'The repository includes patient-facing doctor and appointment screens, authentication, user profiles, and a doctor dashboard.',
    architecture:
      'The Flutter app uses Firebase Core, Firebase Authentication, and Cloud Firestore.',
    challenges: ['The app includes separate patient booking and doctor dashboard screens.', 'Authentication and profile flows are represented in the app features.'],
    lessons: ['The project brings its booking experience and Firebase services together in a Flutter app.'],
    improvements: ['Add screenshots and setup instructions to the repository', 'Publish a demo build'],
    results: ['Includes doctor discovery, doctor profiles, appointment booking, and user profile screens', 'Includes a doctor dashboard and Firebase-backed app dependencies'],
  },
]

/**
 * Work experience — vertical timeline.
 */
export const experience = [
  {
    company: 'Burak Tec',
    role: 'Back End Developer',
    duration: 'Nov 2025 — Present',
    location: 'Faisalabad, Pakistan',
    current: true,
    description: [
      'Design and build scalable REST APIs with Node.js and Express.',
      'Model and query data across PostgreSQL and MongoDB using Mongoose and Prisma.',
      'Improve performance with Redis-based caching and query optimization.',
      'Collaborate on clean, maintainable backend architecture.',
    ],
    tech: ['Node.js', 'Express', 'PostgreSQL', 'MongoDB', 'Prisma', 'Redis'],
  },
]

/**
 * Education.
 */
export const education = [
  {
    school: 'National Textile University',
    degree: 'BS, Computer Software Engineering',
    duration: 'Aug 2023 — Jun 2027',
    location: 'Faisalabad, Pakistan',
    description:
      'Bachelor of Science in Computer Software Engineering, building a strong foundation in software design, data structures, databases and systems.',
  },
]

/**
 * Certifications & achievements.
 */
export const certifications = [
  {
    name: 'Introduction to DevOps',
    issuer: 'IBM',
    icon: '♾️',
    url: 'https://coursera.org/share/91c720e632f2ef16df5d5ac75c55c2bf',
  },
  {
    name: 'Introduction to Cloud Computing',
    issuer: 'IBM',
    icon: '☁️',
    url: 'https://coursera.org/share/c3d4881a36ac2d25446354f33f8e2086',
  },
  {
    name: 'Introduction to Agile Development and Scrum',
    issuer: 'IBM',
    icon: '🔄',
    url: 'https://coursera.org/share/cf1fae709f2b3e33bd7ef81e869bf368',
  },
]

export const navLinks = [
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Projects', href: '#projects' },
  { name: 'Experience', href: '#experience' },
  { name: 'Contact', href: '#contact' },
]
