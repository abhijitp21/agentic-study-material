import { useState } from "react";

const phases = [
  {
    id: 1,
    label: "PHASE 1",
    title: "Foundations",
    days: "Days 1–4",
    color: "#00C9A7",
    bg: "#00C9A71A",
    description: "Ground yourself in LLM internals, agent theory, and the Perceive→Reason→Act loop.",
    icon: "⬡",
  },
  {
    id: 2,
    label: "PHASE 2",
    title: "Tooling & Memory",
    days: "Days 5–9",
    color: "#4F8EF7",
    bg: "#4F8EF71A",
    description: "Build tool-using agents with short/long-term memory and RAG pipelines.",
    icon: "⬡",
  },
  {
    id: 3,
    label: "PHASE 3",
    title: "Orchestration",
    days: "Days 10–14",
    color: "#C084FC",
    bg: "#C084FC1A",
    description: "Master LangGraph stateful graphs, checkpointing, and multi-agent coordination.",
    icon: "⬡",
  },
  {
    id: 4,
    label: "PHASE 4",
    title: "MCP & Integration",
    days: "Days 15–17",
    color: "#F59E0B",
    bg: "#F59E0B1A",
    description: "Connect agents to the world via Model Context Protocol servers and external APIs.",
    icon: "⬡",
  },
  {
    id: 5,
    label: "PHASE 5",
    title: "Production & Capstone",
    days: "Days 18–20",
    color: "#F43F5E",
    bg: "#F43F5E1A",
    description: "Evaluation, observability, deployment, and a full capstone multi-agent system.",
    icon: "⬡",
  },
];

