import brainsprout from '../assets/brainsprout.png'
import clarifai from '../assets/clarifai.png'
import devotion from '../assets/devotion.png'
import floowsynk from '../assets/floowsynk.png'
import oasi from '../assets/oasi.png'

const brainsproutVideo = 'https://r2.raenardcruz.com/Videos/BrainSprout_Product_Demo.mp4'
const clarifaiVideo = 'https://r2.raenardcruz.com/Videos/Clarifai%20Product%20Demo.mp4'
const devotionVideo = 'https://r2.raenardcruz.com/Videos/devotion-saas-demo.mp4'
const oasiVideo = 'https://r2.raenardcruz.com/Videos/oasi-explainer.mp4'

export type ProjectFilterCategory = 'All' | 'AI & LLMs' | 'Distributed Systems' | 'Social Impact'

export const projectCategories: readonly ProjectFilterCategory[] = [
  'All',
  'AI & LLMs',
  'Distributed Systems',
  'Social Impact',
] as const

export interface ProjectMetric {
  label: string
  value: string
}

export interface Project {
  id: number
  slug: string
  title: string
  subtitle: string
  category: string
  filterCategory: Exclude<ProjectFilterCategory, 'All'>
  description: string
  architectureSummary: string
  image: string
  video?: string
  videoLabel?: string
  technologies: string[]
  metrics: ProjectMetric[]
  highlights: string[]
  accentHex: string
  secondaryHex: string
  link: string
}

