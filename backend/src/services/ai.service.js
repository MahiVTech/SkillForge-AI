// Local, rule-based "AI" engine — no external API calls, no API key, no cost.
// Same three function signatures the controllers already expect
// (generateRoadmap, askMentor, reviewResume), so nothing upstream had to change.

const TRACK_TEMPLATES = {
  "AI/ML": [
    { title: "Python Foundations", description: "Syntax, data structures, OOP basics." },
    { title: "Math for ML", description: "Linear algebra, probability, calculus refreshers." },
    { title: "Classical ML", description: "Regression, trees, SVMs with scikit-learn." },
    { title: "Deep Learning", description: "Neural nets, CNNs, RNNs with PyTorch." },
    { title: "LLMs & GenAI", description: "Transformers, fine-tuning, RAG pipelines." },
    { title: "MLOps & Deployment", description: "Model serving, monitoring, CI/CD for ML." },
  ],
  "Frontend": [
    { title: "HTML/CSS/JS Core", description: "Semantic markup, flexbox/grid, the DOM." },
    { title: "React Fundamentals", description: "Components, hooks, state management." },
    { title: "Advanced React", description: "Performance, patterns, testing." },
    { title: "TypeScript", description: "Type-safe React applications." },
    { title: "Design Systems", description: "Component libraries, accessibility." },
    { title: "Full-Stack Integration", description: "APIs, auth, deployment." },
  ],
  "Backend": [
    { title: "Node & Express", description: "REST APIs, middleware, routing." },
    { title: "Databases", description: "PostgreSQL, Prisma, indexing." },
    { title: "Auth & Security", description: "JWT, OAuth, rate limiting." },
    { title: "Caching & Queues", description: "Redis, background jobs." },
    { title: "Microservices", description: "Service boundaries, messaging." },
    { title: "Scaling & DevOps", description: "Docker, CI/CD, monitoring." },
  ],
  "Data Science": [
    { title: "Python & Pandas", description: "Data wrangling and exploratory analysis." },
    { title: "Statistics", description: "Hypothesis testing, distributions, inference." },
    { title: "Data Visualization", description: "Matplotlib, Seaborn, storytelling with data." },
    { title: "Machine Learning", description: "Supervised/unsupervised models." },
    { title: "SQL & Data Engineering", description: "Querying, pipelines, warehousing basics." },
    { title: "Capstone Project", description: "End-to-end analysis on a real dataset." },
  ],
  "Cybersecurity": [
    { title: "Networking Basics", description: "TCP/IP, DNS, firewalls." },
    { title: "Linux & Scripting", description: "Shell scripting, permissions, log analysis." },
    { title: "Web App Security", description: "OWASP Top 10, common vulnerabilities." },
    { title: "Ethical Hacking", description: "Penetration testing fundamentals." },
    { title: "Cryptography", description: "Encryption, hashing, certificates." },
    { title: "Security Operations", description: "SIEM, incident response basics." },
  ],
  "DevOps": [
    { title: "Linux & Shell", description: "Command line fluency, scripting." },
    { title: "Git & CI/CD", description: "Version control, pipelines." },
    { title: "Containers", description: "Docker fundamentals and best practices." },
    { title: "Orchestration", description: "Kubernetes basics." },
    { title: "Infrastructure as Code", description: "Terraform, cloud provisioning." },
    { title: "Monitoring & Observability", description: "Logging, metrics, alerting." },
  ],
};

const GENERIC_TEMPLATE = [
  { title: "Foundations", description: "Core concepts and terminology for this field." },
  { title: "Core Tools", description: "The essential tools professionals use daily." },
  { title: "Hands-on Practice", description: "Small guided exercises to build muscle memory." },
  { title: "Real Projects", description: "Apply what you've learned to portfolio-worthy work." },
  { title: "Advanced Topics", description: "Deeper, specialized knowledge in the field." },
  { title: "Job Readiness", description: "Interview prep, portfolio polish, networking." },
];

const TRACK_KEYWORDS = {
  "AI/ML": ["ai", "ml", "machine learning", "deep learning", "artificial intelligence", "pytorch", "tensorflow"],
  "Frontend": ["frontend", "front-end", "react", "ui", "css", "html", "javascript"],
  "Backend": ["backend", "back-end", "node", "express", "api", "server"],
  "Data Science": ["data science", "data analysis", "pandas", "statistics", "analytics"],
  "Cybersecurity": ["cybersecurity", "security", "hacking", "pentest"],
  "DevOps": ["devops", "docker", "kubernetes", "ci/cd", "infrastructure"],
};

function detectTrack(goal) {
  const g = goal.toLowerCase();
  for (const [track, keywords] of Object.entries(TRACK_KEYWORDS)) {
    if (keywords.some((k) => g.includes(k))) return track;
  }
  return "General";
}

function detectDoneCount(goal) {
  const g = goal.toLowerCase();
  if (/beginner|no experience|just start|never (done|coded|learned)|new to/.test(g)) return 0;
  if (/intermediate|already know|comfortable with|some experience/.test(g)) return 2;
  if (/advanced|expert|experienced/.test(g)) return 3;
  if (/know (basic|the basics)|familiar with/.test(g)) return 1;
  return 0;
}

