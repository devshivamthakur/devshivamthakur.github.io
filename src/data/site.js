// Central data for the SaaS-style portfolio
// Products = polished, business-facing apps (like a company site)
// Portfolio = personal projects & enterprise work (like a portfolio)

export const profile = {
  name: 'Shivam Kumar Thakur',
  shortName: 'SKT',
  brand: 'Shivam.dev',
  title: 'GenAI Engineer & Full Stack Developer',
  tagline: 'I build intelligent software — AI products, RAG pipelines & scalable apps.',
  location: 'Pune, MH, India',
  email: 'iamshivamthakur79@gmail.com',
  phone: '+91 7974909938',
  github: 'https://github.com/devshivamthakur',
  linkedin: 'https://www.linkedin.com/in/shivam-kumar-thakur-598150170/',
  medium: 'https://medium.com/@dev_shivam_thakur',
  instagram: 'https://www.instagram.com/dev_shivam_thakur/',
  resume:
    'https://drive.google.com/file/d/1gE5ZMCDHZiI4peRbWRPZSxXYxxsQrFwr/view?usp=sharing',
  stats: [
    { value: '5+', label: 'Years Experience' },
    { value: '20+', label: 'Projects Shipped' },
    { value: '10M+', label: 'Users Impacted' },
    { value: '10+', label: 'Medium Articles' }
  ]
};

export const useCases = [
  {
    id: 'ai-assistants',
    icon: '🤖',
    title: 'AI Assistants & Agents',
    desc: 'RAG chatbots, tool-calling agents, and document intelligence for enterprises and consumers.',
    example: 'CareerAI · DocGPT · Vi Assistant'
  },
  {
    id: 'productivity',
    icon: '⚡',
    title: 'Productivity Tools',
    desc: 'Task management, habit tracking, and workflow apps that make teams and individuals faster.',
    example: 'Daily Task Tracker · Health Habbit · Smart Attendance'
  },
  {
    id: 'finance',
    icon: '💰',
    title: 'FinTech & Personal Finance',
    desc: 'Money tracking, expense intelligence, and AI-powered financial assistants.',
    example: 'MyMoney Tracking · RAG Finance Assistant'
  },
  {
    id: 'content-media',
    icon: '📰',
    title: 'Content & Media Intelligence',
    desc: 'News aggregation, summarization, and content workflows powered by LLMs.',
    example: 'InsightStream · AI News Aggregator'
  },
  {
    id: 'dev-tools',
    icon: '🔗',
    title: 'Developer Tools',
    desc: 'Utilities and platforms for developers, including link management, APIs, and deployment-ready stacks.',
    example: 'URL Shortener · REST APIs'
  },
  {
    id: 'mobile',
    icon: '📱',
    title: 'Mobile Apps at Scale',
    desc: 'Cross-platform React Native apps serving millions of users in production.',
    example: 'Vi App · Deep Marine Mind'
  }
];

