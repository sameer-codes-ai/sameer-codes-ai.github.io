import birdArt from './assets/cryptic-bird.webp'
import leetflixArt from './assets/leetflix.webp'
import trafficArt from './assets/traffic-vision.webp'

export const github = 'https://github.com/sameer-codes-ai'

type ProjectLink = {
  href: string
  label: string
}

export type Project = {
  title: string
  category: string
  description: string
  tags: string[]
  image?: string
  link?: ProjectLink
  finding?: string
}

const source = (repository: string): ProjectLink => ({
  href: `${github}/${repository}`,
  label: 'View source code',
})

export const featuredProjects: Project[] = [
  {
    title: 'LeetFlix V3',
    category: 'Full-stack development',
    description: 'A TV quiz platform with timed quizzes, post-quiz analytics, global leaderboards, and show discussions.',
    tags: ['Next.js', 'NestJS', 'TypeScript', 'Firebase'],
    image: leetflixArt,
    link: { href: 'https://leetflixv3.vercel.app/', label: 'Visit live site' },
  },
  {
    title: 'AI Traffic Vision',
    category: 'Computer vision',
    description: 'Object detection models for Indian road traffic that placed fifth nationally at the Urban Vision AI Hackathon.',
    tags: ['YOLO', 'Deep learning', 'Python'],
    image: trafficArt,
  },
  {
    title: 'Cryptic Bird',
    category: 'Game development',
    description: 'A Java arcade game built at DevJams ’24 with token rewards powered by Solidity smart contracts on BSC.',
    tags: ['JavaFX', 'Blockchain', 'Solidity'],
    image: birdArt,
    link: source('DecentralisedDreamers'),
  },
]

export const engineeringProjects: Project[] = [
  {
    title: 'BackendBhai',
    category: 'Developer tools',
    description: 'A team-built, local-first observability platform that visualizes how requests flow through services and databases. I worked on the demo storefront and OpenTelemetry instrumentation.',
    tags: ['OpenTelemetry', 'TypeScript', 'PostgreSQL', 'Docker'],
    link: source('BackendBhai'),
  },
  {
    title: 'ImpactTrack',
    category: 'Full-stack development',
    description: 'An NGO donation platform where donors can allocate funds to specific budget items and follow each donation through an audit trail with invoices and delivery evidence.',
    tags: ['Next.js', 'NestJS', 'PostgreSQL', 'Socket.IO'],
  },
  {
    title: 'graVITas Inspired Events Portal',
    category: 'Event operations',
    description: 'An internal event-management prototype with role-based workflows for registrations, ticketing, event approvals, budgets, and logistics.',
    tags: ['React', 'Express', 'Prisma', 'PostgreSQL'],
  },
  {
    title: 'UsefulScripts',
    category: 'Desktop automation',
    description: 'Local batch tools that merge PDFs in natural filename order and convert Word documents or legacy PowerPoint presentations.',
    tags: ['Python', 'PowerShell', 'Office automation'],
    link: source('UsefulScripts'),
  },
]

export const researchProjects: Project[] = [
  {
    title: 'ARGUS',
    category: 'Video anomaly detection',
    description: 'A co-authored graph-transformer project that uses relationships between people and objects to identify anomalous video clips on CPU.',
    finding: 'Mean ROC-AUC was 0.984 on the in-domain RLVD test set and 0.497 in zero-shot UCF-Crime evaluation across three seeds.',
    tags: ['PyTorch', 'Graph neural networks', 'Video transformers'],
    link: source('ARGUS-Adaptive-Relational-Graph-Understanding-System'),
  },
  {
    title: 'Cross-Domain Intrusion Detection',
    category: 'Network security',
    description: 'A study of how intrusion detectors generalize across datasets, comparing feature selection and domain adaptation with a source-only baseline.',
    finding: 'In the five-seed balanced benchmark, the best method reached 0.769 macro-F1 on CIC and 0.864 on NF-v2.',
    tags: ['Domain adaptation', 'PyTorch', 'Random forests'],
  },
  {
    title: 'PREFRAG',
    category: 'Memory systems',
    description: 'A simulated heap allocator that uses temporal models to forecast fragmentation and decides when compaction is worth its cost.',
    finding: 'On the simulated database workload, severe fragmentation episodes fell from 9,070 to 1,325 versus an unmanaged heap.',
    tags: ['NumPy', 'Time series', 'Memory allocation'],
    link: source('AI-based-Memory-Fragmentation-Prediction-and-Prevention'),
  },
  {
    title: 'ML-Guided Compiler Optimization',
    category: 'Compilers',
    description: 'A benchmark pipeline that extracts 26 static LLVM IR features and trains tree-based models to choose among Clang optimization levels.',
    finding: 'Leave-one-out evaluation across 30 PolyBench/C kernels gave the random forest a macro-F1 of 0.229.',
    tags: ['LLVM', 'Clang', 'scikit-learn', 'XGBoost'],
  },
  {
    title: 'AURA',
    category: 'Video classification',
    description: 'A VideoMAE transfer-learning pipeline with video-level dataset splits, sliding-window inference, and a local dashboard for controlled demos.',
    finding: 'The pipeline includes INT8 ONNX export and CPU inference comparisons. Held-out evaluation is pending.',
    tags: ['VideoMAE', 'PyTorch', 'ONNX Runtime'],
  },
  {
    title: 'HERD AI',
    category: 'Crowd safety',
    description: 'A decision-support prototype for forecasting congestion in crowded venues and comparing response options for human review.',
    finding: 'Evaluated through a synthetic command demo and offline tests. Field validation is pending.',
    tags: ['Python', 'Simulation', 'Occupancy forecasting'],
  },
]