/** Builds a 6-step roadmap using keyword-matched templates. No external calls. */
async function generateRoadmap(goal) {
  const track = detectTrack(goal);
  const template = TRACK_TEMPLATES[track] || GENERIC_TEMPLATE;
  const doneCount = Math.min(detectDoneCount(goal), template.length - 1);

  const nodes = template.map((n, i) => ({
    title: n.title,
    description: n.description,
    status: i < doneCount ? "done" : i === doneCount ? "active" : "locked",
  }));

  return { track: track === "General" ? "Personalized Path" : track, nodes };
}

const MENTOR_TOPICS = [
  {
    match: /dynamic programming|\bdp\b/,
    answer:
      "Dynamic programming is about breaking a problem into overlapping subproblems and caching results so you never recompute them. Start with memoized recursion (top-down), get it working, then convert to a tabulated (bottom-up) version once you see the pattern. Practice on classics like Fibonacci, coin change, and longest common subsequence before moving to harder problems.",
  },
  {
    match: /recursion/,
    answer:
      "Recursion works when a problem can be defined in terms of a smaller version of itself, plus a base case that stops the calls. Always write the base case first, then trust that the recursive call correctly solves the smaller problem — don't try to trace every call in your head. Draw the call tree for small inputs if you get stuck.",
  },
  {
    match: /system design/,
    answer:
      "For system design interviews: clarify requirements first (scale, read/write ratio, latency needs), then sketch a high-level architecture (client, API, database, cache), and only after that dive into specific components like sharding or queues. Interviewers care more about your reasoning and trade-offs than a 'perfect' answer.",
  },
  {
    match: /resume/,
    answer:
      "Strong resume bullets follow: action verb + what you built + measurable impact. 'Built a REST API' is weak; 'Built a REST API serving 10K+ daily requests, cutting response time by 40%' is strong. Lead every project bullet with a number if you can find one — users, requests, time saved, accuracy improved.",
  },
  {
    match: /interview/,
    answer:
      "Split your interview prep into three buckets: DSA (daily practice, spaced repetition on weak topics), projects (be ready to explain any decision on your resume in depth), and behavioral (have 4-5 STAR stories ready covering conflict, failure, leadership, and impact). Mock interviews matter more than solo practice once you're past the basics.",
  },
  {
    match: /react/,
    answer:
      "Think of React as UI = f(state). Most bugs come from either mutating state directly (always create new objects/arrays) or forgetting dependency arrays in useEffect. Once components and hooks feel natural, focus on data-fetching patterns and re-render performance (memoization, key props) rather than more syntax.",
  },
  {
    match: /project|portfolio/,
    answer:
      "Pick projects that solve a problem you've actually experienced — that authenticity shows in interviews. Aim for 2-3 polished projects over 6 shallow ones: one full-stack app, one that shows off a specific skill (AI, systems, etc.), and one that's genuinely used by someone other than you.",
  },
];

const FALLBACK_ANSWERS = [
  "Good question — try breaking it into smaller pieces and tackle the first piece today. Momentum matters more than a perfect plan.",
  "I'd start by identifying exactly what's blocking you right now, then search for that specific gap rather than re-learning the whole topic. Precision beats breadth when you're stuck.",
  "That's worth 20 focused minutes right now rather than an hour later — pick one small, concrete next step and do it before this session ends.",
];

/** Rule-based mentor: matches known topics, else returns an encouraging fallback. No external calls. */
async function askMentor(question) {
  const q = question.toLowerCase();
  const topic = MENTOR_TOPICS.find((t) => t.match.test(q));
  if (topic) return topic.answer;
  const idx = Math.abs(hashCode(question)) % FALLBACK_ANSWERS.length;
  return FALLBACK_ANSWERS[idx];
}

function hashCode(str) {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = (hash << 5) - hash + str.charCodeAt(i);
    hash |= 0;
  }
  return hash;
}

/** Rule-based resume scoring — heuristics, not an LLM call. */
async function reviewResume({ role, summary, projects, skills }) {
  let score = 40;
  const feedback = [];

  const projectLines = (projects || "").split("\n").filter(Boolean);
  const skillList = (skills || "").split(",").map((s) => s.trim()).filter(Boolean);
  const summaryWords = (summary || "").trim().split(/\s+/).filter(Boolean);
  const hasNumbers = /\d/.test(projects || "") || /\d/.test(summary || "");

  if (role && role.trim().length > 0) score += 8;
  else feedback.push("Add a clear target role at the top so recruiters know what you're applying for.");

  if (projectLines.length >= 2) score += 12;
  else feedback.push("List at least 2-3 projects — one line each isn't enough to show range.");

  if (skillList.length >= 5) score += 12;
  else feedback.push("Add more specific technical skills — aim for 5-8 relevant tools/languages.");

  if (summaryWords.length >= 15 && summaryWords.length <= 60) score += 10;
  else feedback.push("Tighten your summary to 2-3 sentences (roughly 15-60 words).");

  if (hasNumbers) score += 15;
  else feedback.push("Add measurable impact — users served, % improved, time saved — to at least one bullet.");

  score = Math.min(100, score);

  // Keep exactly 3 tips: prioritize the issues found, top up with positive notes if resume is strong.
  const positiveNotes = [
    "Your project section reads well — keep leading with impact, not just tech stack.",
    "Good skill breadth — grouping them by category (languages/frameworks/tools) can help ATS parsing further.",
    "Solid structure overall — a one-line achievement per project stands out more than task descriptions.",
  ];
  while (feedback.length < 3) feedback.push(positiveNotes[feedback.length % positiveNotes.length]);

  return { score, feedback: feedback.slice(0, 3) };
}

module.exports = { generateRoadmap, askMentor, reviewResume };