export const products = [
  {
    slug: 'insightstream',
    name: 'AI News Aggregator',
    tagline: 'InsightStream — AI news, summarized and delivered',
    category: 'content-media',
    categoryLabel: 'Content & Media Intelligence',
    badge: 'FLAGSHIP',
    useCase:
      'Never miss AI industry news — automatic aggregation, LLM summaries and personalized email digests.',
    description:
      'Automated news intelligence platform that fetches AI news from RSS feeds and YouTube, summarizes and categorizes items with an LLM, and sends personalized email digests based on user interests.',
    longDescription:
      'InsightStream is a production-grade FastAPI service. It ingests from RSS feeds and YouTube channels (sources stored in PostgreSQL, synced via a one-shot default sync), analyzes every article with OpenAI-powered titles, summaries and categories, and emails personalized digests on a daily schedule via APScheduler. Users register and sign in with JWT; a React companion web app manages profiles and subscriptions. Deployable with Docker and pre-configured for Render.',
    icon: '📰',
    gradient: 'linear-gradient(135deg, #059669, #0ea5e9)',
    links: {
      live: 'https://ai-news-insightstream.vercel.app/',
      github: 'https://github.com/devshivamthakur/ai-news-aggregater'
    },
    features: [
      'Multi-source ingestion: RSS feeds + YouTube channels',
      'OpenAI-powered titles, summaries & categorization',
      'Personalized SMTP email digests (Jinja2 templates)',
      'JWT authentication & digest subscription management',
      'APScheduler daily aggregation in your timezone',
      'Docker Compose + Render-ready deployment'
    ],
    stack: ['FastAPI', 'Python', 'PostgreSQL', 'OpenAI', 'JWT', 'APScheduler', 'Docker', 'React'],
    status: 'Live',
    year: '2026'
  },
  {
    slug: 'careerai',
    name: 'CareerAI',
    tagline: 'AI-Powered Job Application Assistant',
    category: 'ai-assistants',
    categoryLabel: 'AI Assistants & Agents',
    badge: 'LIVE',
    useCase:
      'Help candidates land jobs 3x faster with ATS-optimized resumes, cover letters and interview prep.',
    description:
      'An intelligent job application suite that tailors résumés, generates cover letters, prepares candidates for interviews, and answers career questions through a conversational AI chat agent with real-time streaming.',
    longDescription:
      'CareerAI is a full-stack AI agent platform built for the job-hunting workflow. Candidates upload a PDF resume and paste a job description to get an ATS-optimized, tailored resume with a matched/missing skills breakdown — all generated by a 4-node LangGraph state machine. The conversational chat agent uses tool-calling, session memory and SSE streaming for a real-time experience. Production infrastructure includes semantic caching with Redis + HuggingFace embeddings, rate limiting, a circuit breaker and security headers.',
    icon: '🧠',
    gradient: 'linear-gradient(135deg, #10b981, #0ea5e9)',
    links: {
      live: 'https://career-ai-tan.vercel.app/chat',
      github: 'https://github.com/devshivamthakur/career-ai'
    },
    features: [
      'AI chat agent with tool-calling, session memory & SSE streaming',
      'Resume tailoring — ATS-optimized rewrites via 4-node LangGraph workflow',
      'Cover letter generation & interview prep with STAR-format answers',
      'Real-time ATS score (0–100) with matched/missing skills breakdown',
      'PDF export of the tailored resume',
      'Semantic caching, rate limiting & circuit breaker in production'
    ],
    stack: [
      'FastAPI',
      'LangChain',
      'LangGraph',
      'React 19',
      'TypeScript',
      'PostgreSQL',
      'Redis',
      'SSE',
      'LangFuse',
      'Tailwind'
    ],
    status: 'Live',
    year: '2026'
  },
  {
    slug: 'docgpt',
    name: 'DocGPT',
    tagline: 'Chat With Your Documents',
    category: 'ai-assistants',
    categoryLabel: 'AI Assistants & Agents',
    badge: 'NEW',
    useCase:
      'Turn PDFs, notes and knowledge bases into grounded answers — ask anything about your documents.',
    description:
      'A RAG-powered document chat application. Upload your documents, ask natural language questions, and get grounded answers with citations — including rendered math via KaTeX.',
    longDescription:
      'DocGPT is a document intelligence product built on a FastAPI + Python backend with a React + TypeScript frontend. It chunks and embeds uploaded documents, retrieves the most relevant context, and streams grounded answers from an LLM. Recent work integrated KaTeX so mathematical content renders beautifully inside chat messages — making it ideal for research papers, textbooks and technical documentation.',
    icon: '📄',
    gradient: 'linear-gradient(135deg, #10b981, #059669)',
    links: {
      live: null,
      github: 'https://github.com/devshivamthakur/docgpt'
    },
    features: [
      'Upload & chat with your documents (RAG pipeline)',
      'Grounded, citation-aware answers',
      'KaTeX math rendering in chat messages',
      'Streaming responses with low latency',
      'Modular FastAPI backend, React frontend'
    ],
    stack: ['Python', 'FastAPI', 'TypeScript', 'React', 'RAG', 'KaTeX'],
    status: 'In Development',
    year: '2026'
  },
  {
    slug: 'daily-task-tracker',
    name: 'Daily Task Tracker',
    tagline: 'Premium Productivity Suite',
    category: 'productivity',
    categoryLabel: 'Productivity Tools',
    badge: 'LIVE',
    useCase:
      'Build habits, track streaks and manage daily work — a beautiful productivity app for individuals and teams.',
    description:
      'A premium productivity web app for managing daily tasks with streaks, categories, a calendar view and progress analytics.',
    longDescription:
      'Daily Task Tracker is a polished productivity SaaS built with React 19 and TanStack Start. It supports full task CRUD with priority, due dates and category tags; streak tracking (day streak, longest streak, daily progress); rich filtering (All, Pending, Completed, Overdue, High Priority, Today, This Week); a calendar view with monthly navigation; and an interactive statistics dashboard. It ships with keyboard shortcuts, theme toggling, Framer Motion animations and Radix UI components.',
    icon: '✅',
    gradient: 'linear-gradient(135deg, #0ea5e9, #059669)',
    links: {
      live: 'https://dailytasktracker-beige.vercel.app/',
      github: 'https://github.com/devshivamthakur/daily-task-tracker'
    },
    features: [
      'Task CRUD with priority, due dates & category tags',
      'Streak tracking — day streak, longest streak, daily progress',
      'Smart filters: All, Pending, Completed, Overdue, High Priority, Today, This Week',
      'Calendar view with monthly navigation & task preview',
      'Interactive statistics dashboard',
      'Keyboard shortcuts, themes & smooth animations'
    ],
    stack: ['React 19', 'TanStack Start', 'TypeScript', 'Tailwind CSS', 'Radix UI', 'Framer Motion', 'Zod'],
    status: 'Live',
    year: '2026'
  },
  {
    slug: 'health-habbit',
    name: 'Health Habbit',
    tagline: 'Calorie, Protein & Workout Tracker',
    category: 'productivity',
    categoryLabel: 'Productivity Tools',
    badge: 'LIVE',
    useCase:
      'Track daily calories, protein, water and workouts in one fast, private app — no account, no backend.',
    description:
      'A privacy-first health tracking web app for logging daily calories and protein, planning workouts, and reviewing progress with streaks, charts and a body-weight trend — all stored locally in the browser.',
    longDescription:
      'Health Habbit is a React + Vite progressive web app for everyday nutrition and training. It lets you set daily calorie and protein targets, log food by meal, track water, and follow a weekly workout plan with per-set weight × reps logging, a rest timer, PR badges and custom exercises. History brings it together with adherence heatmaps, streaks, a body-weight trend line and CSV export. Everything lives in localStorage with no backend or account, with route-level code splitting, a service worker for offline use, and a light/dark theme.',
    icon: '🥗',
    gradient: 'linear-gradient(135deg, #22c55e, #0ea5e9)',
    links: {
      live: 'https://health-habbit.vercel.app/',
      github: 'https://github.com/devshivamthakur/health-habbit'
    },
    features: [
      'Daily calorie & protein targets with per-meal logging and water tracking',
      'Weekly workout plans with set logging, rest timer, PR badges & custom exercises',
      'History reports: adherence heatmap, streaks, body-weight trend & CSV export',
      'Saved “My foods”, repeat-from-day, and undo for quick logging',
      'Offline-ready PWA with service worker and route-level code splitting',
      'Private by design — no account, all data stays in localStorage'
    ],
    stack: ['React 19', 'Vite', 'React Router', 'PWA', 'Service Worker', 'localStorage'],
    status: 'Live',
    year: '2026'
  },
  {
    slug: 'mymoney-tracking',
    name: 'MyMoney Tracking',
    tagline: 'Personal Finance + GenAI Assistant',
    category: 'finance',
    categoryLabel: 'FinTech & Personal Finance',
    badge: 'PUBLISHED',
    useCase:
      'Help users understand their spending with an AI assistant that answers natural-language money questions.',
    description:
      'A personal finance mobile app with offline-first architecture, real-time cloud sync, budgeting tools and a built-in GenAI conversational assistant for expense queries.',
    longDescription:
      'MyMoney Tracking is a published personal finance app (Indus App Store) with an offline-first architecture and real-time Firebase sync. It pairs intuitive budgeting and analytics with a GenAI assistant backed by a RAG pipeline that retrieves real Firestore transaction data to answer natural language questions with grounded, streaming responses. The RAG backend is a modular FastAPI + LangChain service with JWT auth and SSE streaming — also open-sourced separately.',
    icon: '💰',
    gradient: 'linear-gradient(135deg, #10b981, #0284c7)',
    links: {
      appStore: 'https://www.indusappstore.com/apps/communication/mmt/com.codecraftedmmt/?page=details&id=com.codecraftedmmt',
      github: 'https://github.com/devshivamthakur/mymoneyTracking-Rag',
      images: ['images/mymoneytracking/1.jpeg', 'images/mymoneytracking/2.jpeg', 'images/mymoneytracking/3.jpeg']
    },
    features: [
      'Offline-first architecture with real-time cloud sync',
      'GenAI assistant for natural-language expense queries',
      'Budgeting tools, analytics charts & transaction history',
      'RAG pipeline over real Firestore transaction data',
      'JWT authentication + Firebase auth',
      'Streaming responses via Server-Sent Events'
    ],
    stack: ['React Native', 'Firebase', 'FastAPI', 'LangChain', 'RAG', 'TypeScript', 'SSE', 'JWT'],
    status: 'Published',
    year: '2025'
  },
  {
    slug: 'url-shortener',
    name: 'URL Shortener',
    tagline: 'Link Management & Analytics',
    category: 'dev-tools',
    categoryLabel: 'Developer Tools',
    badge: 'LIVE',
    useCase:
      'Shorten, track and share links with QR codes — a lightweight link-management platform.',
    description:
      'A full-stack URL shortener with link analytics, QR code generation and one-click copy. Secure FastAPI backend with MongoDB storage and validated input.',
    longDescription:
      'A complete link-management platform: shorten long URLs, generate and download QR codes instantly, and track click-through analytics. The React frontend pairs with a FastAPI backend backed by MongoDB, with full input validation and performance-optimized routing.',
    icon: '🔗',
    gradient: 'linear-gradient(135deg, #0284c7, #10b981)',
    links: {
      live: 'https://shortnerurl.github.io',
      github: 'https://github.com/devshivamthakur/url-shortnerbackend',
      images: ['images/urlshortner/url-shortner1.png', 'images/urlshortner/url-shortner2.png']
    },
    features: [
      'QR code generation & instant download',
      'Link analytics & click-through tracking',
      'One-click copy & share',
      'FastAPI backend with full input validation',
      'MongoDB storage'
    ],
    stack: ['React', 'FastAPI', 'MongoDB', 'Python', 'JavaScript'],
    status: 'Live',
    year: '2025'
  },
  {
    slug: 'youtube-rag-chat-bot',
    name: 'YouTube RAG Chat Bot',
    tagline: 'Ask Questions About Any Video',
    category: 'ai-assistants',
    categoryLabel: 'AI Assistants & Agents',
    badge: 'LIVE',
    useCase:
      'Turn long YouTube videos into Q&A knowledge bases — ask anything and get precise answers with references.',
    description:
      'Conversational AI that lets you ask natural language questions about any YouTube video — auto-fetches transcripts, generates embeddings and uses hybrid retrieval (Vector + BM25) for precise answers.',
    longDescription:
      'YouTube RAG Chat Bot is an intelligent conversational platform built with Streamlit and LangChain. It accepts any YouTube video URL, automatically retrieves the transcript with support for multiple languages, and processes the text into chunks. Using a hybrid retrieval strategy that combines dense vector embeddings (FAISS) with sparse lexical search (BM25), it provides highly accurate and grounded answers. Users can play specific segments of the video directly matching the source citations.',
    icon: '🎬',
    gradient: 'linear-gradient(135deg, #059669, #0ea5e9)',
    links: {
      live: 'https://youtube-rag-chat-bot.streamlit.app/',
      github: 'https://github.com/devshivamthakur/youtube_rag_chat_bot',
      demo: 'https://youtu.be/vzXoYPCco7Q'
    },
    features: [
      'Hybrid search: vector embeddings + BM25 for maximum precision',
      'Automatic transcript retrieval with multi-language and auto-generated subtitle support',
      'Embedded video player with timestamped source citations',
      'Caching of embeddings to speed up repeat queries',
      'Sleek, responsive Streamlit interface with chat history'
    ],
    stack: ['LangChain', 'FAISS', 'BM25', 'Streamlit', 'Python', 'RAG'],
    status: 'Live',
    year: '2025'
  },

];

