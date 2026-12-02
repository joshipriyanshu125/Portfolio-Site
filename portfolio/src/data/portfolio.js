
export const profile = {
  name: 'Priyanshu Joshi',
  role: 'MERN Stack Developer | Full-Stack Developer | Generative AI',
  location: 'Bhimtal, Uttarakhand, India',
  phone: '+91 9105131502',
  email: 'joshipriyanshu125@gmail.com',
  github: 'https://github.com/joshipriyanshu125',
  linkedin: 'https://linkedin.com/in/priyanshu-joshi0105',
  portfolio: 'https://portfolio-liart-two-pud1w3533c.vercel.app',
  summary: 'MERN Stack Developer and final-year B.Tech Computer Science student specializing in AI-powered full-stack web applications. Built 4 production-style projects with 20+ REST API endpoints, JWT authentication, LLM integration, an autonomous multi-source research pipeline, and a 3D mobile virtual-lab app. Skilled in React.js, Node.js, Express.js, MongoDB, Generative AI, prompt engineering, and RAG.',
  intro: 'Final-year B.Tech CS student specializing in AI-powered full-stack web applications & MERN development.',
  focus: 'Generative AI, Prompt Engineering, RAG & LLM Integration',
  resume: '/Priyanshu_Joshi_Resume.pdf'
};

export const education = [
  {
    institution: 'Birla Institute of Applied Sciences',
    location: 'Bhimtal, India',
    degree: 'Bachelor of Technology in Computer Science and Engineering',
    details: 'CGPA: 7.3/10 (Expected 2027)',
    coursework: 'Data Structures & Algorithms, Database Management Systems, Operating Systems, Computer Networks, Object-Oriented Programming, Software Engineering'
  },
  {
    institution: 'St. Lawrence Sr. Sec. School',
    location: 'Haldwani, Uttarakhand',
    degree: 'Senior Secondary (Class XII), CBSE',
    details: '86% (2023)'
  },
  {
    institution: 'St. Lawrence Sr. Sec. School',
    location: 'Haldwani, Uttarakhand',
    degree: 'Secondary (Class X), CBSE',
    details: '88% (2021)'
  }
];

export const experience = [
  {
    role: 'Web Developer Intern',
    company: 'InternCareerPath',
    duration: '6 Weeks',
    subtitle: 'InternCareerPath | 6 Weeks',
    points: [
      'Designed and developed 2 web projects during a 6-week internship and earned a Letter of Recommendation for the quality of work.'
    ]
  },
  {
    role: 'Independent Full-Stack Developer',
    subtitle: 'Project Experience',
    points: [
      'Designed and developed 4 production-style full-stack and mobile applications using the MERN stack, React Native, REST APIs, JWT authentication, and MongoDB.',
      'Built 20+ REST API endpoints, role-based access controls, database schemas, and responsive interfaces; integrated LLM-powered features across resume, e-commerce, and research applications.'
    ]
  }
];

export const skills = [
  ['React.js', 'Interfaces that feel fast and considered'],
  ['Node.js', 'Reliable server-side applications & RESTful APIs'],
  ['Express.js', 'Clean REST API design, JWT & RBAC'],
  ['MongoDB', 'MongoDB Atlas, Mongoose & NoSQL data modeling'],
  ['Tailwind CSS', 'Purposeful visual systems & responsive design'],
  ['Redux Toolkit', 'Predictable client-side state management'],
  ['Generative AI', 'LLM APIs, Prompt Engineering, RAG & OpenRouter'],
  ['JavaScript', 'Primary language for full-stack delivery'],
  ['React Native', '3D virtual labs & cross-platform mobile (Expo)'],
  ['Three.js', 'Interactive 3D scenes & physics simulation'],
  ['Python', 'AI experimentation, scripting & automation'],
  ['Git / GitHub', 'Versioned delivery, Vercel & Render deployments']
];

export const skillCategories = {
  Languages: ['JavaScript', 'Python', 'Java', 'SQL'],
  Frontend: ['React.js', 'React Native', 'HTML5', 'CSS3', 'Tailwind CSS', 'Redux Toolkit', 'React Router', 'Vite', 'Responsive Design'],
  Backend: ['Node.js', 'Express.js', 'RESTful APIs', 'JWT', 'Authentication', 'Authorization', 'Role-Based Access Control'],
  Databases: ['MongoDB', 'MongoDB Atlas', 'Mongoose', 'MySQL', 'NoSQL'],
  'AI / Generative AI': ['LLM APIs', 'Prompt Engineering', 'RAG', 'AI Agents', 'LLM Integration', 'OpenAI API', 'Gemini API', 'OpenRouter'],
  'Tools & Deployment': ['Git', 'GitHub', 'Postman', 'Cloudinary', 'Expo', 'three.js', 'Vercel', 'Render', 'VS Code'],
  'Core Concepts': ['Data Structures & Algorithms', 'OOP', 'DBMS', 'Operating Systems', 'Computer Networks', 'Software Development'],
  'Soft Skills': ['Leadership', 'Team Collaboration', 'Problem Solving', 'Communication', 'Adaptability']
};

