// MCA projects: kept separate from professional work.
// Facts and numbers from each repo's README (pushed 2026-12-12). None has a live demo; they run locally.

export type Shot = { src: string; alt: string; width: number; height: number };

export type McaProject = {
  id: string;
  name: string;
  badge?: string;
  problem: string;
  built: string[];
  results?: { value: string; label: string }[];
  quality: string;
  stack: string[];
  repo: string;
  shots: Shot[];
};

export const mcaProjects: McaProject[] = [
  {
    id: "raggpt",
    name: "RagGPT",
    badge: "Measured with evals",
    problem:
      "Chatbots over your own documents answer confidently even when the documents don't hold the answer.",
    built: [
      "A RAG chatbot over your own PDF and TXT files that answers with citations (file and page), and refuses when the documents don't contain the answer.",
      "Local embeddings (fastembed, bge-small-en-v1.5) in ChromaDB with cosine HNSW. A similarity threshold means weak matches never reach the LLM. Optional BM25 + RRF hybrid mode.",
      "An OpenRouter free-model fallback chain, and JWT login with documents, vectors and history isolated per user.",
    ],
    results: [
      { value: "52% → 96%", label: "hit@3 vs the old hashed embeddings" },
      { value: "48% → 95%", label: "hit@3 on paraphrased questions" },
      { value: "58", label: "offline tests" },
    ],
    quality: "Measured with an eval harness · CI on GitHub Actions · Docker Compose",
    stack: ["FastAPI", "async SQLAlchemy", "ChromaDB", "fastembed", "React 19", "Vite 7", "Tailwind"],
    repo: "https://github.com/Mohammad-Aakhil/RagGPT",
    shots: [
      { src: "/projects/raggpt/chat.png", alt: "RagGPT answering a question with four cited source passages, each showing file name, page and match score", width: 1280, height: 1180 },
      { src: "/projects/raggpt/chat-refusal.png", alt: "RagGPT declining an out-of-scope question because the uploaded documents do not contain the answer", width: 1280, height: 1180 },
      { src: "/projects/raggpt/upload.png", alt: "RagGPT knowledge base page listing uploaded documents", width: 1280, height: 1180 },
    ],
  },
  {
    id: "interview-prep",
    name: "Interview Preparation Assistant",
    badge: "Final-year project",
    problem: "Generic question lists don't prepare you for a specific role and level.",
    built: [
      "Generates role-tailored interview questions with suggested answers from your profile.",
      "Runs a mock interview that gives a score, feedback and a follow-up question for each answer.",
      "A dashboard and saved session history.",
    ],
    quality: "pytest suite with mocked AI calls · CI on GitHub Actions",
    stack: ["FastAPI", "SQLAlchemy", "SQLite", "JWT + bcrypt", "React 18", "Vite", "Tailwind", "OpenRouter (Llama 3.3 70B)"],
    repo: "https://github.com/Mohammad-Aakhil/Interview-Preparation-Assistant-",
    shots: [
      { src: "/projects/interview-prep/mock-interview.png", alt: "Mock interview chat with live coaching feedback, a rating and a follow-up question", width: 2560, height: 1768 },
      { src: "/projects/interview-prep/questions.png", alt: "Generated interview questions with suggested answers", width: 2560, height: 1768 },
      { src: "/projects/interview-prep/dashboard.png", alt: "Interview preparation dashboard with session stats", width: 2560, height: 1768 },
    ],
  },
  {
    id: "fitcoach",
    name: "FitCoach AI",
    problem:
      "Working out calorie and macro targets, then turning them into meals, usually takes several separate tools.",
    built: [
      "Computes BMI, BMR (Mifflin-St Jeor), TDEE and goal-based macros.",
      "Generates a one-day meal plan that matches the targets, and has a nutrition chat.",
    ],
    quality: "CI on GitHub Actions",
    stack: ["FastAPI", "SQLite", "OpenRouter LLM", "HTML + Tailwind"],
    repo: "https://github.com/Mohammad-Aakhil/FitCoach-AI",
    shots: [
      { src: "/projects/fitcoach/meal-plan.png", alt: "FitCoach AI plan page with a generated one-day meal plan", width: 762, height: 2596 },
      { src: "/projects/fitcoach/home.png", alt: "FitCoach AI home page", width: 762, height: 1606 },
      { src: "/projects/fitcoach/chat.png", alt: "FitCoach AI nutrition chat answering a question", width: 777, height: 641 },
    ],
  },
];
