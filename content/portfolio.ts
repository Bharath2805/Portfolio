export const profile = {
  name: "Bharath Kumar Reddy Gorla",
  title: "AI/ML Engineer",
  location: "Berlin, Germany",
  email: "bharathkumarreddy0000@gmail.com",
  github: "https://github.com/Bharath2805",
  linkedin: "https://www.linkedin.com/in/bharath-kumar-reddy-gorla",
  summary:
    "AI/ML engineer focused on practical automation — turning manual, repetitive work into reliable end-to-end systems. I work across large language models, multi-agent setups, browser automation, and backend APIs, with an emphasis on systems that actually ship and remove real hours of manual work.",
};

export type Machine = {
  slug: string;
  name: string;
  oneLiner: string;
  problem: string;
  approach: string;
  outcome: string;
  stack: string[];
  status?: "live" | "research";
};

export const machines: Machine[] = [
  {
    slug: "business-automation",
    name: "Business process automation",
    oneLiner:
      "Turned fully manual operational processes into single-trigger, end-to-end workflows.",
    problem:
      "Recurring operational work — billing, lead handling, deal and pipeline updates — was done by hand, slow and error-prone.",
    approach:
      "Designed end-to-end automations in Make.com that fire from a single trigger, with automated invoice generation and CRM automations for lead handling, deal tracking, and pipeline-stage transitions.",
    outcome:
      "Eliminated repetitive manual data entry and saved the team significant hours on recurring operations.",
    stack: ["Make.com", "REST APIs", "CRM automation", "Accounting integration"],
    status: "live",
  },
  {
    slug: "browser-automation",
    name: "Browser automation",
    oneLiner:
      "Automated repetitive web-based tasks and integrated third-party tools into order and communication flows.",
    problem:
      "Repetitive web tasks across multiple tools needed a human clicking through them every time.",
    approach:
      "Built browser automations with Skyvern and Playwright, orchestrated as agent-driven workflows, and integrated third-party tools into automated order-management and customer-communication flows.",
    outcome:
      "Removed manual web-task overhead and connected previously siloed tools into reliable automated pipelines.",
    stack: ["Skyvern", "Playwright", "Python", "Agent orchestration"],
    status: "live",
  },
  {
    slug: "ar-planning-tool",
    name: "AR product planning tool",
    oneLiner:
      "Customer-facing tool to visualize products in augmented reality on mobile and submit planning requests.",
    problem:
      "Customers couldn't picture how products would fit their space, and planning requests were collected ad hoc.",
    approach:
      "Built a mobile AR visualization tool with Vanilla JS, Google Apps Script, and Google Sheets, letting customers place products in AR and submit installation planning requests directly.",
    outcome:
      "Gave customers a self-serve way to visualize and request planning, deployed and live on the web.",
    stack: ["Vanilla JS", "Google Apps Script", "Google Sheets", "Vercel"],
    status: "live",
  },
  {
    slug: "knowledge-chatbot",
    name: "Internal knowledge chatbot",
    oneLiner:
      "Retrieval chatbot with document ingestion and intelligent product and manufacturer lookup.",
    problem:
      "Teams kept asking each other for product and reference information that lived scattered across documents.",
    approach:
      "Built a retrieval-augmented chatbot with document ingestion, background processing, and intelligent product/manufacturer lookup, with ingestion status tracking and grounded answers.",
    outcome:
      "Reduced team dependency on manual information retrieval by answering from ingested sources on demand.",
    stack: ["GPT-4o", "Retrieval (RAG)", "GCP / Firebase", "Background workers"],
    status: "live",
  },
  {
    slug: "recipe-multi-agent",
    name: "Multi-agent recipe generator",
    oneLiner:
      "Multi-agent system for recipe generation, cuisine identification, and authenticity validation.",
    problem:
      "Generating coherent, authentic recipes needed more than a single prompt — it needed coordinated reasoning steps.",
    approach:
      "Built a multi-agent system with CrewAI across multiple LLM providers, a FastAPI backend, and a Streamlit interface for input, cuisine identification, and authenticity validation. (University research collaboration.)",
    outcome:
      "Demonstrated coordinated multi-agent generation with a working backend and interface.",
    stack: ["CrewAI", "FastAPI", "Streamlit", "Multiple LLM providers"],
    status: "live",
  },
  {
    slug: "agent-platform",
    name: "AI agent & automation platform",
    oneLiner:
      "Multi-agent support, research automation, and browser-automation workflows in one platform.",
    problem:
      "Support triage, research, and web tasks each needed their own automation, but in isolation they didn't scale.",
    approach:
      "Built a multi-agent customer-support system with automated triage and specialized responses, a research-automation platform with web search, report generation and automated delivery, and browser-automation workflows with agent-based orchestration. (Independent project.)",
    outcome:
      "Showed how agent orchestration can chain triage, research, and web automation into end-to-end flows.",
    stack: ["Python", "Multi-agent orchestration", "Playwright", "Web search"],
    status: "live",
  },
  {
    slug: "health-assistant",
    name: "AI health assistant",
    oneLiner: "Interactive symptom analysis with medical-document parsing, deployed on GCP.",
    problem:
      "Making sense of symptoms and medical documents is hard without a structured, interactive tool.",
    approach:
      "Built a platform with FastAPI and React for interactive symptom analysis, integrated Google Cloud Vision for medical-document parsing, and deployed it on GCP. (Independent project.)",
    outcome:
      "Delivered an interactive assistant that parses documents and guides symptom analysis.",
    stack: ["FastAPI", "React", "Google Cloud Vision", "GCP"],
    status: "live",
  },
  {
    slug: "research-in-progress",
    name: "Research // in progress",
    oneLiner: "MSc thesis — currently in progress.",
    problem: "",
    approach: "",
    outcome: "Details coming 2026.",
    stack: [],
    status: "research",
  },
];

export const experience = [
  {
    role: "AI Automation Engineer",
    period: "2026 – Present",
    note: "Building end-to-end business automations and internal AI tooling.",
  },
  {
    role: "Research Collaboration — AI-Powered Recipe Generator",
    org: "SRH University Berlin",
    period: "Apr 2025 – Sep 2025",
    note: "Multi-agent recipe generation system with CrewAI; FastAPI + Streamlit.",
  },
  {
    role: "Machine Learning Intern",
    period: "Jan 2025 – Jun 2025",
    note: "Data preprocessing, model development, and performance optimization for real-world problems.",
  },
];

export const education = [
  {
    degree: "MSc Computer Science — Big Data & AI",
    school: "SRH University Berlin, Germany",
    period: "2024 – 2026 (expected)",
  },
  {
    degree: "BE Information Science & Engineering",
    school: "CMR Institute of Technology, Bengaluru, India",
    period: "2020 – 2024",
  },
];

export const skills = {
  Languages: ["Python", "SQL", "JavaScript"],
  "AI / ML": ["GPT-4o", "CrewAI", "PyTorch", "Scikit-learn", "Pandas", "NumPy"],
  Automation: ["Make.com", "Skyvern", "Browser automation", "Chatbot development"],
  "Backend / APIs": ["FastAPI", "Node.js", "REST APIs", "Google Cloud APIs"],
  "Cloud / Tools": ["GCP", "Vercel", "Git", "Docker", "Streamlit", "React"],
};

export const certifications = ["Data Science — Teachnook (2024)", "Agentic AI — Udemy (2025)"];

export const languages = ["English (Fluent)", "Telugu (Native)", "Hindi (Basic)", "German (A2.2)"];