export const projects: Project[] = [
  {
    id: 1,
    slug: 'clarifai',
    title: 'ClarifAI',
    subtitle: 'Multi-Language Audio & Meeting Intelligence',
    category: 'AI & Voice SaaS',
    filterCategory: 'AI & LLMs',
    description:
      'Turns live recordings or uploaded media into multi-language transcripts (EN / JP / TL) with speaker diarization. Delivers instant executive summaries in under 3 seconds via local Ollama LLM inference.',
    architectureSummary:
      'Decoupled 3-tier architecture powered by Vue 3, a Go (Gin) asynchronous goroutine pipeline, Capacitor iOS native Swift background audio engine, Speechmatics diarization, and local Ollama LLM inference.',
    image: clarifai,
    video: clarifaiVideo,
    videoLabel: 'Product Walkthrough (0:41)',
    technologies: [
      'Go (Gin)',
      'Ollama AI',
      'Speechmatics',
      'Vue 3',
      'Capacitor iOS',
      'PostgreSQL',
      'Swift',
      'FFmpeg',
      'Cloudflare Tunnel',
    ],
    metrics: [
      { label: 'Languages in 1 Take', value: 'EN / JP / TL' },
      { label: 'Processing Engine', value: 'Go Goroutines' },
      { label: 'AI Summarization', value: '< 3s Local LLM' },
    ],
    highlights: [
      'Live browser & native iOS background audio recording with offline-first chunk streaming',
      'Automatic multi-language detection & speaker diarization within a single conversation',
      'One-click AI Executive Summaries, key takeaways, and structured action items',
    ],
    accentHex: '#818cf8',
    secondaryHex: '#22d3ee',
    link: 'https://clarifai.raenardcruz.com',
  },
  {
    id: 2,
    slug: 'devotion',
    title: 'Devotion',
    subtitle: 'The Liturgical Intelligence Platform',
    category: 'AI Spiritual Companion',
    filterCategory: 'AI & LLMs',
    description:
      'A digital sanctuary featuring daily Mass readings, 1962 Latin Missa PDF generation, and Magisterium AI with zero-hallucination Vatican citations. Orchestrated with Google ADK Agents and hot-swappable Gemma 4 / Gemini Flash models.',
    architectureSummary:
      'Built with Go and Vue.js utilizing Google ADK Agents and hot-swappable Multi-Model AI orchestration (100% local Ollama Gemma 4 GPUs or cloud Gemini Flash) with Redis semantic caching.',
    image: devotion,
    video: devotionVideo,
    videoLabel: 'SaaS Platform Demo (0:59)',
    technologies: [
      'Google ADK Agents',
      'Gemma 4 / Gemini',
      'Go',
      'Vue.js',
      'Redis',
      'PostgreSQL',
      'REST API',
      'Cloudflare Tunnel',
    ],
    metrics: [
      { label: 'Citation Accuracy', value: '98.7% Match' },
      { label: 'Inference Latency', value: '340ms Local' },
      { label: 'Sacred Tradition', value: '2,000+ Yrs' },
    ],
    highlights: [
      'Magisterium AI Sanctuary strictly anchored in Church Councils, Papal Encyclicals, and CCC',
      'Hot-swappable local Ollama GPU and Google Gemini inference with encrypted relational vault',
      'Interactive tactile bead tracking for Scriptural Rosary, St. Michael, and Divine Mercy chaplets',
    ],
    accentHex: '#a855f7',
    secondaryHex: '#6366f1',
    link: 'https://devotion.raenardcruz.com/#/',
  },
  {
    id: 3,
    slug: 'oasi',
    title: 'Oasi Di Gioia Per Bambine',
    subtitle: 'Sanctuary & Child-Protection Platform',
    category: 'Social Impact & Compliance',
    filterCategory: 'Social Impact',
    description:
      "A secure pro-bono digital ecosystem for a DSWD-accredited girls' orphanage in Muntinlupa City. Balances compassionate donor transparency with rigorous WCAG accessibility and child-privacy compliance.",
    architectureSummary:
      'Edge-deployed Vue.js web platform on Cloudflare Pages engineered for sub-second global load times, strict child-protection media anonymization, and high-conversion donor journeys.',
    image: oasi,
    video: oasiVideo,
    videoLabel: 'Mission & Impact Explainer (0:35)',
    technologies: [
      'Vue.js',
      'Cloudflare Pages',
      'Edge CDN',
      'WCAG Accessibility',
      'Responsive UI/UX',
    ],
    metrics: [
      { label: 'Direct to Care', value: '100% Non-Profit' },
      { label: 'Core Focus Window', value: 'Ages 3–7' },
      { label: 'Care Pillars', value: '4 Holistic' },
    ],
    highlights: [
      'Showcases the 4 holistic care pillars: Residential Haven, Education, Medical/Trauma Care, and Adoption',
      'Engineered with psychological storytelling & donor transparency to maximize philanthropic conversion',
      "DSWD-accredited compliance protecting vulnerable children's identities while inspiring sponsors",
    ],
    accentHex: '#22d3ee',
    secondaryHex: '#10b981',
    link: 'https://oasi.raenardcruz.com/#/',
  },
  {
    id: 4,
    slug: 'floowsynk',
    title: 'Floowsynk Web App',
    subtitle: 'Visual Workflow Automation & Orchestration',
    category: 'Distributed Systems',
    filterCategory: 'Distributed Systems',
    description:
      'A high-performance node-based workflow automation and orchestration platform built with Go and Vue.js. Designs, connects, and executes complex asynchronous business pipelines at scale.',
    architectureSummary:
      'Event-driven microservices orchestration using Go, Kafka message streaming, gRPC inter-service communication, Redis state caching, and PostgreSQL persistence in Dockerized environments.',
    image: floowsynk,
    technologies: [
      'Go',
      'Kafka',
      'gRPC',
      'PostgreSQL',
      'Redis',
      'Vue.js',
      'Docker',
      'REST API',
    ],
    metrics: [
      { label: 'Execution Model', value: 'Event-Driven' },
      { label: 'IPC Protocol', value: 'gRPC + Kafka' },
      { label: 'Canvas UX', value: 'Node-Graph' },
    ],
    highlights: [
      'Interactive drag-and-drop visual DAG node editor for chaining REST APIs, variables, and transforms',
      'High-throughput asynchronous execution powered by Apache Kafka and Go worker pools',
      'Real-time execution state telemetry with Redis caching and resilient retry policies',
    ],
    accentHex: '#6366f1',
    secondaryHex: '#22d3ee',
    link: 'https://floowsynk.raenardcruz.com',
  },
  {
    id: 5,
    slug: 'brainsprout',
    title: 'BrainSprout',
    subtitle: 'Gamified AI Learning & A2UI Tutor Platform',
    category: 'AI & EdTech SaaS',
    filterCategory: 'AI & LLMs',
    description:
      'Turns any topic or uploaded source document (PDF, Markdown, Code, CSV, Images) into a gamified, retention-first learning path with instant Unit 1 generation and an interactive Ask Sprout A2UI tutor. Features memory hooks, 5 activity types, spaced-repetition mistake reviews, and topic sharing.',
    architectureSummary:
      'Full-stack Rust (Axum + SQLx) and Vue 3 (TypeScript + Pinia) architecture with PostgreSQL persistence, background unit generation streaming, AES-256-GCM encrypted Gemini API key vault, A2UI generative tutor components, and local or Cloudflare R2 image storage.',
    image: brainsprout,
    video: brainsproutVideo,
    videoLabel: 'Product Walkthrough (1:55)',
    technologies: [
      'Rust (Axum)',
      'Vue 3',
      'TypeScript',
      'PostgreSQL',
      'SQLx',
      'Gemini AI',
      'A2UI',
      'Pinia',
      'Tailwind CSS',
      'Docker',
      'Cloudflare R2',
    ],
    metrics: [
      { label: 'Backend Engine', value: 'Rust + Axum' },
      { label: 'AI Tutor UI', value: 'Live A2UI' },
      { label: 'Retention Loop', value: 'Spaced Review' },
    ],
    highlights: [
      'Document-grounded course generation (PDF, Markdown, Code, CSV, Images) with instant Unit 1 and background unit streaming',
      'Ask Sprout A2UI tutor rendering interactive flashcards, side-by-side comparisons, and quizzes inline',
      'Spaced-repetition mistake reviews, procedural game audio, AES-256-GCM API key vault, and multi-user topic sharing',
    ],
    accentHex: '#10b981',
    secondaryHex: '#22d3ee',
    link: 'https://brainsprout.raenardcruz.com',
  },
]