import { basePath } from "@/lib/basePath";

export const profile = {
  name: "Rohan Kavali",
  title: "Software Engineer — Mobile, Backend & AI",
  location: "Atlanta, Georgia",
  email: "rohankavali14@gmail.com",
  linkedin: "https://www.linkedin.com/in/rohan-kavali-013820236/",
  github: "https://github.com/Scoobydoo116",
  resumeUrl: `${basePath}/resume.pdf`,
  summary:
    "Computer Science student at Piedmont University (minor in Math and Accounting, expected May 2027) with hands-on experience building scalable Android applications, fault-tolerant backend APIs, and AI-powered systems using RAG pipelines and LLM integration. Passionate about cloud-native architecture, mobile development, and shipping reliable software end to end.",
};

export const highlights = [
  "Active GitHub contributor across Android, AI/ML, and full-stack projects",
  "Strong foundation in data structures, algorithms, and system design",
  "Agile collaborator experienced with GitHub, Jira, and code review",
  "Continuous learner focused on cloud, GenAI, and scalable systems",
];

export const skills = [
  {
    category: "Languages",
    items: ["Python", "Java", "Kotlin", "C++", "JavaScript", "TypeScript", "SQL"],
  },
  {
    category: "Mobile Development",
    items: [
      "Android Studio",
      "Jetpack Compose",
      "Android Jetpack (ViewModel, LiveData, Navigation)",
      "Material Design",
      "Coroutines",
      "Retrofit",
    ],
  },
  {
    category: "Cloud & DevOps",
    items: [
      "AWS (EC2, S3, RDS, VPC)",
      "Docker",
      "CI/CD (GitHub Actions)",
      "REST API Design",
      "Linux",
      "Infrastructure as Code basics",
    ],
  },
  {
    category: "Frameworks & Tools",
    items: ["React", "Node.js", "Angular", "Firebase", "Git/GitHub", "Postman"],
  },
  {
    category: "AI / ML",
    items: [
      "FAISS",
      "Vector Databases",
      "RAG Systems",
      "LLM API Integration (OpenAI)",
      "GenAI tooling",
    ],
  },
  {
    category: "Databases",
    items: ["SQL", "NoSQL (DynamoDB)", "Database Design", "Query Optimization"],
  },
];

export const experience = [
  {
    role: "Mobile App & Backend Development Intern",
    company: "Eazy Bytes Software Solutions",
    location: "Remote",
    dates: "May – July 2025",
    bullets: [
      "Developed scalable Android application modules using Kotlin and Jetpack Compose with MVVM architecture, enhancing maintainability and enabling seamless feature additions.",
      "Engineered fault-tolerant RESTful APIs with retry logic and circuit breaker patterns to handle network failures gracefully.",
      "Collaborated cross-functionally on Material Design layouts and UI/UX flows, incorporating user feedback into design reviews.",
      "Automated regression testing and build workflows with Python, reducing manual testing time by 60% and integrating checks into CI/CD.",
      "Conducted code reviews focused on clean architecture, performance, and maintainability, contributing to team best practices.",
    ],
  },
  {
    role: "Software Development Intern",
    company: "Spoors Pvt Ltd",
    location: "Remote",
    dates: "May – June 2024",
    bullets: [
      "Built features for cross-platform mobile apps using React Native with native Android components for a consistent iOS/Android experience.",
      "Optimized performance by modularizing UI components and improving state management, reducing screen load times by 35%.",
      "Integrated ML-driven features for intelligent form handling and mobile data processing, improving workflow efficiency and accuracy.",
      "Participated in the full SDLC — requirements, implementation, debugging, code review, and QA — in an agile environment.",
    ],
  },
];

export const projects = [
  {
    name: "Autonomous Drone Control System",
    subtitle: "Android Application",
    tech: ["Kotlin", "Jetpack Compose", "Python", "Distributed Systems", "Real-time Data"],
    bullets: [
      "Architected a real-time drone telemetry, live camera streaming, and flight control app with sub-200ms latency for critical commands.",
      "Designed a touch-based control interface replacing joystick controllers, improving accessibility and lowering the learning curve.",
      "Built a sensor data pipeline with OTA-style updates and Protocol Buffers for efficient device-to-app communication.",
      "Implemented resilient error handling to keep the system stable through network interruptions and hardware failures.",
      "Experimented with AR overlay integration for enhanced in-flight navigation.",
    ],
    link: "https://github.com/Scoobydoo116",
  },
  {
    name: "Intelligent Chatbot with RAG Pipeline",
    subtitle: "LLM Integration",
    tech: ["Python", "FAISS", "OpenAI API", "Vector Databases", "Cloud-Native"],
    bullets: [
      "Designed an end-to-end Retrieval-Augmented Generation system using FAISS vector search, achieving sub-100ms query response times at scale.",
      "Integrated multiple LLM APIs with intelligent fallback for 99.9% uptime and seamless model switching.",
      "Engineered a modular, extensible API architecture supporting pluggable data sources and model backends.",
      "Added monitoring and logging for production troubleshooting, following operational excellence practices.",
    ],
    link: "https://github.com/Scoobydoo116",
  },
  {
    name: "Full-Stack Application Development Portfolio",
    subtitle: "Web Platform",
    tech: ["React", "Node.js", "Python", "AWS", "REST APIs", "SQL/NoSQL"],
    bullets: [
      "Built responsive React applications with component-based architecture serving thousands of concurrent users.",
      "Developed secure backend services with JWT authentication and role-based access control.",
      "Designed scalable SQL and NoSQL schemas, optimizing queries and indexing for performance.",
      "Automated zero-downtime deployment pipelines with GitHub Actions and Docker.",
    ],
    link: "https://github.com/Scoobydoo116",
  },
  {
    name: "Pokédex Chatbot",
    subtitle: "Local RAG + Conversational AI",
    tech: ["Python", "FastAPI", "SQLite", "Ollama (Llama 3.1 8B)", "PokeAPI", "Vanilla JS"],
    bullets: [
      "Built a conversational Pokédex answering stat, type, ability, evolution, and weakness questions grounded in a local cache of all 1,351 Pokémon, running entirely free with a locally-hosted Llama 3.1 8B model (no API costs or rate limits).",
      "Implemented a RAG pipeline that parses each question, retrieves the exact matching Pokémon data, and feeds it to the LLM as grounding context instead of relying on the model's own recall.",
      "Built a nearest-neighbor similarity engine over normalized 6-dimensional base-stat vectors to surface genuinely similar Pokémon, plus a full 18-type damage chart computed programmatically for exact weakness/resistance answers.",
      "Added conversational memory so follow-up questions resolve to the last-discussed Pokémon, and a split-screen UI mimicking the physical Pokédex device with streaming chat responses.",
    ],
    link: "https://github.com/Scoobydoo116/pokedex-chatbot",
  },
];

export const education = {
  school: "Piedmont University",
  location: "Demorest, GA",
  degree: "Bachelor of Science in Computer Science",
  minor: "Minor in Math and Accounting",
  graduation: "Expected Graduation: May 2027",
  gpa: "GPA: 3.7",
  coursework: [
    "Data Structures",
    "Algorithms",
    "Web/Mobile Development",
    "Databases",
    "AI",
    "Machine Learning",
    "Embedded Systems",
  ],
};