export const projects = [
  {
    id: '01',
    title: 'LabVR — 3D Virtual Labs',
    kind: 'EdTech + 3D Simulation',
    stackHeader: 'React Native (Expo), three.js, react-three-fiber, react-native-svg, AsyncStorage',
    description: 'A fully offline NCERT virtual-lab app (Classes 8–12) built with 3D lab benches and 3 SVG instruments (stopwatch, metre scale, balance), including a complete Class 11 Physics lab on an inclined plane, paired with a teacher web portal for unlocking experiments and auto-scoring.',
    stack: ['React Native (Expo)', 'three.js', 'react-three-fiber', 'react-native-svg', 'AsyncStorage'],
    features: [
      '3D Lab Benches, 3 SVG Instruments (Stopwatch, Metre Scale, Balance) & Class 11 Inclined Plane Lab',
      'Least-Count & Sig-Fig Rules with Seeded Instrument Errors (Zero Error, Parallax, Stopwatch Lag)',
      'Real-Time Physics Engine (Fixed 1/240s Integrator, Energy Accounting) & Least-Squares Graphs',
      'Fault-Tracing Closing Report (Angle, Acceleration, Friction) & Teacher Auto-Scoring Web Portal'
    ],
    github: [
      { label: 'App', url: 'https://github.com/Aditya7pandey/ACEout' },
      { label: 'Web', url: 'https://github.com/joshipriyanshu125/ACEout_Web' }
    ],
    accent: 'emerald'
  },
  {
    id: '02',
    title: 'AI-Powered Gen-Z Fashion E-Commerce Platform',
    kind: 'AI-Powered Commerce',
    stackHeader: 'React.js, Node.js, Express.js, MongoDB, Redux Toolkit, Cloudinary, Tailwind CSS',
    description: 'A MERN fashion storefront covering 7 core workflows—product discovery, authentication, cart, checkout, order tracking, reviews, and admin management—with Redux Toolkit, Cloudinary, JWT authorization, and an AI shopping assistant.',
    stack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Redux Toolkit', 'Cloudinary', 'Tailwind CSS', 'JWT'],
    features: [
      '7 Core Workflows (Discovery, Auth, Cart, Checkout, Order Tracking, Reviews & Admin Management)',
      'AI Shopping Assistant using LLM APIs for Conversational Product Discovery & Recommendations',
      'Redux Toolkit State Management, Cloudinary Media Handling & JWT-Based Authorization',
      'Responsive React.js + Tailwind CSS UI & Mongoose Data Modeling'
    ],
    github: [
      { label: 'GitHub', url: 'https://github.com/joshipriyanshu125/e-commerce' }
    ],
    accent: 'blue'
  },
  {
    id: '03',
    title: 'AI Resume Analyzer & Resume Builder',
    kind: 'AI + Full Stack',
    stackHeader: 'React.js, Node.js, Express.js, MongoDB, OpenRouter, REST APIs',
    description: 'An AI resume platform with ATS scoring, missing-skill detection, keyword optimization, job-role matching, and resume rewriting backed by 10+ secured REST APIs and 4 MongoDB collections.',
    stack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'OpenRouter', 'REST APIs', 'JWT'],
    features: [
      'ATS Scoring, Missing-Skill Detection, Keyword Optimization, Job-Role Matching & Rewriting',
      '10+ Secured REST APIs with JWT for Resume Parsing, Editing, Analysis & Version Management',
      '4 Modeled MongoDB Collections for Resumes, Versions & Analysis Results',
      'OpenRouter LLMs Converting Resume & JD Data into Contextual ATS Recommendations'
    ],
    github: [
      { label: 'GitHub', url: 'https://github.com/joshipriyanshu125/resume_analyzer' }
    ],
    accent: 'cyan'
  },
  {
    id: '04',
    title: 'Council Hub',
    kind: 'MERN Platform',
    stackHeader: 'MongoDB, Express.js, React.js, Node.js, REST APIs',
    description: 'A full-stack counselling platform connecting students and counsellors through registration, appointment booking, record management, and remote sessions.',
    stack: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'REST APIs'],
    features: [
      'Role-Based Auth & Authorization for students and counsellors',
      'Real-Time Chat & 1:1 Audio/Video Sessions for remote counselling',
      'Integrated Online Meeting & Booking Workflows',
      '5 Entity Schemas (Users, Appointments, Sessions, Records, Messages)'
    ],
    github: [
      { label: 'GitHub', url: 'https://github.com/joshipriyanshu125/student-counselling' }
    ],
    accent: 'violet'
  },
  {
    id: '05',
    title: 'DeepResearch AI — Autonomous Research Platform',
    kind: 'Autonomous AI Agent + Full Stack',
    stackHeader: 'React.js (Vite), Node.js, Express.js, MongoDB Atlas, Gemini API, JWT',
    description: 'Built and deployed a full-stack platform that converts a natural-language question into a citation-backed report through a 6-stage pipeline: planning, multi-source search, content extraction, claim analysis, independent verification, and synthesis.',
    stack: ['React.js (Vite)', 'Node.js', 'Express.js', 'MongoDB Atlas', 'Gemini API', 'JWT', 'react-three-fiber'],
    features: [
      '6-Stage Pipeline (Planning, Search, Content Extraction, Claim Analysis, Verification, Synthesis)',
      '7 Search Sources (Tavily, Serper, DuckDuckGo, Google News, Wikipedia, OpenAlex, Crossref)',
      'Evidence Engine with Confidence-Scored Claims & Parallel In-Memory Job Queue',
      'JWT Auth (Access + Refresh Tokens, Axios Auto-Refresh), REST APIs, Polling & Glassmorphism Dashboard'
    ],
    github: [
      { label: 'GitHub', url: 'https://github.com/joshipriyanshu125/deep_research_ai' }
    ],
    accent: 'amber'
  }
];