export const portfolioProjects = [
  {
    slug: 'vi-app',
    name: 'Vodafone Idea (Vi) App',
    tagline: 'Enterprise Telecom Super-App',
    type: 'Enterprise',
    useCase: 'GenAI customer support at 10M+ user scale',
    description:
      'Core contributor on the Vi telecom super-app, India’s leading telecom platform. Built the RAG-based chatbot backend for real-time customer support and integrated a GenAI conversational assistant.',
    icon: '📱',
    gradient: 'linear-gradient(135deg, #10b981, #059669)',
    links: {
      playStore: 'https://play.google.com/store/apps/details?id=com.mventus.selfcare.activity&hl=en_IN'
    },
    features: [
      'RAG-based chatbot using Azure AI Search + LLM APIs',
      'SSE streaming for low-latency in-app AI responses',
      'Scalable FastAPI backend with prompt orchestration',
      'LangSmith tracing & evaluation for production AI'
    ],
    stack: ['FastAPI', 'RAG', 'Azure AI Search', 'LangChain', 'LangSmith', 'SSE', 'React Native'],
    status: 'In Production',
    year: '2024'
  },
  {
    slug: 'deep-marine-mind',
    name: 'Deep Marine Mind',
    tagline: 'AI Maritime Recruitment Platform',
    type: 'Enterprise',
    useCase: 'AI matching for 1M+ seafarers',
    description:
      'AI-powered maritime recruitment platform connecting 1M+ seafarers to jobs. It features Sea Buddy, a 24/7 AI maritime assistant covering cargo handling, navigation, SOLAS/MARPOL compliance and career mentorship.',
    icon: '⚓',
    gradient: 'linear-gradient(135deg, #0ea5e9, #10b981)',
    links: {},
    features: [
      'AI matching engine — certs, history & vessel preferences',
      'Sea Buddy AI assistant: navigation, safety, STCW/MARPOL/SOLAS',
      'Smart job search by vessel type, rank, salary, location',
      'Oral exam prep, study guides & maritime mentorship',
      'Freemium model: Free / Plus / Pro'
    ],
    stack: ['FastAPI', 'LLMs', 'RAG', 'React Native', 'Firebase'],
    status: 'AI Platform',
    year: '2025'
  },
  {
    slug: 'mymoney-rag',
    name: 'MyMoney Tracking RAG',
    tagline: 'AI Finance Assistant (RAG)',
    type: 'Open Source',
    useCase: 'Natural-language insights over your real transactions',
    description:
      'AI-powered personal finance assistant that retrieves and analyzes real Firestore transaction data using RAG to answer natural language money queries with grounded, streaming responses.',
    icon: '🪙',
    gradient: 'linear-gradient(135deg, #10b981, #0284c7)',
    links: {
      demo: 'https://www.youtube.com/shorts/nOOtQEi9duQ',
      github: 'https://github.com/devshivamthakur/mymoneyTracking-Rag'
    },
    features: [
      'JWT auth with refresh tokens + Firebase auth',
      'Real-time streaming via Server-Sent Events',
      'Session-based chat history in JSONL',
      'Modular RAG — LangChain + LangGraph + OpenRouter',
      'Pydantic validation throughout'
    ],
    stack: ['FastAPI', 'LangChain', 'LangGraph', 'RAG', 'Firebase', 'SSE', 'JWT'],
    status: 'Open Source',
    year: '2025'
  },
  {
    slug: 'youtube-rag-chat-bot',
    name: 'YouTube RAG Chat Bot',
    tagline: 'Ask Questions About Any Video',
    type: 'Open Source',
    useCase: 'Turn long videos into Q&A knowledge',
    description:
      'Conversational AI that lets you ask natural language questions about any YouTube video — auto-fetches transcripts, generates embeddings and uses hybrid retrieval (Vector + BM25) for precise answers.',
    icon: '🎬',
    gradient: 'linear-gradient(135deg, #059669, #0ea5e9)',
    links: {
      live: 'https://youtube-rag-chat-bot.streamlit.app/',
      github: 'https://github.com/devshivamthakur/youtube_rag_chat_bot',
      demo: 'https://youtu.be/vzXoYPCco7Q'
    },
    features: [
      'Hybrid search: vector embeddings + BM25',
      'Auto transcript fetch with multi-language support',
      'Cached embeddings for fast repeated queries',
      'FAISS vector store orchestrated by LangChain'
    ],
    stack: ['LangChain', 'FAISS', 'BM25', 'Streamlit', 'Python', 'RAG'],
    status: 'Live',
    year: '2025'
  },
  {
    slug: 'ai-resume-ats-optimizer',
    name: 'AI Resume ATS Optimizer',
    tagline: 'Truthful, ATS-Aware Resume Rewriting',
    type: 'Open Source',
    useCase: 'Optimize resumes without hallucinated skills',
    description:
      'LLM-powered resume optimization platform that tailors resumes to job descriptions while preventing hallucinated skills. Combines LangChain workflows, Hugging Face NLP and LaTeX rendering.',
    icon: '📄',
    gradient: 'linear-gradient(135deg, #10b981, #059669)',
    links: {
      live: 'https://ai-resume-ats-optimizer.streamlit.app/',
      github: 'https://github.com/devshivamthakur/ai-resume-ats-optimizer'
    },
    features: [
      'LLM-based keyword extraction — no static lists',
      'ATS-aware rewriting with LaTeX rendering',
      'Job description validation before optimization',
      'ATS keyword match score with missing-keyword detection',
      'Structured LangChain prompt chaining'
    ],
    stack: ['LangChain', 'Hugging Face', 'Streamlit', 'Python', 'LaTeX', 'Pydantic'],
    status: 'Live',
    year: '2025'
  },
  {
    slug: 'mymoney-app',
    name: 'My Money Tracking App',
    tagline: 'Published Finance App',
    type: 'Mobile App',
    useCase: 'Offline-first personal finance on mobile',
    description:
      'The consumer mobile app behind MyMoney — offline-first architecture, real-time Firebase sync, budgeting and a GenAI expense assistant. Published on the Indus App Store.',
    icon: '💳',
    gradient: 'linear-gradient(135deg, #10b981, #0ea5e9)',
    links: {
      appStore: 'https://www.indusappstore.com/apps/communication/mmt/com.codecraftedmmt/?page=details&id=com.codecraftedmmt'
    },
    features: [
      'Offline-first with real-time cloud sync',
      'GenAI assistant for expense queries',
      'Analytics charts & transaction history'
    ],
    stack: ['React Native', 'Firebase', 'TypeScript', 'LangChain'],
    status: 'Published',
    year: '2025'
  },
  {
    slug: 'smart-attendance',
    name: 'Smart Attendance',
    tagline: 'Attendance Automation Platform',
    type: 'Full Stack',
    useCase: 'Digitize & automate attendance workflows',
    description:
      'A full-stack attendance automation solution replacing manual registers with smart, trackable digital attendance.',
    icon: '🗓️',
    gradient: 'linear-gradient(135deg, #0284c7, #10b981)',
    links: {
      github: 'https://github.com/devshivamthakur/smart_attendance'
    },
    features: ['Digital attendance records', 'Automated workflows', 'Full-stack JavaScript implementation'],
    stack: ['JavaScript', 'Node.js', 'MongoDB', 'REST APIs'],
    status: 'Open Source',
    year: '2024'
  },
  {
    slug: 'movie-list-webapp',
    name: 'Movie List Webapp',
    tagline: 'Browse & Discover Movies',
    type: 'Web App',
    useCase: 'A clean movie discovery experience',
    description: 'A movie listing and discovery web application with search and detail views.',
    icon: '🎞️',
    gradient: 'linear-gradient(135deg, #0ea5e9, #059669)',
    links: {
      github: 'https://github.com/devshivamthakur/movie-list-webapp'
    },
    features: ['Movie search & listing', 'Responsive UI', 'JavaScript frontend'],
    stack: ['JavaScript', 'HTML', 'CSS', 'REST APIs'],
    status: 'Open Source',
    year: '2024'
  },
  {
    slug: 'local-traveler',
    name: 'Local Traveler',
    tagline: 'Travel Discovery Platform',
    type: 'Full Stack',
    useCase: 'Discover local experiences & trips',
    description:
      'A travel discovery platform backend serving local experiences, itineraries and travel content.',
    icon: '🧭',
    gradient: 'linear-gradient(135deg, #10b981, #0284c7)',
    links: {
      github: 'https://github.com/devshivamthakur/local-travaler-backend'
    },
    features: ['Travel content APIs', 'Node.js + MongoDB backend', 'RESTful architecture'],
    stack: ['Node.js', 'Express', 'MongoDB', 'JavaScript'],
    status: 'Open Source',
    year: '2024'
  },
  {
    slug: 'reddit-clone',
    name: 'Reddit Clone',
    tagline: 'Community Forum Platform',
    type: 'Web App',
    useCase: 'Community discussion boards',
    description: 'A Reddit-style community forum with posts, comments and community features.',
    icon: '💬',
    gradient: 'linear-gradient(135deg, #059669, #0ea5e9)',
    links: {
      github: 'https://github.com/devshivamthakur/reddit_clone'
    },
    features: ['Community posts & comments', 'JavaScript full-stack', 'REST API design'],
    stack: ['JavaScript', 'Node.js', 'Express', 'MongoDB'],
    status: 'Open Source',
    year: '2024'
  }
];

