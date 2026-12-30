import agents from "../data/agents.json";

const hours = agents.tools.claude.hours + agents.tools.codex.hours;
const sessions = agents.tools.claude.sessions + agents.tools.codex.sessions;
const busyDays = agents.days.filter((d) => d.peak >= 10).length;
const n = (v: number) => v.toLocaleString("en-US");

export const en = {
  meta: {
    title: "Steven Wu (Po-Chi Wu) | Technical Cofounder & AI Engineer",
    description:
      "Technical cofounder and AI engineer in Taipei. Cofounder and tech lead at NexRex, founder of AIthentic, where I built Replai and ReadShore.",
  },
  nav: {
    build: "How I build",
    work: "Work",
    about: "About",
    experience: "Experience",
    contact: "Contact",
  },
  hero: {
    name: "Steven Wu",
    title: "Technical Cofounder & AI Engineer",
    background: "8+ years in data and analytics",
  },
  lead: {
    statement: "I decide what an AI product should be, and then I build it.",
    products: [
      { slug: "nexrex", name: "NexRex", role: "Cofounder & tech lead", text: "An AI training platform for runners and coaches, with over 2,000 registered users. I lead its architecture and rebuilt its AI coach as one agent that knows each athlete's history.", alt: "NexRex AI coach planning an athlete's week from one request, above two recorded runs with route maps and pace charts", width: 1600, height: 1008 },
      { slug: "replai", name: "Replai", role: "Founder", text: "Teams build AI support agents from their own documents. NexRex runs its LINE support on it.", alt: "Replai answering a billing question and citing its source", width: 1232, height: 495 },
      { slug: "readshore", name: "ReadShore", role: "Founder", text: "A read-later app for iOS and the web. Your AI agent can search and read what you saved.", alt: "ReadShore library beside Claude answering from saved posts", width: 1232, height: 488 },
    ],
  },
  about: {
    title: "About me",
    bio: [
      "At NexRex I lead architecture for a training platform for runners and coaches, which I co-built with my cofounder. At AIthentic, my own company, I built Replai, where teams build, test and publish AI support agents, and ReadShore, a subscription iOS reading app with an agent that answers from what you saved.",
      "I also make these products usable by other people's agents: I have built or taken to production five MCP servers, including the open-source llm-wiki-mcp. My 8+ years in data and analytics span financial research, ad fraud detection at Appier and healthcare analytics at Novo Nordisk. I studied psychology at National Taiwan University.",
    ],
    skills_title: "What I work with",
    skills: [
      "LangGraph / Pydantic AI / DBOS",
      "MCP / OAuth / tool calling",
      "RAG / pgvector / agent memory",
      "DeepEval / promptfoo / Langfuse",
      "Claude Code / Codex harness",
      "Python / TypeScript / SQL",
      "FastAPI / React / Swift / Flutter",
      "Supabase / PostgreSQL",
      "GCP Cloud Run / Cloudflare / Docker",
      "Snowflake / dbt / BigQuery / Airflow",
    ],
  },
  experience: {
    title: "Experience",
    resume_cta: "Full resume",
    resume_url:
      "https://chatter-denim-f09.notion.site/Steven-Wu-d3912e22adc344899dfb224af39463be",
    roles: [
      {
        company: "NexRex",
        role: "Cofounder & Tech Lead",
        dates: "Jan 2026 – Present",
        context:
          "Remote · AI training platform for runners and coaches · over 2,000 registered users",
        bullets: [
          "Co-built NexRex with my cofounder: a coach web console, iOS and Android athlete apps under two brands, a Python backend, activity imports from Strava, Garmin and Apple Health, and an AI coach.",
          "Rebuilt the AI coach as one LangGraph agent, replacing a legacy multi-agent system. It works from each athlete's history and long-term memory, and coaches approve the changes it makes to their athletes' plans.",
          "Built Agent Studio, where coaches describe their methods in a guided interview, preview the agent and publish a version for their athletes.",
        ],
      },
      {
        company: "AIthentic LLC",
        role: "Founder",
        dates: "Jul 2025 – Present",
        context: "Taipei · Replai and ReadShore",
        bullets: [
          "Built Replai, a SaaS where teams build AI support agents from their documents, websites and GitHub repositories, connect a web widget or LINE, and approve drafts or take over in a shared inbox. NexRex runs its LINE support on it.",
          "Shipped ReadShore, a read-later app sold by subscription. I built its iOS app and share extension natively in Swift, with a Supabase backend and Python AI workers.",
        ],
      },
      {
        company: "Novo Nordisk",
        role: "Business Analyst Supervisor",
        dates: "Jun 2023 – Dec 2024",
        context: "Taipei",
        bullets: [
          "Led a cross-department project that merged the conflicting hospital identifiers of Finance, Supply Chain, Business Success and Sales into one key for about 10,000 healthcare organizations, so their separate systems could share data.",
          "Designed the Snowflake warehouse and its star schema with dbt, cutting reporting time by 80%.",
        ],
      },
      {
        company: "Appier",
        role: "Senior Data Analyst",
        dates: "Jun 2019 – Jun 2023",
        context: "Taipei",
        bullets: [
          "Detected SDK spoofing and click fraud across 300+ ad campaigns, saving over $1 million. Campaign managers used my dashboards to block fraudulent traffic and recover costs from upstream providers.",
          "Raised ROI by 5 to 40% by adding rule-based adjustments to AI bidding, validated with A/B tests.",
        ],
      },
      {
        company: "Juvo+ and Sinlead (Cyberbiz)",
        role: "Data Scientist",
        dates: "Aug 2017 – Jan 2019",
        context: "Taipei",
        bullets: [
          "At Juvo+, cut stockouts and overstock by 17% with inventory analysis for the finance and supply chain teams.",
          "At Sinlead, built over 30 enterprise-plan dashboards on the Cyberbiz e-commerce platform and onboarded mid-size and large merchants onto them.",
        ],
      },
    ],
  },
  build: {
    title: "How I build",
    lead: "I run Claude Code and Codex agents in parallel, each in its own worktree, under a harness I maintain: shared skills, command guards, cross-model review and release checks.",
    contributions_label: "contributions in the last year",
    contributions_note:
      "My personal GitHub account, private repositories included. My NexRex work, over 2,000 merged pull requests, is on a separate account.",
    agents_title: "Agents running at once, December 2026",
    agents_note:
      "Counted from my own Claude Code and Codex session logs on three computers, December 1 to 27. Subagents and automated runs are excluded.",
    agents_cta: "See the full month",
    stats: [
      { value: n(agents.peak), label: "agents at the peak" },
      { value: n(agents.medianDailyPeak), label: "agents at the median day's peak" },
      { value: n(agents.projectsAtPeak), label: "projects open at the peak" },
    ],
  },
  agents: {
    meta: {
      title: "Coding agents, December 2026 | Steven Wu",
      description: `Up to ${agents.peak} Claude Code and Codex agents at once, day by day, and what they shipped.`,
    },
    title: `Up to ${agents.peak} coding agents at once`,
    intro:
      "In December 2026 I directed Claude Code and Codex agents across several products in parallel. This is the most I had running at the same moment on each day.",
    chart_label: "Most agents running at once, by day, December 1 to 27, 2026",
    chart_note: `${busyDays} of ${agents.days.length} days reached 10 or more. The busiest moment had ${agents.peak} agents open across ${agents.projectsAtPeak} projects.`,
    median: `Median ${agents.medianDailyPeak}`,
    unit: "agents",
    day: "Day",
    output_title: "The month in numbers",
    output: [
      { value: n(agents.mergedPullRequests), label: "pull requests merged, on my personal and work GitHub accounts" },
      { value: n(sessions), label: "agent sessions of 10 active minutes or more" },
      { value: n(hours), label: "agent hours, adding up the agents that ran side by side" },
    ],
    tools_title: "Agent hours by tool",
    method_title: "How I count",
    method: [
      "The source is the session logs on my three computers. The script uses only the times, never what was said.",
      "An agent counts as running while its messages are no more than 5 minutes apart.",
      "Only main sessions count. Subagents, scripted runs and sessions under 10 active minutes are left out.",
      "A session copied from one computer to another counts once.",
      "Days follow Taipei time, and December 27 is counted up to the afternoon.",
    ],
  },
  work: {
    title: "Also built",
    cta: "Read case study",
  },
  opensource: {
    title: "Open source",
    items: [
      {
        name: "Codex Browser Recorder",
        url: "https://github.com/flsteven87/codex-browser-recorder",
        description:
          "A Codex plugin that records browser test flows as local MP4 files, so QA and reviewers can watch what happened. It has eight published releases, with CI, CodeQL and release checks.",
      },
      {
        name: "llm-wiki-mcp",
        url: "https://github.com/flsteven87/llm-wiki-mcp",
        description:
          "An MCP server for Karpathy-style LLM wikis, on PyPI and the official MCP Registry, with atomic writes, conflict checks and path containment.",
      },
      {
        name: "Reports and listings",
        url: "https://github.com/flsteven87",
        description:
          "I filed bug reports in Orca and Archon and a feature request in no-mistakes, and the maintainers closed all three as completed. My merged pull requests list Replai and ReadShore in five community MCP directories.",
      },
    ],
  },
  contact: {
    title: "Get in touch",
    description:
      "Email is the fastest way to reach me. I'm in Taipei (UTC+8).",
    email: "flsteven87@gmail.com",
    linkedin: "https://www.linkedin.com/in/flsteven87/",
    github: "https://github.com/flsteven87",
    cta: "Email me",
  },
  project: {
    tech: "Tech stack",
    visit: "Visit site",
    website: "website",
    back: "Back to home",
    details_available: "The code is private. I can walk through it on request.",
  },
} as const;
