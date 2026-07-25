export type Evidence = { label: string; value: string; context: string; verification: string };
export type Project = {
  slug: string;
  title: string;
  category: string;
  status: string;
  summary: string;
  technologies: string[];
  differentiator: string;
  sections: { heading: string; text: string }[];
  evidence?: Evidence[];
};

export const site = {
  name: 'Yash Malhotra',
  title: 'AI Systems & Backend Engineer',
  email: 'yxm595@case.edu',
};
export const projects: Project[] = [
  {
    slug: 'distributed-spectral-operators',
    title:
      'Descriptor-Resident Distributed Spectral Operators for High-Resolution Fourier-Domain Neural Workloads',
    category: 'GPU/HPC Research',
    status: 'Research in Progress',
    summary:
      'A descriptor-resident multi-GPU spectral backend for PyTorch focused on correctness, autograd support, strict backend execution, and high-resolution Fourier-domain neural workloads.',
    technologies: ['Python', 'PyTorch', 'CUDA', 'cuFFT', 'MPI'],
    differentiator:
      'Descriptor-resident execution designed to extend work beyond single-GPU memory limits.',
    evidence: [
      {
        label: 'Operator parity',
        value: '~5e-7 maximum relative error',
        context:
          'FFT2, FFT3, and DCT2 parity evaluation in the specific NVIDIA V100 experimental environment.',
        verification: 'Recorded operator parity tests.',
      },
      {
        label: 'FNO-forward capacity',
        value: '24,576 × 24,576',
        context: 'Tested on four NVIDIA V100 GPUs in the specific V100 experimental environment.',
        verification: 'Recorded capacity experiment.',
      },
      {
        label: 'In-place distributed FFT',
        value: '64,512 × 64,512',
        context: 'Tested on four NVIDIA V100 GPUs in the specific V100 experimental environment.',
        verification: 'Recorded capacity experiment.',
      },
    ],
    sections: [
      {
        heading: 'Problem',
        text: 'Fourier-domain neural workloads can exceed the memory of a single accelerator while still requiring mathematically correct transforms and differentiable execution.',
      },
      {
        heading: 'Motivation',
        text: 'The work examines how a distributed spectral backend can preserve correctness and framework integration when problem sizes move beyond a single GPU.',
      },
      {
        heading: 'Architecture',
        text: 'The backend combines Python and PyTorch integration with C++/CUDA execution, cuFFT/cuFFTXt primitives, and distributed coordination through MPI and NVSHMEM.',
      },
      {
        heading: 'Descriptor-resident execution',
        text: 'Execution descriptors remain resident so the backend can enforce its intended distributed path rather than silently falling back to an unintended implementation.',
      },
      {
        heading: 'Correctness methodology',
        text: 'Validation covers operator parity for FFT2, FFT3, and DCT2, along with automatic-differentiation and backend-execution tests.',
      },
      {
        heading: 'Capacity experiments',
        text: 'Capacity observations are scoped to the recorded four-NVIDIA-V100 environment and are not generalized as universal performance or scaling claims.',
      },
      {
        heading: 'Experimental environment',
        text: 'Recorded capacity experiments used four NVIDIA V100 GPUs. The reported measurements are environment-specific observations.',
      },
      {
        heading: 'Current research status',
        text: 'Research in progress; the implementation and test methodology continue to be developed and evaluated.',
      },
      {
        heading: 'Limitations and next questions',
        text: 'This is active research. Broader hardware validation, additional workload characterization, and continued performance analysis remain open research questions.',
      },
      {
        heading: 'Personal ownership',
        text: 'Yash is the researcher and primary systems implementer, responsible for distributed systems development and correctness, autograd, backend-execution, capacity, and performance tests.',
      },
    ],
  },
  {
    slug: 'prooflayer',
    title: 'ProofLayer',
    category: 'AI Reliability and Provenance',
    status: 'In Progress',
    summary:
      'A tamper-evident verification and provenance layer for AI agents that decomposes output into atomic claims and produces signed, hash-chained verification receipts.',
    technologies: ['Python', 'FastAPI', 'PostgreSQL', 'LLM/NLI', 'Pytest'],
    differentiator:
      'Verification receipts connect claim-level evidence, evaluation, freshness, and provenance.',
    sections: [
      {
        heading: 'Problem and threat model',
        text: 'Generated AI output can obscure unsupported, contradicted, stale, or altered claims. ProofLayer targets those integrity and provenance gaps.',
      },
      {
        heading: 'Claim lifecycle',
        text: 'Output is decomposed into atomic claims, evidence is retrieved from SEC EDGAR filings, then support or contradiction is evaluated before receipt creation.',
      },
      {
        heading: 'Receipt design',
        text: 'Signed, hash-chained receipts record verification context so downstream users can inspect evidence relationships and staleness.',
      },
      {
        heading: 'Architecture and API contracts',
        text: 'The planned system includes a FastAPI HTTP API, CLI, Python SDK, background verification workers, PostgreSQL persistence, and LLM/NLI pipelines.',
      },
      {
        heading: 'Testing and limitations',
        text: 'Testing centers on claim decomposition, evidence retrieval, evaluation, receipt integrity, and staleness behavior. It remains in progress; quality depends on retrieval coverage and evaluation reliability.',
      },
      {
        heading: 'Roadmap',
        text: 'Continue implementation and validation of the claim pipeline, retrieval and evaluation behavior, worker execution, and receipt integrity.',
      },
      {
        heading: 'Personal ownership',
        text: 'Yash owns the concept and implementation direction for the verification and provenance layer.',
      },
    ],
  },
  {
    slug: 'multi-tenant-ai-workflows',
    title: 'Multi-Tenant AI Workflow Automation Platform',
    category: 'Backend Architecture',
    status: 'Private Project — Technical Case Study',
    summary:
      'Reusable backend architecture for AI workflows spanning sourcing, enrichment, evidence tracking, personalized outreach, meeting intelligence, and follow-up.',
    technologies: ['Python', 'FastAPI', 'Go', 'PostgreSQL', 'LangGraph'],
    differentiator:
      'A modular-monolith approach with tenant boundaries, provider abstractions, and review gates.',
    sections: [
      {
        heading: 'Product problem and boundaries',
        text: 'The platform supports reusable AI workflow capabilities while keeping client-specific behavior behind extensible adapters and preserving tenant boundaries.',
      },
      {
        heading: 'Domain model and isolation',
        text: 'Domain models, authentication, authorization, stateful workflows, tenant boundaries, and usage controls form the core backend contract.',
      },
      {
        heading: 'Reliability and provider abstraction',
        text: 'Idempotent background workflows, evidence and confidence tracking, provider abstractions, and human review before consequential actions reduce operational risk.',
      },
      {
        heading: 'Usage controls',
        text: 'Provider-level usage controls and tenant-aware workflow boundaries support responsible operation across reusable product capabilities.',
      },
      {
        heading: 'Trade-offs and lessons',
        text: 'A modular monolith favors shared capability reuse and simpler operational coordination while retaining clear seams for extension.',
      },
      {
        heading: 'Personal ownership',
        text: 'Yash served as backend and architecture lead with a small product team, defining domain models, API contracts, provider abstractions, workflows, and technical roadmaps.',
      },
    ],
  },
];

