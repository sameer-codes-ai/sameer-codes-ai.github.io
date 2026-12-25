import birdArt from './assets/cryptic-bird.webp'
import impactArt from './assets/impacttrack.webp'
import leetflixArt from './assets/leetflix.webp'
import trafficArt from './assets/traffic-vision.webp'
import { CalendarDays, Terminal, Workflow, type LucideIcon } from 'lucide-react'

export const github = 'https://github.com/sameer-codes-ai'

export type Project = {
  title: string
  category: string
  description: string
  tags: string[]
  repository?: string
  live?: string
  resource?: { label: string; href: string }
  finding?: string
}

export type FeaturedProject = Project & { image: string; award?: string }
export type EngineeringProject = Project & ({ icon: LucideIcon } | { thumbnail: string })

export const featuredProjects: FeaturedProject[] = [
  {
    title: 'LeetFlix V3',
    category: 'Full-stack development',
    description: 'Race the clock on quizzes about your favorite TV shows, compare scores and join episode discussions.',
    tags: ['Next.js', 'NestJS', 'TypeScript', 'Firebase'],
    image: leetflixArt,
    live: 'https://leetflixv3.vercel.app/',
    repository: 'LeetFlixV3',
  },
  {
    title: 'ImpactTrack',
    category: 'Full-stack development',
    description: 'Donors can fund individual items in an NGO’s budget and follow each donation through to the invoice and delivery receipt.',
    tags: ['Next.js', 'NestJS', 'PostgreSQL', 'Socket.IO'],
    image: impactArt,
    live: 'https://nits-ngo-impact-tracker.vercel.app/',
    repository: 'NITS-NGO-Impact-Tracker',
  },
  {
    title: 'AI Traffic Vision',
    category: 'Computer vision',
    description: 'Object detection models for Indian road traffic that placed fifth out of more than 100 teams at the Urban Vision AI Hackathon.',
    tags: ['YOLO', 'Deep learning', 'Python'],
    image: trafficArt,
    award: '5th nationally',
  },
]

export const engineeringProjects: EngineeringProject[] = [
  {
    title: 'BackendBhai',
    category: 'Developer tools',
    description: 'A local request inspector that maps calls between services and databases. I worked on the inspector, demo storefront and OpenTelemetry instrumentation.',
    tags: ['OpenTelemetry', 'TypeScript', 'PostgreSQL', 'Docker'],
    icon: Workflow,
    repository: 'BackendBhai',
    resource: { label: 'Releases', href: `${github}/BackendBhai/releases` },
  },
  {
    title: 'Cryptic Bird',
    category: 'Game development',
    description: 'A Java arcade game built at DevJams ’24 with token rewards powered by Solidity smart contracts on BSC.',
    tags: ['JavaFX', 'Blockchain', 'Solidity'],
    thumbnail: birdArt,
    repository: 'DecentralisedDreamers',
  },
  {
    title: 'graVITas Inspired Events Portal',
    category: 'Event operations',
    description: 'An event catalogue and student ticket dashboard with registration queues, QR passes and volunteer check-in.',
    tags: ['React', 'Express', 'Prisma', 'PostgreSQL'],
    icon: CalendarDays,
  },
  {
    title: 'UsefulScripts',
    category: 'Desktop automation',
    description: 'Local batch tools that merge PDFs in natural filename order and convert Word documents or legacy PowerPoint presentations.',
    tags: ['Python', 'PowerShell', 'Office automation'],
    icon: Terminal,
    repository: 'UsefulScripts',
  },
]

export const researchProjects: Project[] = [
  {
    title: 'ARGUS',
    category: 'Video anomaly detection',
    description: 'A co-authored graph-transformer project that uses relationships between people and objects to identify anomalous video clips on CPU.',
    finding: 'Mean ROC-AUC was 0.984 on the in-domain RLVD test set and 0.497 in zero-shot UCF-Crime evaluation across three seeds.',
    tags: ['PyTorch', 'Graph neural networks', 'Video transformers'],
    repository: 'ARGUS-Adaptive-Relational-Graph-Understanding-System',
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
    repository: 'AI-based-Memory-Fragmentation-Prediction-and-Prevention',
  },
  {
    title: 'ML-Guided Compiler Optimization',
    category: 'Compilers',
    description: 'A benchmark pipeline that extracts 26 static LLVM IR features and trains tree-based models to choose among Clang optimization levels.',
    finding: 'On 24 verified programs, the random forest selected the best level 25% of the time. Always choosing the most common level scored 41.7%.',
    tags: ['LLVM', 'Clang', 'scikit-learn', 'XGBoost'],
    repository: 'Intelligent-Compiler-Optimization-Using-Machine-Learning',
    resource: {
      label: 'Read paper',
      href: `${github}/Intelligent-Compiler-Optimization-Using-Machine-Learning/blob/main/findings.pdf`,
    },
  },
  {
    title: 'AURA',
    category: 'Video classification',
    description: 'A VideoMAE transfer-learning pipeline with video-level dataset splits, sliding-window inference, and a local dashboard for controlled demos.',
    finding: 'The pipeline includes INT8 ONNX export and CPU inference comparisons.',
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
