// Skill taxonomy used to read job descriptions and chat questions.
// `label` must equal a skill name in data.ts SKILLS for the skill to count as
// "proven"; anything else is reported honestly as not yet in the portfolio.
// `cs: true` means the aliases are matched case-sensitively (e.g. "Go").

export interface TaxonomyEntry { label: string; aliases: string[]; csAliases?: string[]; fundamental?: boolean }

export const TAXONOMY: TaxonomyEntry[] = [
  // Languages
  { label: "Python", aliases: ["python", "py3"] },
  { label: "TypeScript", aliases: ["typescript", "ts"] },
  { label: "JavaScript", aliases: ["javascript", "ecmascript", "es6", "js"] },
  { label: "Java", aliases: ["java", "jvm"] },
  { label: "SQL", aliases: ["sql", "t-sql", "pl/sql"] },
  { label: "Go", aliases: ["golang"], csAliases: ["Go"] },
  { label: "Rust", aliases: ["rust"] },
  { label: "C++", aliases: ["c++", "cpp"] },
  { label: "C#", aliases: ["c#", ".net", "dotnet"] },
  { label: "C", aliases: [], csAliases: ["C"] },
  { label: "Kotlin", aliases: ["kotlin"] },
  { label: "Swift", aliases: ["swift"] },
  { label: "Scala", aliases: ["scala"] },
  { label: "Ruby", aliases: ["ruby", "rails"] },
  { label: "PHP", aliases: ["php", "laravel"] },

  // Backend
  { label: "FastAPI", aliases: ["fastapi"] },
  { label: "Node.js", aliases: ["node.js", "nodejs", "node"] },
  { label: "Express", aliases: ["express.js", "expressjs", "express"] },
  { label: "Spring Boot", aliases: ["spring boot", "spring"] },
  { label: "REST APIs", aliases: ["rest", "restful", "rest api", "rest apis", "api design", "apis", "web services"] },
  { label: "GraphQL", aliases: ["graphql"] },
  { label: "gRPC", aliases: ["grpc", "protobuf"] },
  { label: "Django", aliases: ["django"] },
  { label: "Flask", aliases: ["flask"] },
  { label: "Celery", aliases: ["celery", "task queue", "task queues"] },
  { label: "Serverless", aliases: ["serverless", "lambda", "aws lambda", "cloud functions"] },
  { label: "Microservices", aliases: ["microservices", "microservice", "service-oriented", "distributed services"] },

  // Frontend
  { label: "React", aliases: ["react", "react.js", "reactjs"] },
  { label: "Next.js", aliases: ["next.js", "nextjs"] },
  { label: "Tailwind CSS", aliases: ["tailwind", "tailwindcss"] },
  { label: "Vite", aliases: ["vite"] },
  { label: "Three.js", aliases: ["three.js", "threejs", "webgl"] },
  { label: "MapLibre", aliases: ["maplibre", "mapbox"] },
  { label: "HTML/CSS", aliases: ["html", "css", "html5", "css3"] },
  { label: "Angular", aliases: ["angular"] },
  { label: "Vue", aliases: ["vue", "vue.js", "nuxt"] },

  // Data
  { label: "PostgreSQL", aliases: ["postgresql", "postgres", "relational database", "relational databases", "rdbms"] },
  { label: "pgvector", aliases: ["pgvector"] },
  { label: "PostGIS", aliases: ["postgis", "geospatial", "gis"] },
  { label: "Redis", aliases: ["redis", "valkey", "caching"] },
  { label: "Supabase", aliases: ["supabase"] },
  { label: "ChromaDB", aliases: ["chromadb", "chroma"] },
  { label: "MongoDB", aliases: ["mongodb", "mongo"] },
  { label: "MySQL", aliases: ["mysql"] },
  { label: "DynamoDB", aliases: ["dynamodb"] },
  { label: "Kafka", aliases: ["kafka", "event streaming"] },
  { label: "Spark", aliases: ["spark", "pyspark"] },

  // AI / ML
  { label: "LLM APIs", aliases: ["llm", "llms", "large language model", "large language models", "openai", "anthropic", "claude", "gpt", "gemini", "generative ai", "genai", "gen ai"] },
  { label: "AI Agents", aliases: ["agent", "agents", "agentic", "multi-agent", "ai agents", "autonomous agents"] },
  { label: "Tool calling", aliases: ["tool calling", "function calling", "tool use", "mcp"] },
  { label: "RAG", aliases: ["rag", "retrieval-augmented", "retrieval augmented generation", "retrieval-augmented generation"] },
  { label: "Vector search", aliases: ["vector search", "vector database", "vector databases", "embeddings", "semantic search", "similarity search"] },
  { label: "Search ranking & evaluation", aliases: ["ranking", "information retrieval", "ndcg", "evals", "evaluation", "model evaluation", "llm evaluation"] },
  { label: "XGBoost", aliases: ["xgboost", "gradient boosting"] },
  { label: "Monte Carlo simulation", aliases: ["monte carlo", "simulation"] },
  { label: "Machine Learning", aliases: ["machine learning", "ml"] },
  { label: "PyTorch", aliases: ["pytorch"] },
  { label: "TensorFlow", aliases: ["tensorflow", "keras"] },
  { label: "LangChain", aliases: ["langchain", "langgraph", "llamaindex"] },

  // Cloud & DevOps
  { label: "Docker", aliases: ["docker", "containers", "containerization", "docker compose"] },
  { label: "GitHub Actions", aliases: ["github actions"] },
  { label: "CI/CD", aliases: ["ci/cd", "ci cd", "continuous integration", "continuous delivery", "continuous deployment", "ci pipelines"] },
  { label: "AWS", aliases: ["aws", "amazon web services", "ec2", "s3", "ecs", "fargate", "cloudwatch"] },
  { label: "Vercel", aliases: ["vercel"] },
  { label: "Render", aliases: ["render.com"] },
  { label: "Kubernetes", aliases: ["kubernetes", "k8s", "eks", "gke", "helm"] },
  { label: "Terraform", aliases: ["terraform", "infrastructure as code", "iac", "cloudformation", "cdk"] },
  { label: "GCP", aliases: ["gcp", "google cloud"] },
  { label: "Azure", aliases: ["azure"] },
  { label: "Linux", aliases: ["linux", "unix", "bash", "shell scripting"] },
  { label: "Git", aliases: ["git", "version control"] },

  // Quality & Security
  { label: "Automated testing", aliases: ["unit testing", "unit tests", "integration tests", "integration testing", "test-driven", "tdd", "automated testing", "testing"] },
  { label: "pytest", aliases: ["pytest"] },
  { label: "Vitest", aliases: ["vitest", "jest"] },
  { label: "Static typing (mypy strict)", aliases: ["mypy", "type hints", "static typing"] },
  { label: "RBAC & row-level security", aliases: ["rbac", "access control", "row-level security", "multi-tenant", "multi-tenancy", "authorization"] },
  { label: "Observability (Prometheus)", aliases: ["prometheus", "observability", "monitoring", "grafana", "opentelemetry", "metrics"] },
  { label: "Payments (Stripe)", aliases: ["stripe", "payments", "billing"] },

  // Fundamentals (checked as concepts)
  { label: "Data structures & algorithms", aliases: ["data structures", "algorithms", "dsa"], fundamental: true },
  { label: "System design", aliases: ["system design", "distributed systems", "scalable systems", "scalability"], fundamental: true },
  { label: "Object-oriented design", aliases: ["object-oriented", "oop", "design patterns"], fundamental: true },
];

