/**
 * ============================================================================
 *  CENTRAL PORTFOLIO DATA
 * ----------------------------------------------------------------------------
 *  Every piece of content on the site is driven from this single file.
 *  To customise the portfolio, edit the values below — no component changes
 *  are required.
 *
 *  Data sourced from Dawar Abbas' CV. Sections marked  // TODO: replace
 *  are sensible placeholders you can swap for real content later
 *  (e.g. real GitHub repositories, project screenshots and live demo links).
 * ============================================================================
 */

export const personalInfo = {
  name: 'Dawar Abbas',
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
  twitter: 'https://x.com/', // TODO: replace with your real X/Twitter handle
  email: 'mailto:dawartoor30@gmail.com',
}

/**
 * Headline stats for the Hero / About sections.
 * `value` is animated with react-countup.
 */
export const stats = [
  { label: 'Months at Burak Tec', value: 9, suffix: '+' },
  { label: 'Core Technologies', value: 12, suffix: '+' },
  { label: 'APIs & Services Built', value: 10, suffix: '+' }, // TODO: adjust to your real number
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
 * Featured projects.
 * NOTE: These are representative backend projects that reflect Dawar's
 * stack. Swap the titles, descriptions, `github`, `demo` and `image`
 * values for your real repositories — the layout adapts automatically.
 * `image` may be null to render a generated gradient cover.
 */
export const projects = [
  {
    slug: 'scalable-rest-api',
    title: 'Scalable REST API Service',
    tagline: 'Production-grade Node.js API with layered architecture.',
    description:
      'A modular REST API built with Node.js and Express, featuring JWT authentication, role-based access control, request validation and a clean service/repository architecture backed by PostgreSQL and Prisma.',
    tech: ['Node.js', 'Express', 'PostgreSQL', 'Prisma', 'JWT'],
    github: 'https://github.com/Dawar30',
    demo: null,
    featured: true,
    image: null,
    overview:
      'A backend service designed as a reference implementation for scalable API architecture — the kind of foundation a growing product can build on without rewrites.',
    problem:
      'Early-stage APIs often mix routing, business logic and data access in a single layer, which becomes unmaintainable as the surface area grows.',
    solution:
      'Introduced a clear separation of concerns (controllers → services → repositories), centralized error handling, input validation middleware and typed data access via Prisma.',
    architecture:
      'Express router layer delegates to services; services orchestrate business rules and call Prisma-backed repositories. Redis caches hot reads. Auth is handled by stateless JWTs with refresh tokens.',
    challenges: [
      'Designing a caching strategy that stays correct under concurrent writes.',
      'Keeping the auth flow secure while remaining stateless and horizontally scalable.',
    ],
    lessons: [
      'A thin, well-defined layer boundary pays for itself the moment requirements change.',
      'Caching is a correctness problem before it is a performance one.',
    ],
    improvements: ['Add rate limiting per API key', 'Introduce OpenAPI docs generation'],
    results: ['~40% faster reads after adding Redis caching', 'Consistent < 100ms p95 on core endpoints'],
  },
  {
    slug: 'realtime-cache-layer',
    title: 'Redis Caching & Session Layer',
    tagline: 'High-performance caching layer for read-heavy workloads.',
    description:
      'A reusable caching and session-management module using Redis, with cache-aside patterns, TTL strategies and automatic invalidation hooks to accelerate read-heavy Node.js services.',
    tech: ['Node.js', 'Redis', 'Express', 'TypeScript'],
    github: 'https://github.com/Dawar30',
    demo: null,
    featured: true,
    image: null,
    overview:
      'A drop-in caching layer that sits between the application and the database to dramatically cut response times for frequently requested data.',
    problem: 'Repeated identical database queries were driving up latency and load.',
    solution:
      'Implemented a cache-aside strategy with configurable TTLs and event-driven invalidation so cached data never goes stale silently.',
    architecture:
      'A middleware wraps read handlers, checking Redis before hitting PostgreSQL and writing results back on miss. Write paths publish invalidation events.',
    challenges: ['Avoiding stale reads after writes', 'Choosing sensible TTLs per resource type'],
    lessons: ['Cache invalidation strategy must be designed with the data model, not bolted on.'],
    improvements: ['Add cache warming on deploy', 'Expose cache-hit metrics'],
    results: ['Significant reduction in average query latency', 'Lower database CPU under peak load'],
  },
  {
    slug: 'supabase-backend',
    title: 'Supabase-Powered App Backend',
    tagline: 'Rapid full-stack backend with Supabase & Postgres.',
    description:
      'A full-stack application backend using Supabase for authentication, storage and a PostgreSQL database, with row-level security policies and a React frontend consuming the generated APIs.',
    tech: ['Supabase', 'PostgreSQL', 'React', 'Tailwind CSS'],
    github: 'https://github.com/Dawar30',
    demo: null,
    featured: true,
    image: null,
    overview:
      'An end-to-end application demonstrating how to move fast with Supabase without compromising on security.',
    problem: 'Building auth, storage and a database from scratch slows down early product iteration.',
    solution:
      'Leveraged Supabase for managed auth and Postgres, then enforced data access with row-level security policies rather than trusting the client.',
    architecture:
      'React frontend talks to Supabase client SDK; RLS policies enforce per-user access at the database layer; storage buckets handle file uploads.',
    challenges: ['Writing correct RLS policies', 'Modelling relational data for a real feature set'],
    lessons: ['Pushing authorization into the database removes an entire class of bugs.'],
    improvements: ['Add edge functions for server-side logic', 'Automated policy tests'],
    results: ['Shipped a working full-stack MVP in days, not weeks'],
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
    issuer: 'Professional Certification',
    icon: '♾️',
  },
]

export const navLinks = [
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Projects', href: '#projects' },
  { name: 'Experience', href: '#experience' },
  { name: 'Contact', href: '#contact' },
]
