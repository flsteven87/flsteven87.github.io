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
    greeting: "Hi, I'm",
    name: "Steven Wu",
    title: "Technical Cofounder & AI Engineer",
    intro:
      "I decide what an AI product should be, and then I build it. Right now that is a coaching platform with over 1,000 users at NexRex, and two products of my own at AIthentic.",
  },
  lead: {
    statement: "I decide what an AI product should be, and then I build it.",
    products: [
      { slug: "nexrex", name: "NexRex", role: "Cofounder & tech lead", text: "An AI training platform for runners and coaches, with over 1,000 users. I lead its architecture and rebuilt its AI coach as one agent that knows each athlete's history.", alt: "NexRex coach console, where the AI coach suggests which athletes to look at today", width: 1600, height: 919 },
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
          "Shipped ReadShore, a native iOS read-later app sold by subscription, with a share extension, a Supabase backend and Python AI workers.",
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
    report_title: "My Replai sessions, analyzed by YC's Paxel",
    report_alt:
      "Paxel report cards for Replai: Product Thinker, 103,461 lines, 5 agents at once",
    report_url: "https://paxel.ycombinator.com/results/q3svyaat",
    report_cta: "Open the full report",
    report_note:
      "Paxel is a Y Combinator tool that reads Claude Code, Codex and Cursor sessions. The report covers the Replai repository up to Sep 30, 2026, under its earlier name, contextra.",
    stats: [
      { value: "5", label: "agents at once" },
      { value: "242", label: "sessions" },
      { value: "103,461", label: "lines shipped" },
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
    back: "Back to home",
    details_available: "The code is private. I can walk through it on request.",
  },
} as const;
