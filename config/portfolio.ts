export const portfolioConfig = {
  personal: {
    name: "Aditya Rana",
    title: "Software Engineer and Competitive Programmer",
    tagline: "Software engineer and competitive programmer in Pune.",
    bio: "Computer engineering student at Army Institute of Technology, Pune. I build distributed systems and backend services in Go, full-stack developer tools, and AI pipelines with RAG, LangChain, and LangGraph. Google Summer of Code 2026 contributor with OneBusAway.",
    email: "adityaranawork111@gmail.com",
    phone: "",
    location: "Pune, Maharashtra, India",
    avatar: "me.webp",
    resume:
      "https://drive.google.com/file/d/1NTNMtbqeY7KUxHIs6wPBgSJgnEPd7j2v/view?usp=sharing",
  },

  social: {
    github: "https://github.com/ARCoder181105",
    linkedin: "https://linkedin.com/in/adityaranait",
    twitter: "https://x.com/rana61618",
    // website: "https://yourwebsite.com",
  },

  about: {
    introduction:
      "I'm a computer engineering student at Army Institute of Technology, Pune, and a Google Summer of Code 2026 contributor with OneBusAway. I build distributed systems and backend services in Go, full-stack tools that make large codebases legible, and AI pipelines with RAG, LangChain, and LangGraph. I like work that is measured: throughput, p95 latency, failover time.",
    highlights: [
      "Google Summer of Code 2026 contributor with OneBusAway, 126 merged PRs",
      "Finalist at Adobe India Hackathon 2025, top 1% among 1,000+ teams",
      "800+ problems solved across Codeforces, LeetCode, and CodeChef",
      "Reliance Foundation Scholar",
      "Distributed systems and backend engineering in Go",
      "AI pipelines with RAG, LangChain, and LangGraph",
    ],
  },

  skills: [
    {
      category: "Programming Languages",
      items: [
        { name: "Go" },
        { name: "C++" },
        { name: "Python" },
        { name: "Java" },
        { name: "JavaScript" },
        { name: "TypeScript" },
        { name: "SQL" },
      ],
    },
    {
      category: "Backend and Data",
      items: [
        { name: "REST APIs" },
        { name: "Node.js" },
        { name: "Fastify" },
        { name: "FastAPI" },
        { name: "PostgreSQL" },
        { name: "SQLite" },
      ],
    },
    {
      category: "AI and ML",
      items: [
        { name: "LangChain" },
        { name: "LangGraph" },
        { name: "RAG pipelines" },
        { name: "ChromaDB" },
        { name: "TensorFlow" },
        { name: "SHAP" },
      ],
    },
    {
      category: "Frontend",
      items: [{ name: "React" }, { name: "Next.js" }, { name: "Tailwind" }],
    },
    {
      category: "Cloud and Tools",
      items: [
        { name: "AWS" },
        { name: "Docker" },
        { name: "Linux" },
        { name: "Git" },
        { name: "GitHub Actions" },
        { name: "Prometheus" },
        { name: "k6" },
      ],
    },
    {
      category: "Concepts",
      items: [
        { name: "Distributed Systems" },
        { name: "Object-Oriented Design" },
        { name: "Concurrency" },
        { name: "Fault Tolerance" },
      ],
    },
  ],

  projects: [
    {
      id: 1,
      title: "KVStore",
      description:
        "A distributed key-value store built from scratch in Go, with a 16-way sharded engine that reaches 53M in-process reads per second, append-only file persistence with atomic snapshots, and Raft consensus implemented from scratch, recovering from leader failure in 204 to 334 ms.",
      image: "",
      tags: ["Go", "Raft", "TCP", "AOF", "Prometheus", "Grafana"],
      demoUrl: "",
      githubUrl: "https://github.com/ARCoder181105/kvstore",
      featured: true,
    },
    {
      id: 2,
      title: "FuncAtlas",
      description:
        "A full-stack static analysis tool that turns GitHub repositories into an interactive call graph. Tree-sitter extracts functions across languages, a deterministic resolver tags every edge as exact, name match, or unresolved instead of guessing, and a 358-file repository maps end to end in under 4 seconds.",
      image: "funcatlas.webp",
      tags: [
        "Go",
        "TypeScript",
        "tree-sitter",
        "PostgreSQL",
        "Fastify",
        "AWS",
        "Docker",
      ],
      demoUrl: "https://funcatlas.vercel.app",
      githubUrl: "https://github.com/ARCoder181105/funcatlas",
      featured: true,
    },
    {
      id: 9,
      title: "PRISM",
      description:
        "An AI-driven manufacturing intelligence system for pharmaceutical tablet production, built for the National AI/ML Hackathon by AVEVA. A stacking ensemble predicts seven quality and energy targets before a batch completes at 0.95 R-squared, LSTM and Isolation Forest models flag energy anomalies mid-batch, and SHAP values explain every prediction in a six-tab dashboard.",
      image: "",
      tags: ["Python", "XGBoost", "TensorFlow", "SHAP", "FastAPI", "Next.js"],
      demoUrl: "",
      githubUrl: "https://github.com/ARCoder181105/prism",
      featured: true,
    },
    {
      id: 3,
      title: "Document Insight System",
      description:
        "An AI platform that turns unstructured PDF libraries into searchable knowledge bases, with heading-anchored chunking, Gemini embeddings, ChromaDB vector indexing, and cross-encoder reranking. A LightGBM classifier detects document structure from 150K+ labeled lines. Selected as a finalist at Adobe India Hackathon 2025.",
      image: "pdf-rag.webp",
      tags: ["Python", "Gemini", "ChromaDB", "LightGBM", "RAG"],
      demoUrl: "https://github.com/ARCoder181105/RAG-Powered-Doc-Explorer",
      githubUrl: "https://github.com/ARCoder181105/RAG-Powered-Doc-Explorer",
      featured: true,
    },
    {
      id: 4,
      title: "AI-Powered Ticket Management System",
      description:
        "A ticketing system that uses Gemini AI to extract issues, assign categories, and speed up triage. Includes background jobs, email workflows, and real-time dashboards.",
      image: "ai-agent.png",
      tags: ["MERN", "Gemini AI", "Inngest", "Tailwind", "WebSockets"],
      demoUrl: "https://full-stack-ai-agent-frontend.onrender.com/",
      githubUrl: "https://github.com/ARCoder181105/Full-Stack-AI-Agent",
      featured: false,
    },
    {
      id: 5,
      title: "VolunFlow: Volunteer and NGO Platform",
      description:
        "A full-stack platform connecting volunteers and NGOs, with real-time event discovery, a GraphQL API, automated n8n workflows, Cloudinary media support, and a containerized backend.",
      image: "volunflow.png",
      tags: [
        "React",
        "Node.js",
        "GraphQL",
        "Prisma",
        "MongoDB",
        "Docker",
        "Cloudinary",
      ],
      demoUrl: "https://volunflow.onrender.com/",
      githubUrl: "https://github.com/ARCoder181105/VolunFlow",
      featured: false,
    },
    {
      id: 6,
      title: "SubTracker: Smart Subscription Manager",
      description:
        "A subscription tracker with automated email reminders, multi-currency support, and expense analytics. Built with React 19, Node.js, and OAuth authentication.",
      image: "subTracker.png",
      tags: [
        "React 19",
        "Node.js",
        "MongoDB",
        "Tailwind",
        "Passport.js",
        "NodeMailer",
      ],
      demoUrl: "https://subscription-tracker-frontend-1.onrender.com/",
      githubUrl:
        "https://github.com/ARCoder181105/Subscription-tracker-frontend",
      featured: false,
    },
    {
      id: 7,
      title: "LinkLy: URL Shortener",
      description:
        "A URL shortener with admin authentication, click analytics, visitor tracking, and a dashboard for managing links and traffic.",
      image: "image.png",
      tags: ["React", "Node.js", "MongoDB", "Express.js", "Tailwind CSS"],
      demoUrl: "https://url-shortner-react.onrender.com/",
      githubUrl: "https://github.com/ARCoder181105/url_shortner_react",
      featured: false,
    },
    {
      id: 8,
      title: "Tourist Safety Platform: Web3 Ecosystem",
      description:
        "A tourist safety app with real-time location tracking, emergency alerts, and incident reports stored on the Avalanche blockchain. Includes a separate portal for authorities.",
      image: "tourist.png",
      tags: [
        "React",
        "Node.js",
        "Solidity",
        "Avalanche",
        "Socket.io",
        "MongoDB",
      ],
      demoUrl:
        "https://drive.google.com/file/d/1A71RU26qBpq1LqmqxfbW2v8UaIvZGQGZ/view?usp=sharing",
      githubUrl: "https://github.com/ARCoder181105/tourist-safety-project",
      featured: false,
    },
    {
      id: 10,
      title: "netdiag",
      description:
        "One Go CLI for network diagnostics instead of eight separate tools: ping, traceroute, half-open SYN port scanning, DNS, HTTP and TLS checks, WHOIS, speed test, and LAN discovery, with consistent JSON output and exit codes across every command.",
      image: "",
      tags: ["Go", "Cobra", "TCP", "DNS", "TLS"],
      demoUrl: "",
      githubUrl: "https://github.com/ARCoder181105/netdiag",
      featured: false,
    },
  ],

  experience: [
    {
      id: 1,
      company: "Google Summer of Code 2026, OneBusAway (Maglev)",
      position: "Open Source Contributor",
      location: "Remote",
      startDate: "May 2026",
      endDate: "Aug 2026",
      logo: "gsoc-logo.svg",
      url: "https://github.com/ARCoder181105/gsoc-2026-onebusaway-maglev",
      description:
        "Shipped production Go code to Maglev, the REST API server behind OneBusAway transit deployments, through a full summer of upstream review.",
      achievements: [
        "Shipped 126 merged PRs, iterating through 100 change-request reviews with upstream maintainers",
        "Fixed a service-date resolution bug that made past-midnight GTFS trips report timestamps 24 hours off, corrupting client-side arrival predictions",
        "Built SQLite FTS5 stop-search indexing and reworked query tokenization to support non-adjacent multi-word searches",
        "Automated a two-tier k6 load-testing CI gate, PR smoke checks at p95 under 300 ms and nightly stress suites with pprof",
      ],
    },
    {
      id: 2,
      company: "Adobe India Hackathon 2025",
      position: "Hackathon Finalist",
      location: "India",
      startDate: "2025",
      endDate: "2025",
      logo: "",
      url: "",
      description:
        "Selected as a national finalist for an AI document insight system, finishing in the top 1% among 1,000+ teams.",
      achievements: [
        "Trained a LightGBM classifier on 150K+ labeled PDF text lines with 24 layout features to auto-detect document structure",
        "Built the retrieval pipeline with heading-anchored chunking, Gemini embeddings, and ChromaDB vector indexing",
      ],
    },
  ],

  education: [
    {
      id: 1,
      degree: "B.E. in Computer Engineering",
      institution: "Army Institute of Technology, Pune",
      location: "Pune, Maharashtra",
      year: "2024 to 2028",
      description: "CGPA: 9.22 / 10.0",
    },
    {
      id: 2,
      degree: "XII (CBSE)",
      institution: "Army Public School, Bangalore",
      location: "Karnataka",
      year: "2023",
      description: "Percentage: 93.2%",
    },
  ],

  certifications: [
    "Reliance Foundation Scholar, merit scholarship for academic excellence and leadership potential",
    "Adobe India Hackathon 2025 finalist, top 1% among 1,000+ teams",
    "Relevant coursework: Data Structures and Algorithms, OOP, DBMS, Computer Networks, Operating Systems",
  ],
};

export type PortfolioConfig = typeof portfolioConfig;
