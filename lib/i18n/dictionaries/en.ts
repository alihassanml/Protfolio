import type { Category } from "@/lib/projects";

/**
 * English copy, the source every translation is checked against: the other
 * dictionaries are typed as `Dictionary`, so a missing or extra key is a
 * type error. Strings may contain {placeholders}, filled with `fill()`.
 * Rich sentences are arrays of parts; `strong` parts render in full white.
 */
const en = {
  meta: {
    /** The name as written in this language (Arabic uses Arabic script). */
    name: "Ali Hassan",
    siteTitle: "Ali Hassan, AI Engineer & Data Scientist | alihassanml",
    titleTemplate: "%s | Ali Hassan, AI Engineer",
    shareTitle: "Ali Hassan, AI Engineer & Data Scientist",
    summary:
      "Ali Hassan is an AI Engineer in Lahore, Pakistan, building agentic AI systems, AI voice agents, RAG pipelines and computer vision models that run in production.",
    ogAlt:
      "Ali Hassan, AI Engineer and Data Scientist. Agentic AI, voice agents, RAG and computer vision systems.",
    role: "AI Engineer",
    fullRole: "AI Engineer & Data Scientist",
    location: "Lahore, Punjab, Pakistan",
    keywords: [
      "Ali Hassan",
      "alihassanml",
      "Ali Hassan AI Engineer",
      "Ali Hassan Agentic AI Engineer",
      "Ali Hassan Machine Learning Engineer",
      "Ali Hassan Data Scientist",
      "Ali Hassan Lahore",
      "Ali Hassan Pakistan",
      "AI Engineer Lahore",
      "AI Engineer Pakistan",
      "agentic AI developer",
      "AI agents developer",
      "multi-agent systems engineer",
      "AI voice agent developer",
      "generative AI engineer",
      "LLM engineer",
      "RAG developer",
      "LangChain LangGraph developer",
      "AI automation engineer",
      "n8n automation developer",
      "computer vision engineer",
      "YOLO object detection developer",
      "NLP engineer",
      "MLOps engineer",
      "full stack AI developer",
      "hire AI engineer",
      "freelance machine learning engineer",
    ],
  },

  common: {
    skip: "Skip to content",
    menu: "Menu",
    close: "Close",
    primaryNav: "Primary",
    language: "Language",
    changeLanguage: "Change language",
    footerLine: "AI Engineer in Lahore, Punjab, Pakistan",
  },

  nav: {
    home: "Home",
    work: "Work",
    projects: "Projects",
    services: "Services",
    about: "About",
    contact: "Contact",
  },

  contactRoutes: {
    email: "Email me",
    whatsapp: "WhatsApp",
    whatsappDetail: "Chat directly",
    call: "Book a call",
    callDetail: "30 minutes, free",
  },

  floating: {
    whatsapp: "Chat with Ali Hassan on WhatsApp",
    email: "Email Ali Hassan in Gmail at {email}",
  },

  messages: {
    whatsappGreeting: "Hi Ali, I found your portfolio and would like to talk about a project.",
    emailSubject: "Project enquiry via {site}",
  },

  hero: {
    before: "I build AI that",
    words: ["sees", "listens", "decides"],
    joins: [", ", " and ", "."],
    lead: "Computer vision models trained on real footage, voice agents that answer inside a single turn, and multi-agent systems that hand work between specialists. Built, deployed and left running in production.",
    seeWork: "See the work",
    startProject: "Start a project",
  },

  phynxa: {
    label: "My main project.",
    body: "AI voice and WhatsApp agents for businesses: the agent picks up every call, books the appointment, and writes the conversation into the CRM, in seven languages including English, Arabic and Urdu.",
    video:
      "Phynxa product film: an AI agent answering a dental clinic's phone call, booking the appointment and syncing the record to the CRM",
    visit: "Visit phynxa.com",
    facts: [
      { title: "Every call answered", body: "Day, night and weekends. Appointments go straight into the calendar." },
      { title: "WhatsApp, on your number", body: "The same agent replies to text and voice notes on the business's own line." },
      { title: "Written up in the CRM", body: "Each call becomes a record: intent, outcome and the next step." },
    ],
  },

  story: {
    heading: "Three things I build, running live below.",
    chapters: [
      {
        title: "Models that see.",
        body: "YOLOv11 detectors trained on custom footage, then wrapped in a streaming service the camera can actually feed. Emotion, sign language, workplace safety, theft, retrofitted onto CCTV that already exists.",
        notes: ["31 stars", "26 stars", "40 classes"],
      },
      {
        title: "Agents that listen.",
        body: "Voice assistants that transcribe, reason, call a tool and answer inside one conversational turn, tuned for latency so the caller never waits in silence.",
        notes: ["live product", "real-time turns", "long-term memory"],
      },
      {
        title: "Systems that decide.",
        body: "Multi-agent pipelines where a planner hands work to specialists with real tools, retrieval over private documents and knowledge graphs, and a cost budget that survives production traffic.",
        notes: ["multi-agent", "agent hand-off", "Neo4j"],
      },
    ],
    demoLabels: [
      "Animated object detection: boxes and confidence scores tracking people and objects in a camera frame",
      "Animated voice agent turn: a caller asks to move a booking, a calendar tool runs, and the agent confirms",
      "Animated multi-agent graph: a question passes from planner to research, analysis and writer agents",
    ],
  },

  home: {
    description:
      "Ali Hassan (alihassanml) is an AI Engineer in Lahore, Pakistan, building agentic AI systems, voice agents, RAG pipelines and computer vision models.",
    workHeading: "Selected work",
    allProjects: "All {n} projects",
    recordLabel: "Track record",
    record: [
      { text: "{repos} public repositories", strong: true },
      { text: " and ", strong: false },
      { text: "{stars} stars", strong: true },
      { text: " on GitHub, ", strong: false },
      { text: "40+ AI systems", strong: true },
      { text: " shipped and ", strong: false },
      { text: "12+", strong: true },
      { text: " delivered for clients through Upwork.", strong: false },
    ],
    processHeading: "How a project runs",
    process: [
      { title: "Scope call", body: "Thirty minutes on the problem, the data you hold, and what success is measured against." },
      { title: "Proposal", body: "A written approach with milestones and a fixed timeline before any work begins." },
      { title: "Build", body: "Weekly demos on your real data, so corrections land in week two, not at handover." },
      { title: "Handover", body: "Code, weights, docs and a running deployment in your own accounts." },
    ],
  },

  closing: {
    title: "Have a model that has to work in production?",
    lead: "Send the problem, the data you have and the deadline. You will get a straight answer about whether AI is the right tool for it, usually the same day.",
  },

  projectsPage: {
    title: "AI & Machine Learning Projects",
    shareTitle: "AI & Machine Learning Projects by Ali Hassan",
    description:
      "AI projects by Ali Hassan (alihassanml): the Phynxa voice agents, agentic AI, RAG pipelines and YOLOv11 computer vision models, with the open-source code on GitHub.",
    heading: "Everything I have built.",
    introBefore:
      "Computer vision, voice, language and agentic systems: trained models, deployed services and the code behind both. Phynxa first, then {open} open-source projects selected from {repos} public repositories on ",
    introLink: "GitHub",
    introAfter: ".",
    indexLabel: "Project index",
    filterLabel: "Filter projects by focus area",
    all: "All",
    showing: "Showing {shown} of {total} projects.",
    listName: "AI and machine learning projects by Ali Hassan",
    closingTitle: "Close to something you need built?",
  },

  categories: {
    "Computer Vision": "Computer Vision",
    "Agents & LLMs": "Agents & LLMs",
    "RAG & NLP": "RAG & NLP",
    "MLOps & Data": "MLOps & Data",
    "Applied Products": "Applied Products",
  } as Record<Category, string>,

  /** Per-project overrides by slug. English reads lib/projects.ts directly. */
  projects: {} as Record<string, { title?: string; blurb: string }>,

  services: {
    title: "AI Engineering Services",
    shareTitle: "AI Engineering Services | Ali Hassan",
    description:
      "Hire Ali Hassan (alihassanml), an AI Engineer in Lahore, Pakistan, for agentic AI, voice agents, RAG, computer vision and MLOps. Freelance and contract.",
    heading: "AI engineering that ends in a deployed system.",
    intro:
      "My work starts where the research paper stops: a model trained on your real data, wrapped in a service, running where your users are. I work from {location} with teams anywhere.",
    sectionLabel: "Services",
    youGet: "You get:",
    items: [
      {
        title: "Agentic AI & multi-agent systems",
        body: "Agents that use tools, call your APIs and pass work between each other, rather than one prompt trying to do everything. Includes MCP servers and the evaluation you need to know an agent is behaving.",
        deliverables: "Agent architecture, LangGraph orchestration, tool integrations, evaluation harness, cost and latency budget.",
      },
      {
        title: "Voice AI agents",
        body: "Voice assistants that listen, reason and answer inside a single turn, with tool calls mid-conversation. For support lines, booking flows and hands-free interfaces.",
        deliverables: "Realtime speech pipeline, agent logic, telephony or web integration, call transcripts.",
      },
      {
        title: "RAG & document intelligence",
        body: "Private corpora made answerable (contracts, tickets, manuals, research) with retrieval that is measured rather than assumed, including knowledge graphs and federated setups where data cannot move.",
        deliverables: "Ingestion pipeline, vector or graph store, retrieval evaluation, answer API.",
      },
      {
        title: "Computer vision systems",
        body: "Detection and classification models trained on your own footage, in pipelines that read live video without falling behind: RTSP streams, edge devices or recorded archives.",
        deliverables: "Labelling strategy, trained weights, evaluation report, FastAPI inference service.",
      },
      {
        title: "MLOps & deployment",
        body: "Training and inference containerised, every experiment tracked, and the CI/CD and monitoring that let the next version ship without a rewrite.",
        deliverables: "Docker images, AWS deployment, CI/CD, DVC and MLflow tracking, monitoring.",
      },
      {
        title: "AI product engineering",
        body: "The application around the model, front to back, so you ship one product instead of coordinating three contractors.",
        deliverables: "Next.js front end, FastAPI backend, PostgreSQL, auth, dashboards, hosting.",
      },
    ],
    formatsHeading: "Three ways to work together",
    formats: [
      { name: "Project", body: "A defined build with an agreed scope, a fixed price and a delivery date." },
      { name: "Retainer", body: "A recurring block of time for teams with models running: retraining, new capability, fixes." },
      { name: "Consulting", body: "A short engagement to review an architecture and choose between approaches." },
    ],
    areaServed: "Worldwide",
    closingTitle: "Tell me what you are trying to build.",
  },

  about: {
    title: "About Ali Hassan | AI Engineer & Data Scientist in Lahore",
    description:
      "Ali Hassan (alihassanml) is an AI Engineer and Data Scientist in Lahore, Pakistan, building agentic AI, voice agents, RAG and computer vision systems.",
    heading: "An AI engineer who ships past the notebook.",
    bioLabel: "Biography",
    p1Lead: "I'm Ali Hassan, an AI Engineer and Data Scientist in Lahore.",
    p1Rest:
      "Most of my week goes into agentic systems: agents that hold tools, hand work to each other and stay inside a latency budget. Right now that includes voice agents, where the model has to listen, reason and answer inside a single turn.",
    p2: "The public record is {repos} repositories and {stars} stars on GitHub, spanning multi-agent systems on LangGraph, Pydantic AI and MCP; retrieval, including federated and knowledge-graph RAG; YOLOv11 computer vision; automation through n8n; and the MLOps that keeps it honest.",
    p3Before: "The most-starred pieces are ",
    p3After:
      ". I write mostly Python, plus TypeScript when an AI product needs a front end people will use. What I hand over is a running system.",
    listSep: ", ",
    listLast: " and ",
    facts: {
      basedIn: "Based in",
      github: "GitHub",
      githubDetail: "{handle} · {repos} repositories · {stars} stars",
      focus: "Focus",
      focusDetail: "Agents, voice AI, RAG, computer vision",
      clients: "Clients via",
    },
    principlesHeading: "Four rules that decide what I build and what I refuse to.",
    principles: [
      { title: "It ships or it isn't finished.", body: "A model that only runs in a notebook hasn't been built yet. I take the work to an endpoint, a container and real traffic." },
      { title: "Measure it, don't claim it.", body: "Tracked experiments, versioned data, a result you can reproduce from the repository. If a number can't be checked, it doesn't get said." },
      { title: "Keep the data where it belongs.", body: "Local models through Ollama, on-premise inference and federated setups exist for a reason. When the data can't leave, the model comes to it." },
      { title: "The smallest model that works.", body: "The useful question is rarely which model is biggest. It's which one runs at the latency and cost the system actually has." },
    ],
    stackHeading: "Stack",
    stack: [
      { discipline: "Agentic AI", tools: "LangGraph, Pydantic AI, MCP, multi-agent systems, voice agents, n8n" },
      { discipline: "LLMs", tools: "OpenAI, Claude, Gemini, Hugging Face, Ollama, Groq, DeepSeek, LangChain" },
      { discipline: "RAG & NLP", tools: "Vector databases, Neo4j knowledge graphs, Transformers, federated learning" },
      { discipline: "Computer vision", tools: "YOLOv11, Ultralytics, OpenCV, MediaPipe, CNNs, Vision Transformers" },
      { discipline: "Machine learning", tools: "PyTorch, TensorFlow, Scikit-learn, Pandas, NumPy" },
      { discipline: "MLOps & cloud", tools: "Docker, AWS, DVC, MLflow, CI/CD, PostgreSQL" },
      { discipline: "Full stack", tools: "Next.js, React, TypeScript, FastAPI, Tailwind CSS, Flask, Django" },
    ],
    closingTitle: "If it has to run, not just demo, let's talk.",
  },

  contact: {
    title: "Contact",
    shareTitle: "Contact Ali Hassan, AI Engineer",
    description:
      "Get in touch with Ali Hassan (alihassanml), an AI Engineer in Lahore, Pakistan, about agentic AI, voice agents, RAG or computer vision work.",
    heading: "Start a project.",
    lead: "Tell me the problem, the data you already have and your timeline. I read every message and reply within a day.",
    basedIn: "Based in {location}",
    form: {
      name: "Name",
      namePlaceholder: "Your name",
      email: "Email",
      emailPlaceholder: "you@company.com",
      projectType: "Project type",
      /** Labels for the fixed English option values in ContactForm. */
      projectTypes: [
        "Agents or LLMs",
        "Voice AI",
        "RAG or document AI",
        "Computer vision",
        "MLOps or deployment",
        "AI product build",
        "Something else",
      ],
      message: "Message",
      messagePlaceholder: "What are you building, what data do you have, and when does it need to ship?",
      send: "Send message",
      sending: "Sending…",
      successTitle: "Message received.",
      successBody: "Thanks for getting in touch. Ali Hassan will reply within a day, usually the same one.",
      networkError:
        "The message could not be sent. Check your connection and try again, or email {email} directly.",
      serviceError:
        "The form service could not deliver the message{reason}. Please email {email} directly; it reaches the same inbox.",
    },
  },

  notFound: {
    metaTitle: "Page not found",
    heading: "Nothing found in this frame.",
    body: "This page doesn't exist. The link may be old or mistyped.",
    home: "Back to home",
    projects: "See all projects",
  },
};

export type Dictionary = typeof en;
export default en;