export const certifications = [
  { name: 'Web Developer Internship Certificate', issuer: 'InternCareerPath', year: '6 Weeks' },
  { name: 'Back End Development and APIs', issuer: 'freeCodeCamp' },
  { name: 'JavaScript Algorithms and Data Structures', issuer: 'freeCodeCamp' },
  { name: 'Graphethon Certificate', issuer: 'Graphic Era Deemed to be University', year: '2025' }
];

export const achievements = [
  { title: 'Finalist — Hack the Future 3.0', detail: 'Finalist at Hack the Future 3.0 National Level Hackathon.' },
  { title: 'Top 25 — Graphethon', detail: 'Secured a Top 25 position in Graphethon among participants across India.' },
  { title: 'Hackathons & Competitions', detail: 'Participant in Smart India Hackathon (SIH) 2024, NASA Hackathon 2024, and other hackathons, delivering full-stack solutions under tight deadlines.' },
  { title: 'Letter of Recommendation — InternCareerPath', detail: 'Earned a Letter of Recommendation from InternCareerPath for Web Developer Intern performance.' }
];

export const milestones = [
  ['2027 (Expected)', 'B.Tech in Computer Science & Engineering (CGPA: 7.3/10)', 'Birla Institute of Applied Sciences, Bhimtal. Relevant Coursework: Data Structures & Algorithms, Database Management Systems, Operating Systems, Computer Networks, Object-Oriented Programming, Software Engineering.'],
  ['Experience', 'Web Developer Intern — InternCareerPath (6 Weeks)', 'Designed and developed 2 web projects during a 6-week internship and earned both an Internship Certificate and a Letter of Recommendation for the quality of work.'],
  ['Experience', 'Independent Full-Stack Developer — Project Experience', 'Designed and developed 4 production-style full-stack and mobile applications (MERN, React Native) with 20+ REST API endpoints, role-based access controls, database schemas, and LLM integrations.'],
  ['2025', 'Finalist — Hack the Future 3.0', 'Finalist at Hack the Future 3.0 National Level Hackathon.'],
  ['2025', 'Top 25 — Graphethon (National Rank)', 'Secured a Top 25 position in Graphethon among participants across India and earned the Graphethon Certificate (Graphic Era Deemed to be University, 2025).'],
  ['2024', 'Smart India Hackathon & NASA Hackathon 2024', 'Participant in Smart India Hackathon (SIH) 2024, NASA Hackathon 2024, and other hackathons, delivering full-stack solutions under tight deadlines.'],
  ['Certifications', 'freeCodeCamp & Internship Certifications', 'Web Developer Internship Certificate (InternCareerPath, 6 Weeks), Back End Development and APIs (freeCodeCamp), JavaScript Algorithms and Data Structures (freeCodeCamp), and Graphethon Certificate (2025).'],
  ['2021 – 2023', 'St. Lawrence Sr. Sec. School, Haldwani', 'Senior Secondary (Class XII), CBSE — 86% (2023) | Secondary (Class X), CBSE — 88% (2021).']
];