export const experience = [
  {
    company: 'Rolling Arrays',
    role: 'Software Engineer — Python, FastAPI, LangGraph & Generative AI',
    period: 'Jun 2026 — Present',
    location: 'Pune, India',
    bullets: [
      'Integrated Vision LLMs for intelligent document understanding, enabling extraction and validation of information from onboarding documents, images, and scanned files.',
      'Designed a LangGraph-based agent workflow with multiple processing nodes for document ingestion, information extraction, validation, and onboarding checklist verification.',
      'Built backend APIs using Python and FastAPI to integrate AI agents, document-processing services, and frontend applications.',
    ],
  },
  {
    company: 'IProgrammer',
    role: 'Software Engineer — Python, FastAPI, LangGraph & Generative AI',
    period: 'Jun 2023 — May 2026',
    location: 'Pune, India',
    bullets: [
      'Developed scalable RESTful APIs using FastAPI (Python) with asynchronous architecture, validation, authentication, and production-grade error handling.',
      'Built a RAG-based Agent/Chatbot for Vodafone Idea (Vi) app using Azure AI Search, vector embeddings, LangGraph, LangChain and LLM APIs to enable grounded, enterprise-grade semantic search and intelligent responses.',
      'Engineered GenAI backend systems with prompt orchestration, LangSmith tracing, and optimized retrieval pipelines to reduce hallucinations and improve response performance.',
    ],
  },
  {
    company: 'Mobiloitte Technology',
    role: 'Software Engineer — React Native & Python - FastAPI',
    period: 'Jun 2022 — Jun 2023',
    location: 'Pune, India',
    bullets: [
      'Led a team of 15+ developers and delivered 4+ production applications.',
      'Developed high-performance backend services using Python (FastAPI) with asynchronous support and clean architecture.',
      'Designed and integrated scalable REST APIs ensuring low latency and high reliability.',
      'Improved application performance, reduced API response time, and enhanced overall user experience.',
    ],
  },
  {
    company: 'Wyreflow Technologies (Paid Internship)',
    role: 'React Native & Python developer',
    period: 'Jan 2021 — May 2022',
    location: 'Bhopal, India',
    bullets: [
      'Built end-to-end mobile and backend solutions using React Native and FastAPI.',
      'Developed scalable REST APIs with asynchronous IO and clean architecture principles.',
      'Designed and optimized SQL-based relational databases.',
    ],
  },
];

export const skills = {
  'GenAI & ML': ['GPT-4o', 'LangChain', 'LangGraph', 'RAG', 'LangSmith', 'FAISS', 'Pinecone', 'Hugging Face'],
  'Backend & APIs': ['FastAPI', 'Python', 'REST APIs', 'SSE', 'WebSockets', 'Pydantic'],
  'Frontend & Mobile': ['React Native', 'React', 'TypeScript', 'Redux Toolkit', 'Tailwind CSS'],
  'Cloud & Data': ['Azure AI Foundry', 'Azure AI Search', 'AWS', 'Firebase', 'PostgreSQL', 'MySQL', 'MongoDB', 'Redis', 'Docker']
};