const days = [
  // PHASE 1
  {
    day: 1, phase: 1,
    title: "Why Agentic AI? The Paradigm Shift",
    platform: "Pluralsight",
    course: "Generative AI Foundations: Agentic AI",
    url: "https://www.pluralsight.com/courses/agentic-ai-generative-foundations",
    duration: "21 min",
    level: "Beginner",
    context: "Traditional LLMs answer prompts once and stop. Agentic AI adds a perception–reasoning–action loop: the model decides what tool to call next, interprets the result, and iterates. This session reframes your mental model before any code is written.",
    keyTopics: ["Agent vs. chatbot distinction", "Perceive→Reason→Act loop", "Business value drivers", "Taxonomy: reflex, goal-based, utility, learning agents"],
    devTask: {
      title: "Hello Agent Sketch",
      description: "Write a Python script (~40 lines) that manually simulates the ReAct loop: prompt → reasoning string → action string → observation → loop. Use only the OpenAI SDK—no framework.",
      tags: ["Python", "OpenAI SDK", "ReAct pattern"],
    },
  },
  {
    day: 2, phase: 1,
    title: "Agentic AI for Developers — Core Principles",
    platform: "Pluralsight",
    course: "Agentic AI for Developers",
    url: "https://www.pluralsight.com/courses/agentic-ai-developers",
    duration: "~45 min",
    level: "Intermediate",
    context: "Zooms into the software engineering view: how agents differ from classical ML pipelines, how LLMs serve as reasoning engines, and how memory + external APIs combine. Covers the full software development lifecycle lens.",
    keyTopics: ["LLM-as-reasoning-engine", "Tool calling mechanics", "Agent lifecycle in code", "Prototype → evaluate → deploy pipeline"],
    devTask: {
      title: "Function-Calling Weather Agent",
      description: "Extend Day 1 script to use OpenAI function calling. Define a `get_weather(city)` tool, have the model pick it, call a real weather API (OpenWeatherMap free tier), feed back the result, and produce a final answer.",
      tags: ["OpenAI function calling", "REST API integration", "Tool loop"],
    },
  },
  {
    day: 3, phase: 1,
    title: "Introduction to Developing AI Agents",
    platform: "Pluralsight",
    course: "Introduction to Developing AI Agents",
    url: "https://www.pluralsight.com/courses/introduction-developing-ai-agents",
    duration: "~1 hr",
    level: "Intermediate",
    context: "Formalizes agent architecture types and memory categories. Explores how planning strategies (BFS-style vs. ReAct vs. Reflexion) affect reliability. Critical groundwork before picking any framework.",
    keyTopics: ["Agent architecture taxonomy", "Memory types: ephemeral, episodic, semantic, procedural", "Planning: zero-shot vs. multi-step", "ReAct vs. Reflexion patterns"],
    devTask: {
      title: "Memory-Aware Calculator Agent",
      description: "Add a simple in-memory conversation buffer to your Day 2 agent so it remembers the last 5 exchanges. Test multi-turn math questions that require earlier context (e.g., 'Now double that'). Log memory state at each step.",
      tags: ["Conversation memory", "Multi-turn context", "State management"],
    },
  },
  {
    day: 4, phase: 1,
    title: "Agentic AI in Industry — Use-Case Survey",
    platform: "Pluralsight",
    course: "Agentic AI in Industry (Learning Path)",
    url: "https://www.pluralsight.com/paths/agentic-ai-in-industry",
    duration: "~2 hr (path)",
    level: "Beginner",
    context: "Tours Finance, E-commerce, Logistics, Cybersecurity, Manufacturing, and Healthcare scenarios. Crucial for senior engineers to connect technical capability to business context — directly relevant to your platform/DevOps and fintech interview angles.",
    keyTopics: ["Vertical agent patterns", "Autonomous workflow automation", "ROI framing for leadership", "Risk and compliance guard-rails by industry"],
    devTask: {
      title: "Domain Mapping Document",
      description: "Write a 1-page markdown doc mapping 3 agentic patterns you already see in your platform engineering work (CI/CD failure diagnosis, PR auto-triage, etc.) to the industry archetypes covered today. This doubles as interview story material.",
      tags: ["Architecture thinking", "Domain analysis", "Interview prep"],
    },
  },

  // PHASE 2
  {
    day: 5, phase: 2,
    title: "LangChain Fundamentals — Chains & Tools",
    platform: "Pluralsight",
    course: "LangChain LangGraph Agentic AI (Blog/Guide + Pluralsight LangChain courses)",
    url: "https://www.pluralsight.com/resources/blog/ai-and-data/langchain-langgraph-agentic-ai-guide",
    duration: "~1.5 hr",
    level: "Intermediate",
    context: "LangChain abstracts tool registration, prompt templating, output parsers, and chain composition. Understanding its primitives is a prerequisite for LangGraph since LangGraph nodes execute LangChain runnables.",
    keyTopics: ["ChatModel + PromptTemplate + OutputParser chain", "Tool registration & binding", "LCEL (LangChain Expression Language)", "ConversationBufferMemory vs. ConversationSummaryMemory"],
    devTask: {
      title: "Document Q&A Chain",
      description: "Build a LangChain chain that: (1) loads a local PDF/text file, (2) splits into chunks, (3) stores embeddings in an in-memory vector store (Chroma), (4) answers questions with source citation. Use OpenAI embeddings or a free HuggingFace model.",
      tags: ["LangChain", "LCEL", "Embeddings", "Chroma"],
    },
  },
  {
    day: 6, phase: 2,
    title: "RAG Deep Dive — Retrieval-Augmented Generation",
    platform: "Pluralsight",
    course: "Integrating Agentic AI for Developers (RAG module)",
    url: "https://www.pluralsight.com/paths/integrating-agentic-ai-for-developers",
    duration: "~1 hr",
    level: "Intermediate",
    context: "RAG grounds LLM answers in real data, preventing hallucination in production. In your chatbot backend, the Confluence MCP node essentially performs RAG. Understanding naive vs. advanced RAG patterns lets you reason about retrieval quality and latency trade-offs.",
    keyTopics: ["Chunking strategies & overlap", "Semantic vs. keyword retrieval", "Hybrid search (BM25 + dense)", "Re-ranking and MMR (Maximal Marginal Relevance)"],
    devTask: {
      title: "Agentic RAG with Query Routing",
      description: "Upgrade Day 5: add a router that decides whether the question needs retrieval (RAG) or can be answered directly (LLM-only). Use a simple LLM classifier prompt. Log the routing decision. This mirrors the intent-routing node in your LangGraph chatbot.",
      tags: ["RAG", "Query routing", "LangChain", "Production pattern"],
    },
  },
  {
    day: 7, phase: 2,
    title: "Vector Databases & Semantic Search",
    platform: "Pluralsight",
    course: "Vector Databases: Building a Local LangChain Store in Python",
    url: "https://www.pluralsight.com/resources/blog/ai-and-data/langchain-langgraph-agentic-ai-guide",
    duration: "~1 hr",
    level: "Intermediate",
    context: "Vector DBs are the persistent memory substrate for agents. Whether it's your MongoDB Atlas Vector Search or Chroma, the index design (dimensions, metric, HNSW params) directly affects retrieval latency and accuracy at scale.",
    keyTopics: ["Vector index types: flat, IVF, HNSW", "Similarity metrics: cosine, L2, dot product", "MongoDB Atlas Vector Search vs. Chroma vs. Pinecone", "Metadata filtering on top of semantic search"],
    devTask: {
      title: "Persistent Knowledge Store",
      description: "Replace the in-memory Chroma store with a persistent one that survives process restarts. Ingest your TruckingService README + any architecture docs. Run 5 realistic queries and evaluate relevance. Note the latency difference between first load and warm cache.",
      tags: ["Chroma persistent", "MongoDB Atlas Vector", "Embedding evaluation"],
    },
  },
  {
    day: 8, phase: 2,
    title: "Agent Memory Architectures",
    platform: "LinkedIn Learning",
    course: "Model Context Protocol (MCP): Hands-On with Agentic AI",
    url: "https://github.com/LinkedInLearning/model-context-protocol-mcp-hands-on-with-agentic-ai-2034200",
    duration: "~1 hr",
    level: "Intermediate",
    context: "Memory is what separates a stateful agent from a stateless chatbot. Four memory types interact: working memory (context window), episodic (conversation history), semantic (vector store), and procedural (tool definitions). This day unifies the concepts into a coherent design.",
    keyTopics: ["Four-memory taxonomy in code", "Context window budget management", "Summarization as compression strategy", "Memory read/write as tool calls"],
    devTask: {
      title: "Tiered Memory Agent",
      description: "Build an agent with three memory tiers: (1) last 5 messages in context, (2) summarized older turns in a summary buffer, (3) key facts written to a SQLite 'episodic store'. Let the agent read from all three when forming a response.",
      tags: ["Memory management", "SQLite", "Context optimization"],
    },
  },
  {
    day: 9, phase: 2,
    title: "Tool Design — Custom Tools & Guardrails",
    platform: "Pluralsight",
    course: "Integrating Agentic AI for Developers (Tools module)",
    url: "https://www.pluralsight.com/paths/integrating-agentic-ai-for-developers",
    duration: "~1 hr",
    level: "Intermediate",
    context: "Tool design is an API design problem: clear name, description, and JSON schema are the agent's entire interface contract. Poor tool descriptions cause ~40% of tool-call failures. Guardrails prevent agents from invoking destructive operations without human approval.",
    keyTopics: ["Tool schema best practices", "Structured output with Pydantic", "Input validation before execution", "Retry logic on tool failure", "Human-in-the-loop confirmation patterns"],
    devTask: {
      title: "Safe File Operations Toolkit",
      description: "Create 3 tools: read_file, list_directory, and write_file. The write_file tool must: (1) validate the path is within a sandbox dir, (2) estimate the action in natural language and wait for explicit 'y' confirmation before writing. Wrap each with error handling.",
      tags: ["Tool design", "Pydantic", "Guardrails", "Human-in-loop"],
    },
  },

  // PHASE 3
  {
    day: 10, phase: 3,
    title: "LangGraph Fundamentals — Graphs & State",
    platform: "Pluralsight",
    course: "Agentic AI with LangGraph",
    url: "https://www.pluralsight.com/courses/agentic-ai-langgraph",
    duration: "~45 min",
    level: "Intermediate",
    context: "LangGraph models agent logic as a directed graph: nodes are LLM calls or tool invocations, edges encode control flow (conditional or fixed). State is a typed dict that flows through every node. This deterministic structure is why you chose LangGraph over CrewAI for your chatbot backend — you can reason about every transition.",
    keyTopics: ["StateGraph vs. MessageGraph", "TypedDict state schema", "Conditional edges with routing functions", "Compiled graph execution model"],
    devTask: {
      title: "Two-Node Research Graph",
      description: "Build a LangGraph graph with 3 nodes: (1) planner — decomposes user question into sub-questions, (2) researcher — uses Tavily or SerpAPI for each sub-question, (3) synthesizer — combines results. Use conditional edge: if answer confidence > threshold, go to synthesizer; else loop researcher.",
      tags: ["LangGraph", "StateGraph", "Conditional routing"],
    },
  },
  {
    day: 11, phase: 3,
    title: "LangGraph Checkpointing & Human-in-the-Loop",
    platform: "Pluralsight",
    course: "Agentic AI with LangGraph (continued)",
    url: "https://www.pluralsight.com/courses/agentic-ai-langgraph",
    duration: "~45 min + self-study",
    level: "Intermediate",
    context: "Checkpointing serializes graph state to a database after every node, enabling pause/resume, human review gates, and fault tolerance. In production CI/CD agents, checkpointing lets an operator inspect and approve a proposed code change before it's applied — exactly the pattern in your chatbot's auto-PR generation node.",
    keyTopics: ["MemorySaver vs. SqliteSaver vs. PostgresSaver", "Interrupt_before / interrupt_after patterns", "Graph state replay from checkpoint", "Branching and time-travel debugging"],
    devTask: {
      title: "Approval-Gated Deployment Agent",
      description: "Simulate a deployment pipeline as a LangGraph graph: analyze → plan → INTERRUPT for human approval → apply → verify. Use SqliteSaver as checkpointer. After interrupting, print state, prompt for 'approve/reject', then resume or reroute based on input.",
      tags: ["LangGraph checkpointing", "SqliteSaver", "Human approval gate"],
    },
  },
  {
    day: 12, phase: 3,
    title: "Multi-Agent Coordination Patterns",
    platform: "Pluralsight",
    course: "Integrating Agentic AI for Developers (Multi-agent module)",
    url: "https://www.pluralsight.com/paths/integrating-agentic-ai-for-developers",
    duration: "~1 hr",
    level: "Advanced",
    context: "Multi-agent systems parallelize work and enforce specialization. Three topologies matter: Supervisor (one orchestrator delegates), Hierarchical (nested supervisors), and Peer (agents communicate laterally). Your LangGraph chatbot backend is a supervisor topology with specialized sub-agents.",
    keyTopics: ["Supervisor vs. swarm topology", "Agent handoff protocol (LangGraph handoff)", "Shared vs. isolated state", "Parallelism with Send API", "Message passing between agents"],
    devTask: {
      title: "Supervisor + Two Specialists",
      description: "Build a supervisor agent that routes incoming queries to either a CodeAgent (handles code review questions, uses a Python linting tool) or a DocumentationAgent (searches your vector store). The supervisor should synthesize both responses when both are relevant.",
      tags: ["Multi-agent", "Supervisor pattern", "LangGraph", "Handoff"],
    },
  },
  {
    day: 13, phase: 3,
    title: "ReAct, Reflexion & Self-Improving Agents",
    platform: "LinkedIn Learning",
    course: "AI Agents in Practice: ReAct and Planning Patterns",
    url: "https://www.linkedin.com/learning/",
    duration: "~1 hr",
    level: "Advanced",
    context: "ReAct interleaves reasoning traces with actions, making the agent's thought process visible and debuggable. Reflexion adds a self-critique loop: after task completion, the agent reflects on failure modes and writes updated instructions to its own memory — a key pattern for agents that improve over time without retraining.",
    keyTopics: ["ReAct: Thought / Action / Observation format", "Reflexion: evaluate → reflect → retry", "Scratchpad prompting", "Failure detection heuristics", "Trace logging for debugging"],
    devTask: {
      title: "Reflexion-Enabled Bug Fixer",
      description: "Build an agent that attempts to fix a broken Python function. On test failure, the agent writes a 'reflection' (what went wrong and why) to its memory, then tries again — up to 3 attempts. Compare solution quality with and without reflection. Log all traces.",
      tags: ["Reflexion", "ReAct", "Self-critique", "Code repair agent"],
    },
  },
  {
    day: 14, phase: 3,
    title: "Agentic Patterns in CI/CD & DevOps",
    platform: "Pluralsight",
    course: "Agentic AI for Developers (DevOps focus)",
    url: "https://www.pluralsight.com/courses/agentic-ai-developers",
    duration: "~1 hr",
    level: "Advanced",
    context: "Connects your existing platform engineering expertise to agentic patterns. Pipeline failure diagnosis, flaky test detection, and deployment risk scoring map directly to the 7 agentic use-cases you ideated on in March 2026 — this session gives them a production-grade LangGraph implementation path.",
    keyTopics: ["GitHub Actions event payloads as agent inputs", "Failure classification agent", "PR description generation from diff", "MongoDB event store as agent memory backend"],
    devTask: {
      title: "CI Failure Diagnosis Agent",
      description: "Create a LangGraph agent that takes a GitHub Actions workflow failure payload (JSON), classifies the failure type (test, build, lint, infra), retrieves similar past failures from a MongoDB collection, and outputs a structured diagnosis with suggested fix. Map this directly to your pipeline health use-case.",
      tags: ["GitHub Actions", "MongoDB", "LangGraph", "DevOps agent"],
    },
  },

  // PHASE 4
  {
    day: 15, phase: 4,
    title: "Model Context Protocol — Architecture",
    platform: "LinkedIn Learning",
    course: "Model Context Protocol (MCP): Hands-On with Agentic AI",
    url: "https://www.linkedin.com/learning/model-context-protocol-mcp-hands-on-with-agentic-ai",
    duration: "~1.5 hr",
    level: "Intermediate",
    context: "MCP standardizes how LLMs connect to data and tools — analogous to what HTTP did for web services. Three primitives: Resources (data), Tools (actions), Prompts (instruction templates). You've already used Atlassian MCP (Confluence) and MongoDB MCP in your chatbot backend; today you understand the protocol internals.",
    keyTopics: ["MCP spec: resources, tools, prompts", "SSE vs. stdio transport", "MCP Inspector for debugging", "Claude Desktop & Cursor MCP integration", "Server lifecycle: initialize → list → call"],
    devTask: {
      title: "Build Your First MCP Server",
      description: "Using the LinkedIn Learning repo as reference, build a Python MCP server that exposes: (1) a 'list_kafka_topics' tool that reads from a local config, (2) a 'get_topic_schema' resource. Test it in MCP Inspector. This is the foundation for a future Kafka-ops MCP server.",
      tags: ["MCP", "Python", "SSE transport", "MCP Inspector"],
    },
  },
  {
    day: 16, phase: 4,
    title: "MCP Advanced — Building Production MCP Servers",
    platform: "LinkedIn Learning",
    course: "Model Context Protocol (MCP): Hands-On with Agentic AI (continued)",
    url: "https://github.com/LinkedInLearning/model-context-protocol-mcp-hands-on-with-agentic-ai-2034200",
    duration: "~1.5 hr + coding",
    level: "Advanced",
    context: "Production MCP servers need auth, error propagation, pagination for large resources, and structured prompt templates. TypeScript MCP servers are preferred for Node-adjacent stacks; Python for data-heavy backends. Your existing Atlassian MCP integration uses SSE transport — today you learn to extend it.",
    keyTopics: ["OAuth & API key auth in MCP", "Paginated resource listing", "Error types and MCP error codes", "TypeScript MCP server skeleton", "Wiring MCP server into LangGraph as a tool"],
    devTask: {
      title: "Confluence MCP → LangGraph Integration",
      description: "Wire your existing Atlassian MCP server into a LangGraph node. The node should: (1) call the MCP 'search_pages' tool with the user's query, (2) extract the top-3 page contents via 'get_page' resource, (3) summarize and return to the supervisor. This is your chatbot's knowledge retrieval node.",
      tags: ["MCP", "LangGraph", "Atlassian", "Production integration"],
    },
  },
  {
    day: 17, phase: 4,
    title: "MongoDB MCP & Data-Backed Agents",
    platform: "LinkedIn Learning + self-study",
    course: "MCP Hands-On + MongoDB Atlas Vector Search docs",
    url: "https://github.com/LinkedInLearning/model-context-protocol-mcp-hands-on-with-agentic-ai-2034200",
    duration: "~1.5 hr + coding",
    level: "Advanced",
    context: "MongoDB's Atlas Vector Search + MCP server combines document retrieval with semantic search — enabling agents to query structured (BSON) and unstructured (vector) data in a single tool call. This underpins your order lookup and knowledge retrieval nodes.",
    keyTopics: ["MongoDB MCP server setup", "Atlas Vector Search index config", "Hybrid queries: filter + semantic", "Aggregation pipeline as MCP tool", "Change streams as real-time agent triggers"],
    devTask: {
      title: "Order Lookup Agent Node",
      description: "Build the MongoDB-backed order lookup node for your chatbot: takes an order ID or partial description, queries MongoDB via the MCP 'find_order' tool, and returns structured order details. Add a fallback to semantic search (Atlas Vector) if exact match fails.",
      tags: ["MongoDB MCP", "Atlas Vector Search", "LangGraph node", "Hybrid retrieval"],
    },
  },

  // PHASE 5
  {
    day: 18, phase: 5,
    title: "Agent Evaluation & Observability",
    platform: "Pluralsight",
    course: "Integrating Agentic AI for Developers (Evaluation module)",
    url: "https://www.pluralsight.com/paths/integrating-agentic-ai-for-developers",
    duration: "~1 hr",
    level: "Advanced",
    context: "Agents are non-deterministic, so traditional unit tests are insufficient. Evaluation combines: trajectory correctness (did the agent take the right steps?), final answer quality (LLM-as-judge), and tool call accuracy. Observability via LangSmith traces every node execution, token spend, and latency.",
    keyTopics: ["LangSmith trace integration", "LLM-as-judge evaluation", "Trajectory vs. outcome metrics", "Latency profiling per node", "Token budget monitoring", "Regression test harness for agents"],
    devTask: {
      title: "Eval Harness for Your Chatbot",
      description: "Write a pytest suite that: (1) runs 10 predefined queries through your LangGraph graph, (2) evaluates each answer with an LLM judge prompt (correct / partially correct / incorrect), (3) asserts that tool call sequences match expected patterns, (4) reports node-level latency. Integrate with LangSmith if you have API access.",
      tags: ["LangSmith", "Pytest", "LLM-as-judge", "Agent evaluation"],
    },
  },
  {
    day: 19, phase: 5,
    title: "Production Deployment — Safety, Scaling & Cost",
    platform: "Pluralsight",
    course: "Agentic AI for Developers (Deployment module)",
    url: "https://www.pluralsight.com/courses/agentic-ai-developers",
    duration: "~1 hr",
    level: "Advanced",
    context: "Deploying agents introduces new failure modes: infinite loops, token cost explosions, prompt injection from external data, and cascading tool failures. Patterns like max-iterations limits, cost circuit breakers, sandboxed tool execution, and output validators protect production systems.",
    keyTopics: ["Max iterations & timeout guards", "Prompt injection mitigations", "Docker + FastAPI agent service", "Cost tracking per conversation", "Graceful degradation on tool failure", "Rate limiting LLM calls"],
    devTask: {
      title: "Production-Harden the Chatbot Backend",
      description: "Add to your LangGraph graph: (1) global max_iterations=10 guard, (2) per-run cost estimator that aborts if projected spend > $0.50, (3) FastAPI endpoint wrapping the graph with async streaming (Server-Sent Events), (4) structured logging of every tool call with timestamps. Dockerize it.",
      tags: ["FastAPI", "Docker", "Cost guard", "SSE streaming", "Production"],
    },
  },
  {
    day: 20, phase: 5,
    title: "Capstone — Full Multi-Agent System",
    platform: "Self-directed (Pluralsight + LinkedIn reference)",
    course: "All prior courses + your own codebase",
    url: "https://www.pluralsight.com/paths/integrating-agentic-ai-for-developers",
    duration: "Full day build",
    level: "Advanced",
    context: "Integration day. You assemble every component: supervisor routing, MongoDB order lookup, Confluence knowledge retrieval, an auto-PR generator via Git MCP, evaluation harness, and production deployment. The result is a shippable v1 of the conversational AI chatbot backend you've been designing.",
    keyTopics: ["End-to-end system integration", "Multi-agent supervisor with 4 specialists", "MCP server orchestration", "CI/CD pipeline for the agent service", "Architecture documentation for interviews"],
    devTask: {
      title: "🎯 Capstone: Conversational Issue-Resolution Agent",
      description: "Assemble the complete system: Supervisor agent routes to → (1) IntentClassifier, (2) OrderLookupAgent (MongoDB MCP), (3) KnowledgeAgent (Confluence MCP), (4) PRGeneratorAgent (Git MCP, stub if needed). Add LangSmith tracing, FastAPI endpoint, Docker Compose with MongoDB. Write a 1-page architecture doc + deploy locally. This is your interview demo artifact.",
      tags: ["Capstone", "Full system", "Multi-agent", "MCP", "Demo-ready"],
    },
  },
];