export const experience = [
  {
    role: 'Graduate Researcher',
    org: 'High Performant AI Systems Lab · Case Western Reserve University',
    dates: 'Jan 2024 – May 2026',
    text: 'Developed distributed AI and scientific-computing systems, including a multi-GPU Fourier backend beyond single-GPU memory limits. Designed correctness, autograd, backend-execution, capacity, and performance tests.',
    tech: 'Python · PyTorch · C++/CUDA · MPI4Py · SLURM',
  },
  {
    role: 'Adjunct Faculty / Lead Instructor',
    org: 'BUAI 446: Machine Learning and Artificial Intelligence for Business · Case Western Reserve University',
    dates: 'Oct 2025 – Dec 2025',
    text: 'Taught graduate-level machine learning and AI topics; designed lectures, programming exercises, and applied projects for technical and business-focused students.',
    tech: 'PyTorch · deep learning · transformers · LLMs',
  },
  {
    role: 'Senior AI Engineer/Researcher',
    org: 'Decoupling.co',
    dates: 'Sep 2025 – Apr 2026',
    text: 'Designed modular backend architecture and RAG, Graph RAG, and LangGraph multi-agent pipelines with evidence-aware generation and human-review stages.',
    tech: 'Python · FastAPI · Go · LangGraph',
  },
  {
    role: 'Senior Software Engineer',
    org: 'Cognizant Technology Solutions — Johnson & Johnson MedTech',
    dates: 'Aug 2021 – Jan 2024',
    text: 'Built enterprise APIs and data-processing workflows; processed 8.5 million records in under 30 minutes. Built migration validation that reduced testing from more than 40 days to approximately 1.5 hours.',
    tech: 'Python · FastAPI · SQLAlchemy · Cassandra · Redshift · AWS · Spark · Airflow',
  },
];