// Fundamentals are taught in a CS degree; we mark them as covered by coursework
// plus the projects that exercise them, rather than pretending they're "tools".
export const FUNDAMENTAL_EVIDENCE: Record<string, { projects: string[]; note: string }> = {
  "Data structures & algorithms": { projects: ["fifa", "bayou"], note: "B.S. Computer Science coursework; simulation and spatial-search work" },
  "System design": { projects: ["bayou", "fifa"], note: "Multi-service architecture: FastAPI + Celery workers, PostGIS, Next.js frontend" },
  "Object-oriented design": { projects: ["jarvis"], note: "Strictly typed Python with mypy" },
};

function escapeRe(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\/]/g, "\\$&");
}

// Compile alias regexes once. Boundaries treat + # . / - as part of a token so
// "c++", "c#", "node.js" and "ci/cd" match cleanly and "java" doesn't match "javascript".
const COMPILED = TAXONOMY.map((t) => ({
  ...t,
  re: t.aliases.length
    ? new RegExp(`(^|[^a-z0-9+#])(${t.aliases.map(escapeRe).join("|")})(?![a-z0-9+#]|\\.[a-z0-9])`, "i")
    : null,
  csRe: t.csAliases && t.csAliases.length
    ? new RegExp(`(^|[^A-Za-z0-9+#])(${t.csAliases.map(escapeRe).join("|")})(?![A-Za-z0-9+#])`)
    : null,
}));

/** Return taxonomy labels mentioned in `text`, in taxonomy order, without duplicates. */
export function extractSkills(text: string): string[] {
  const src = String(text || "");
  const lower = src.toLowerCase();
  const found: string[] = [];
  for (const t of COMPILED) {
    let hit = t.re ? t.re.test(lower) : false;
    if (!hit && t.csRe) {
      // Case-sensitive aliases like "Go" or "C": require a list/sentence context
      // so "Go to market" or "Grade C" don't count.
      hit = t.csRe.test(src) && new RegExp(`(^|[\\s,(/])${escapeRe(t.csAliases![0])}(,|\\s*/|\\s+(and|or)\\s|\\)|\\s*$)`, "m").test(src);
    }
    if (hit) found.push(t.label);
  }
  // A specific match makes the generic one redundant.
  const drop = new Set<string>();
  if (found.includes("GitHub Actions")) drop.add("CI/CD");
  return found.filter((l) => !drop.has(l));
}

export function isFundamental(label: string): boolean {
  return Boolean(TAXONOMY.find((t) => t.label === label && t.fundamental));
}