const platformColors = {
  "Pluralsight": { bg: "#FF6B35", text: "#fff" },
  "LinkedIn Learning": { bg: "#0077B5", text: "#fff" },
  "Self-directed (Pluralsight + LinkedIn reference)": { bg: "#6B7280", text: "#fff" },
  "LinkedIn Learning + self-study": { bg: "#0077B5", text: "#fff" },
};

const levelColors = {
  Beginner: "#00C9A7",
  Intermediate: "#4F8EF7",
  Advanced: "#F43F5E",
};

export default function App() {
  const [selectedDay, setSelectedDay] = useState(null);
  const [selectedPhase, setSelectedPhase] = useState(null);
  const [view, setView] = useState("grid"); // grid | detail

  const filteredDays = selectedPhase
    ? days.filter(d => d.phase === selectedPhase)
    : days;

  const openDay = (day) => {
    setSelectedDay(day);
    setView("detail");
  };

  const closeDetail = () => {
    setSelectedDay(null);
    setView("grid");
  };

  const phase = phases.find(p => p.id === (selectedDay?.phase));

  return (
    <div style={{
      fontFamily: "'Syne', 'Space Grotesk', sans-serif",
      background: "#0A0B0F",
      minHeight: "100vh",
      color: "#E8E8F0",
      padding: "0",
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=JetBrains+Mono:wght@400;500&display=swap');
        * { box-sizing: border-box; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: #13141A; }
        ::-webkit-scrollbar-thumb { background: #2A2B35; border-radius: 2px; }
        .day-card:hover { transform: translateY(-2px); border-color: var(--phase-color) !important; }
        .day-card { transition: all 0.2s ease; cursor: pointer; }
        .phase-btn { transition: all 0.15s ease; cursor: pointer; }
        .phase-btn:hover { opacity: 0.85; }
        .tag { font-family: 'JetBrains Mono', monospace; font-size: 10px; }
        .back-btn:hover { background: #1E1F2A !important; }
        .back-btn { transition: background 0.15s; }
      `}</style>

      {/* Header */}
      <div style={{
        borderBottom: "1px solid #1A1B25",
        padding: "28px 32px 24px",
        background: "#0D0E14",
      }}>
        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", maxWidth: 1200, margin: "0 auto" }}>
          <div>
            <div style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 11,
              color: "#4F8EF7",
              letterSpacing: "0.15em",
              marginBottom: 8,
              textTransform: "uppercase"
            }}>
              Learning Path · Pluralsight + LinkedIn Learning
            </div>
            <h1 style={{ margin: 0, fontSize: 28, fontWeight: 800, letterSpacing: "-0.02em", lineHeight: 1.1 }}>
              Agentic AI Engineering
            </h1>
            <p style={{ margin: "8px 0 0", color: "#6B7280", fontSize: 14 }}>
              20-day structured path from foundations to production multi-agent systems
            </p>
          </div>
          <div style={{ display: "flex", gap: 16, alignItems: "flex-start", flexWrap: "wrap", justifyContent: "flex-end" }}>
            {[
              { label: "20", sub: "Days" },
              { label: "5", sub: "Phases" },
              { label: "20", sub: "Dev Tasks" },
            ].map(s => (
              <div key={s.sub} style={{ textAlign: "center" }}>
                <div style={{ fontSize: 24, fontWeight: 800, color: "#4F8EF7", lineHeight: 1 }}>{s.label}</div>
                <div style={{ fontSize: 11, color: "#6B7280", marginTop: 2, fontFamily: "'JetBrains Mono', monospace" }}>{s.sub}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Phase Filter */}
        <div style={{ display: "flex", gap: 8, marginTop: 20, maxWidth: 1200, margin: "20px auto 0", flexWrap: "wrap" }}>
          <button
            className="phase-btn"
            onClick={() => setSelectedPhase(null)}
            style={{
              padding: "6px 14px",
              borderRadius: 6,
              border: "1px solid",
              fontSize: 12,
              fontWeight: 600,
              background: !selectedPhase ? "#4F8EF7" : "transparent",
              color: !selectedPhase ? "#fff" : "#6B7280",
              borderColor: !selectedPhase ? "#4F8EF7" : "#2A2B35",
            }}
          >
            All Phases
          </button>
          {phases.map(p => (
            <button
              key={p.id}
              className="phase-btn"
              onClick={() => setSelectedPhase(selectedPhase === p.id ? null : p.id)}
              style={{
                padding: "6px 14px",
                borderRadius: 6,
                border: "1px solid",
                fontSize: 12,
                fontWeight: 600,
                background: selectedPhase === p.id ? p.color : "transparent",
                color: selectedPhase === p.id ? "#000" : "#6B7280",
                borderColor: selectedPhase === p.id ? p.color : "#2A2B35",
              }}
            >
              {p.label}: {p.title}
            </button>
          ))}
        </div>
      </div>

      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "24px 32px" }}>

        {view === "grid" && (
          <>
            {/* Phase summaries */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 12, marginBottom: 28 }}>
              {(selectedPhase ? phases.filter(p => p.id === selectedPhase) : phases).map(p => (
                <div
                  key={p.id}
                  onClick={() => setSelectedPhase(selectedPhase === p.id ? null : p.id)}
                  className="phase-btn"
                  style={{
                    padding: "14px 16px",
                    borderRadius: 10,
                    border: `1px solid ${selectedPhase === p.id ? p.color : "#1A1B25"}`,
                    background: selectedPhase === p.id ? p.bg : "#0D0E14",
                  }}
                >
                  <div style={{ fontSize: 10, fontFamily: "'JetBrains Mono', monospace", color: p.color, marginBottom: 4, letterSpacing: "0.1em" }}>{p.label} · {p.days}</div>
                  <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 6 }}>{p.title}</div>
                  <div style={{ fontSize: 12, color: "#6B7280", lineHeight: 1.5 }}>{p.description}</div>
                </div>
              ))}
            </div>

            {/* Day grid */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 14 }}>
              {filteredDays.map(d => {
                const ph = phases.find(p => p.id === d.phase);
                const plt = platformColors[d.platform] || { bg: "#333", text: "#fff" };
                return (
                  <div
                    key={d.day}
                    className="day-card"
                    onClick={() => openDay(d)}
                    style={{
                      background: "#0D0E14",
                      border: "1px solid #1A1B25",
                      borderRadius: 10,
                      padding: "16px",
                      "--phase-color": ph.color,
                    }}
                  >
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
                      <div style={{
                        background: ph.bg,
                        color: ph.color,
                        borderRadius: 6,
                        padding: "3px 8px",
                        fontSize: 10,
                        fontWeight: 700,
                        fontFamily: "'JetBrains Mono', monospace",
                        letterSpacing: "0.05em"
                      }}>
                        DAY {d.day}
                      </div>
                      <div style={{
                        background: plt.bg,
                        color: plt.text,
                        borderRadius: 5,
                        padding: "2px 7px",
                        fontSize: 9,
                        fontWeight: 700,
                        letterSpacing: "0.05em"
                      }}>
                        {d.platform === "LinkedIn Learning" ? "LL" : d.platform === "Pluralsight" ? "PS" : "SELF"}
                      </div>
                    </div>
                    <div style={{ fontWeight: 700, fontSize: 13, lineHeight: 1.35, marginBottom: 8 }}>{d.title}</div>
                    <div style={{ fontSize: 11, color: "#6B7280", lineHeight: 1.5, marginBottom: 10 }}>
                      {d.context.slice(0, 100)}…
                    </div>
                    <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                      <span style={{ fontSize: 10, color: levelColors[d.level], fontFamily: "'JetBrains Mono', monospace" }}>
                        ● {d.level}
                      </span>
                      <span style={{ fontSize: 10, color: "#4B5563", fontFamily: "'JetBrains Mono', monospace" }}>
                        {d.duration}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </>
        )}

        {view === "detail" && selectedDay && (
          <div>
            <button
              className="back-btn"
              onClick={closeDetail}
              style={{
                background: "#13141A",
                border: "1px solid #1A1B25",
                color: "#9CA3AF",
                padding: "8px 16px",
                borderRadius: 7,
                fontSize: 12,
                cursor: "pointer",
                marginBottom: 24,
                fontFamily: "'JetBrains Mono', monospace",
              }}
            >
              ← Back to path
            </button>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 380px", gap: 20 }}>
              {/* Main */}
              <div>
                <div style={{
                  background: "#0D0E14",
                  border: `1px solid ${phase.color}30`,
                  borderRadius: 12,
                  padding: "28px",
                  marginBottom: 16,
                }}>
                  <div style={{ display: "flex", gap: 10, marginBottom: 14, flexWrap: "wrap" }}>
                    <span style={{
                      background: phase.bg, color: phase.color,
                      borderRadius: 6, padding: "4px 10px",
                      fontSize: 11, fontWeight: 700,
                      fontFamily: "'JetBrains Mono', monospace"
                    }}>
                      DAY {selectedDay.day} · {phase.label}
                    </span>
                    <span style={{
                      background: platformColors[selectedDay.platform]?.bg || "#333",
                      color: platformColors[selectedDay.platform]?.text || "#fff",
                      borderRadius: 6, padding: "4px 10px",
                      fontSize: 11, fontWeight: 700
                    }}>
                      {selectedDay.platform}
                    </span>
                    <span style={{ color: levelColors[selectedDay.level], fontSize: 11, fontFamily: "'JetBrains Mono', monospace", display: "flex", alignItems: "center" }}>
                      ● {selectedDay.level}
                    </span>
                    <span style={{ color: "#4B5563", fontSize: 11, fontFamily: "'JetBrains Mono', monospace", display: "flex", alignItems: "center" }}>
                      ⏱ {selectedDay.duration}
                    </span>
                  </div>

                  <h2 style={{ margin: "0 0 16px", fontSize: 22, fontWeight: 800, letterSpacing: "-0.02em" }}>
                    {selectedDay.title}
                  </h2>

                  <div style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: 11, color: "#4F8EF7",
                    marginBottom: 6, letterSpacing: "0.1em"
                  }}>COURSE</div>
                  <a href={selectedDay.url} target="_blank" rel="noopener noreferrer" style={{
                    color: "#E8E8F0",
                    fontWeight: 600,
                    fontSize: 13,
                    textDecoration: "none",
                    borderBottom: `1px solid ${phase.color}50`,
                    paddingBottom: 1,
                  }}>
                    {selectedDay.course} ↗
                  </a>
                </div>

                {/* Context */}
                <div style={{
                  background: "#0D0E14",
                  border: "1px solid #1A1B25",
                  borderRadius: 12,
                  padding: "24px",
                  marginBottom: 16,
                }}>
                  <div style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: 11, color: "#4F8EF7",
                    marginBottom: 12, letterSpacing: "0.1em"
                  }}>WHY THIS MATTERS</div>
                  <p style={{ margin: 0, color: "#C4C4D0", lineHeight: 1.7, fontSize: 14 }}>
                    {selectedDay.context}
                  </p>
                </div>

                {/* Key Topics */}
                <div style={{
                  background: "#0D0E14",
                  border: "1px solid #1A1B25",
                  borderRadius: 12,
                  padding: "24px",
                }}>
                  <div style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: 11, color: "#4F8EF7",
                    marginBottom: 14, letterSpacing: "0.1em"
                  }}>KEY TOPICS</div>
                  <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                    {selectedDay.keyTopics.map((t, i) => (
                      <div key={i} style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
                        <div style={{
                          width: 20, height: 20, borderRadius: 4,
                          background: phase.bg,
                          color: phase.color,
                          fontSize: 10, fontWeight: 700,
                          display: "flex", alignItems: "center", justifyContent: "center",
                          fontFamily: "'JetBrains Mono', monospace",
                          flexShrink: 0, marginTop: 1,
                        }}>{i + 1}</div>
                        <span style={{ fontSize: 13, color: "#C4C4D0", lineHeight: 1.5 }}>{t}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Dev Task */}
              <div>
                <div style={{
                  background: "#0D0E14",
                  border: `1px solid ${phase.color}40`,
                  borderRadius: 12,
                  padding: "24px",
                  position: "sticky",
                  top: 20,
                }}>
                  <div style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: 10, color: phase.color,
                    marginBottom: 10, letterSpacing: "0.15em",
                    textTransform: "uppercase"
                  }}>⚙ Development Task</div>

                  <h3 style={{ margin: "0 0 14px", fontSize: 16, fontWeight: 700, lineHeight: 1.3 }}>
                    {selectedDay.devTask.title}
                  </h3>

                  <p style={{ margin: "0 0 18px", color: "#9CA3AF", fontSize: 13, lineHeight: 1.7 }}>
                    {selectedDay.devTask.description}
                  </p>

                  <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                    {selectedDay.devTask.tags.map(tag => (
                      <span
                        key={tag}
                        className="tag"
                        style={{
                          padding: "3px 8px",
                          background: "#13141A",
                          border: `1px solid ${phase.color}30`,
                          borderRadius: 4,
                          color: phase.color,
                          letterSpacing: "0.03em",
                        }}
                      >{tag}</span>
                    ))}
                  </div>

                  <div style={{
                    marginTop: 20,
                    padding: "12px 14px",
                    background: "#13141A",
                    borderRadius: 8,
                    borderLeft: `3px solid ${phase.color}`,
                    fontSize: 12,
                    color: "#6B7280",
                    lineHeight: 1.6,
                  }}>
                    💡 Spend 1–2 hrs on the course, then 1–2 hrs on the dev task. Push code to a branch in your GitHub repo after each day.
                  </div>
                </div>

                {/* Navigation */}
                <div style={{ display: "flex", gap: 10, marginTop: 14 }}>
                  {selectedDay.day > 1 && (
                    <button
                      className="back-btn"
                      onClick={() => setSelectedDay(days[selectedDay.day - 2])}
                      style={{
                        flex: 1, background: "#13141A", border: "1px solid #1A1B25",
                        color: "#9CA3AF", padding: "10px", borderRadius: 8,
                        fontSize: 12, cursor: "pointer", fontFamily: "'JetBrains Mono', monospace",
                      }}
                    >← Day {selectedDay.day - 1}</button>
                  )}
                  {selectedDay.day < 20 && (
                    <button
                      className="back-btn"
                      onClick={() => setSelectedDay(days[selectedDay.day])}
                      style={{
                        flex: 1, background: "#13141A", border: "1px solid #1A1B25",
                        color: "#9CA3AF", padding: "10px", borderRadius: 8,
                        fontSize: 12, cursor: "pointer", fontFamily: "'JetBrains Mono', monospace",
                      }}
                    >Day {selectedDay.day + 1} →</button>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
