// ✏️ Edit this file only — the whole site reads from it.

export const site = {
  name: "Mostafa",
  role: "AI Engineer",
  email: "you@example.com", // TODO: your email
  github: "https://github.com/your-handle", // TODO
  linkedin: "https://www.linkedin.com/in/your-handle", // TODO
};

export type StatusKind = "building" | "near" | "planned";

export type Project = {
  id: string;
  title: string;
  status: string;
  statusKind: StatusKind;
  summary: string;
  details: string[];
  stack: string[];
};

// Keep statuses honest — update them as the projects move.
export const projects: Project[] = [
  {
    id: "farm",
    title: "Calf-fattening farm intelligence",
    status: "In development",
    statusKind: "building",
    summary:
      "The AI layer of a smart-farm system: a veterinary reference agent, a financial agent, and hybrid RAG. Graduation project, built in a team of six.",
    details: [
      "The vet RAG pipeline is built end to end: chunking, vector store, semantic and BM25 search, RRF fusion, then reranking with bge-reranker-v2-m3.",
      "Gemini Flash rewrites and routes each query. GPT-OSS-20B on Groq powers the vet and financial agents, and each agent has its own tools and data.",
      "The financial agent asks the vet agent for a per-calf status report before it recommends selling or keeping, using documented growth benchmarks instead of a trained forecast.",
      "I own every AI component. Teammates cover the .NET backend, frontend, IoT, and data engineering.",
      "Next: YOLO + ByteTrack behaviour tracking and a sales forecast, depending on the data available.",
    ],
    stack: ["Agentic RAG", "BM25 + RRF", "bge-reranker-v2-m3", "Gemini Flash", "GPT-OSS-20B", "YOLO", "ByteTrack"],
  },
  {
    id: "kba",
    title: "Germany car-registration forecasting",
    status: "Nearly complete",
    statusKind: "near",
    summary:
      "Monthly forecasts of total new car registrations in Germany, with a full MLOps loop around the models.",
    details: [
      "SARIMAX on log-transformed registrations with event dummies, trained on 2004–2024 and tested on 2025–2026.",
      "Model selection uses five expanding-window folds, then an ensemble of SARIMA, Prophet, XGBoost, and LightGBM.",
      "Every model is judged against a naive baseline, and that comparison drives the retraining trigger.",
      "Finishing now: MLflow tracking and model promotion, a FastAPI backend, and the frontend.",
    ],
    stack: ["SARIMAX", "Prophet", "XGBoost", "LightGBM", "MLflow", "FastAPI", "DVC", "Docker"],
  },
  {
    id: "lms",
    title: "Learning platform with a RAG assistant",
    status: "AI layer next",
    statusKind: "building",
    summary:
      "A microservice learning platform that is getting a course-aware student assistant and an agentic admin assistant.",
    details: [
      "Backend is complete: Spring Boot microservices with JWT auth, an API gateway, Eureka discovery, and upload, course, and enrollment services. The React frontend is complete too.",
      "The LLM layer will be a separate FastAPI service: RAG for students, and an admin agent with tools for student management, grade analysis, and reporting.",
      "Design choice: cache-augmented generation for static course content, RAG for material that changes. MLflow aliases handle prompt versioning.",
    ],
    stack: ["Spring Boot", "React", "FastAPI", "RAG / CAG", "MCP", "MLflow"],
  },
  {
    id: "lab",
    title: "Lab-report assistant",
    status: "Building",
    statusKind: "building",
    summary:
      "A doctor and patient platform where an AI assistant reads lab reports and answers the patient's questions about them.",
    details: [
      "Patients book at a clinic, doctors send lab results, and the assistant explains each report in plain language.",
      "Evaluation results will be documented in the repository, not just claimed.",
    ],
    stack: ["Document extraction", "LLM assistant", "Evaluation"],
  },
  {
    id: "math",
    title: "Math reasoning fine-tuning",
    status: "Planned",
    statusKind: "planned",
    summary:
      "An SFT, DPO, and GRPO pipeline where a SymPy verifier supplies the reward signal.",
    details: [
      "Design: supervised fine-tuning, then preference optimisation, then group-relative RL against programmatic answer checks.",
      "Grounded in a close study of PPO, GRPO, DAPO, Dr. GRPO, DPO, and reward models.",
    ],
    stack: ["Unsloth", "LoRA / QLoRA", "SymPy", "GRPO"],
  },
];

export const stack = [
  {
    group: "LLM systems",
    items: ["Agentic RAG", "Hybrid search (BM25 + dense, RRF)", "Reranking", "LangGraph", "MCP", "A2A", "Query routing"],
  },
  {
    group: "Models",
    items: ["LoRA / QLoRA", "SFT, DPO, GRPO", "YOLOv8 + ByteTrack", "SARIMAX, Prophet", "XGBoost, LightGBM"],
  },
  {
    group: "Serving and MLOps",
    items: ["Ollama", "vLLM", "FastAPI", "Docker", "MLflow", "DVC"],
  },
  {
    group: "Data and backend",
    items: ["Spring Boot", "ChromaDB", "Neo4j", "SQL Server", "MongoDB", "Kafka"],
  },
];

// ---------- About / Education / Now ----------
export const glance = [
  { k: "Location", v: "Egypt" },
  { k: "University", v: "Capital University, Faculty of Computers and Artificial Intelligence" },
  { k: "Studying", v: "Information Systems, third year" },
  { k: "GPA", v: "3.7 (Excellent), 91 credit hours completed" },
  { k: "Focus", v: "LLM and agentic systems, RAG, RL fine-tuning, local model deployment" },
  { k: "Looking for", v: "AI engineering internships and junior roles" },
];

export const education = {
  school: "Capital University",
  faculty: "Faculty of Computers and Artificial Intelligence",
  program: "Information Systems",
  status: "Third year",
  gpa: "3.7 (Excellent)",
  credits: "91 credit hours completed",
  coursework: "Databases and streaming: SQL Server, MySQL, MongoDB, Cassandra, Neo4j, Kafka. Data collection, cleaning, EDA, and visualisation.",
};

export const selfStudy = [
  { t: "RL fine-tuning", d: "PPO (clip and KL variants, GAE), GRPO, DAPO, Dr. GRPO, DPO, Bradley-Terry, and reward models." },
  { t: "Local deployment", d: "Ollama, LoRA/QLoRA with Unsloth, vLLM serving patterns, and AWS GPU options (EC2 g4dn, SageMaker)." },
  { t: "Agent protocols and evaluation", d: "MCP, A2A, and LLM evaluation with lm-eval-harness." },
];

export const now = {
  building: [
    "Graduation project: the AI layer of a calf-fattening farm system",
    "KBA forecasting: MLflow, API, and frontend",
    "Employee Attrition HR Assistant: a LangGraph agent over ML, ChromaDB, and Neo4j (course project)",
  ],
  learning: ["RL fine-tuning, from PPO to GRPO", "Agent protocols: MCP and A2A", "Evaluating LLM systems"],
};
