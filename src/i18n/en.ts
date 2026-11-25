export const en = {
  meta: {
    title: "Steven Wu (Po-Chi Wu) | Technical Cofounder & AI Engineer",
    description:
      "Technical cofounder and AI engineer in Taipei. Cofounder and tech lead at NexRex, founder of AIthentic, where I built Replai and ReadShore.",
  },
  nav: {
    about: "About",
    experience: "Experience",
    work: "Work",
    contact: "Contact",
  },
  hero: {
    greeting: "Hi, I'm",
    name: "Steven Wu",
    title: "Technical Cofounder & AI Engineer",
    intro:
      "I decide what an AI product should be, and then I build it. Right now that is a coaching platform with over 1,000 users at NexRex, and two products of my own at AIthentic.",
  },
  about: {
    title: "About Me",
    bio: [
      "At NexRex I lead architecture for a training platform for runners and coaches, which I co-built with my cofounder. At AIthentic, my own company, I built Replai, where teams build, test and publish AI support agents, and ReadShore, a subscription iOS reading app with an agent that answers from what you saved.",
      "I build with Claude Code and Codex agents running in parallel, each in its own worktree, under a harness I maintain: shared skills, command guards, cross-model review and release checks. In the twelve months to November 2026 that came to more than 14,000 contributions on my personal GitHub account and four independent products, plus over 2,000 merged pull requests at NexRex on a separate work account.",
      "A lot of that work makes products usable by other people's agents. I have built or taken to production five MCP servers: NexRex (33 tools), Replai (103 tools), ReadShore, TKT Manager (11 tools) and the open-source llm-wiki-mcp. Three of them have their own task evals.",
      "Before this I spent seven years in data and analytics. At Appier I tracked down ad fraud across more than 300 campaigns and saved over $1 million. At Novo Nordisk I led the project that gave about 10,000 healthcare organizations one shared key across four departments, and designed the Snowflake warehouse that cut reporting time by 80%. I studied psychology at National Taiwan University.",
    ],
    skills_title: "What I Work With",
    skills: [
      "LangGraph / Pydantic AI / DBOS",
      "MCP / OAuth / tool calling",
      "RAG / pgvector / agent memory",
      "DeepEval / promptfoo / Langfuse",
      "Claude Code / Codex harness",
      "Python / TypeScript / SQL",
      "FastAPI / React / Flutter",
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
          "Remote · AI training platform for runners and coaches · over 1,000 users",
        bullets: [
          "Co-built NexRex with my cofounder: a coach web console, iOS and Android athlete apps under two brands, a Python backend, activity imports from Strava, Garmin and Apple Health, and an AI coach.",
          "Rebuilt the AI coach as one LangGraph agent in place of a legacy multi-agent system, with each athlete's history, long-term memory and human approval before it changes a training plan.",
          "Built Agent Studio, where coaches describe their methods in a guided interview, preview the agent and publish a version for their athletes.",
          "Took the 33-tool MCP server from alpha to production, and wrote 65 of the platform's 72 architecture decision records.",
        ],
      },
      {
        company: "AIthentic LLC",
        role: "Founder",
        dates: "Jul 2025 – Present",
        context: "Taipei · Replai and ReadShore",
        bullets: [
          "Built Replai, a SaaS where teams build AI support agents from their documents, websites and GitHub repositories, connect a web widget or LINE, and approve drafts or take over in a shared inbox. NexRex runs its LINE support on it.",
          "Shipped ReadShore, a native iOS read-later app sold by subscription, with a share extension, a Supabase backend and Python AI workers.",
          "Froze AI Commerce Ready, my Shopify App Store app for AI shopping readiness, once Shopify made its core check free, and moved my focus to Replai and ReadShore.",
        ],
      },
      {
        company: "Novo Nordisk",
        role: "Business Analyst Supervisor",
        dates: "Jun 2023 – Dec 2024",
        context: "Taipei",
        bullets: [
          "Led a cross-department project that reconciled conflicting hospital identifiers across Finance, Supply Chain, Business Success and Sales: one key for about 10,000 healthcare organizations, so several separate systems could share data.",
          "Designed the Snowflake warehouse and its star schema with dbt, cutting reporting time by 80%.",
          "Used an LLM agent to validate healthcare metadata, cutting the manual work by 90%.",
        ],
      },
      {
        company: "Appier",
        role: "Senior Data Analyst",
        dates: "Jun 2019 – Jun 2023",
        context: "Taipei",
        bullets: [
          "Detected SDK spoofing and click fraud across 300+ ad campaigns, saving over $1 million. Campaign managers used my dashboards to block fraudulent traffic and recover costs from upstream providers.",
          "Raised ROI by 5 to 40% by refining AI bidding with rule-based adjustments, validated with A/B tests.",
          "Cut reporting time by 90% with automated Airflow and SQL pipelines feeding Grafana and Tableau dashboards.",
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
  work: {
    title: "What I've Built",
    cta: "Read case study",
  },
  opensource: {
    title: "Open Source",
    items: [
      {
        name: "Codex Browser Recorder",
        url: "https://github.com/flsteven87/codex-browser-recorder",
        description:
          "A Codex plugin that records browser test flows as local MP4 evidence for QA and reviews. Eight published releases, with CI, CodeQL and release checks.",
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
          "Bug reports in Orca and Archon and a feature request in no-mistakes, all three closed as completed. Replai and ReadShore are listed in five community MCP directories through my merged pull requests.",
      },
    ],
  },
  contact: {
    title: "Get in Touch",
    description:
      "Email is the fastest way to reach me. I'm in Taipei (UTC+8).",
    email: "flsteven87@gmail.com",
    linkedin: "https://www.linkedin.com/in/flsteven87/",
    github: "https://github.com/flsteven87",
    cta: "Email me",
  },
  project: {
    tech: "Tech Stack",
    visit: "Visit Site",
    back: "Back to home",
    details_available: "The code is private. I can walk through it on request.",
  },
} as const;
