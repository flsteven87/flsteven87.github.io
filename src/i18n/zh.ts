import agents from "../data/agents.json";

const hours = agents.tools.claude.hours + agents.tools.codex.hours;
const sessions = agents.tools.claude.sessions + agents.tools.codex.sessions;
const busyDays = agents.days.filter((d) => d.peak >= 10).length;
const n = (v: number) => v.toLocaleString("en-US");

export const zh = {
  meta: {
    title: "Steven Wu（Po-Chi Wu）| 技術共同創辦人、AI 工程師",
    description:
      "台北的技術共同創辦人與 AI 工程師。NexRex 共同創辦人暨技術負責人，也是 AIthentic 創辦人，做了 Replai 和 ReadShore。",
  },
  nav: {
    build: "開發方式",
    work: "作品",
    about: "關於",
    experience: "經歷",
    contact: "聯絡",
  },
  hero: {
    name: "Steven Wu",
    title: "技術共同創辦人、AI 工程師",
    background: "8 年以上資料分析經驗",
  },
  lead: {
    statement: "我決定 AI 產品該長什麼樣子，然後把它做出來。",
    products: [
      { slug: "nexrex", name: "NexRex", role: "共同創辦人暨技術負責人", text: "給跑者與教練的 AI 訓練平台，超過 2,000 名註冊用戶。我負責整體架構，並把 AI 教練重建成單一 agent，讓它記得每位運動員的歷史。", alt: "NexRex 的 AI 教練依一句指令排出運動員的一週課表，下方是兩次跑步的路線圖與配速圖", width: 1600, height: 1008 },
      { slug: "replai", name: "Replai", role: "創辦人", text: "讓團隊用自己的文件建立 AI 客服。NexRex 的 LINE 客服就跑在上面。", alt: "Replai 回答帳務問題並附上來源", width: 1232, height: 495 },
      { slug: "readshore", name: "ReadShore", role: "創辦人", text: "iOS 與網頁版的稍後閱讀 app。你的 AI agent 可以搜尋、閱讀你存下的內容。", alt: "ReadShore 書庫，旁邊是 Claude 根據存下的貼文回答", width: 1232, height: 488 },
    ],
  },
  about: {
    title: "關於我",
    bio: [
      "在 NexRex，我負責跑者與教練訓練平台的架構，這個平台是我和共同創辦人一起做出來的。在我自己的公司 AIthentic，我做了 Replai，讓團隊建立、測試並發布 AI 客服 agent；也做了 ReadShore，一款訂閱制的 iOS 稍後閱讀 app，裡面的 agent 會根據你存下來的內容回答。",
      "我也讓這些產品能被別人的 agent 直接使用：我做過或帶上線五個 MCP server，包括開源的 llm-wiki-mcp。我做資料分析超過八年，從金融研究、在 Appier 偵測廣告詐欺，到在 Novo Nordisk 分析醫療數據。我畢業於台大心理系。",
    ],
    skills_title: "技術領域",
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
    title: "經歷",
    resume_cta: "完整履歷",
    resume_url:
      "https://chatter-denim-f09.notion.site/Steven-Wu-d3912e22adc344899dfb224af39463be",
    roles: [
      {
        company: "NexRex",
        role: "共同創辦人暨技術負責人",
        dates: "2026 年 1 月 – 現在",
        context: "遠端 · 跑者與教練的 AI 訓練平台 · 超過 2,000 名註冊用戶",
        bullets: [
          "和共同創辦人一起做出 NexRex：教練 Web 後台、兩個品牌的 iOS 與 Android 運動員 app、Python 後端、Strava、Garmin 與 Apple Health 的活動匯入，以及 AI 教練。",
          "把 AI 教練從舊的多 agent 系統重建成單一 LangGraph agent。它根據每位運動員的歷史與長期記憶工作，教練透過它修改運動員的訓練計畫時，要先由教練核准。",
          "做出 Agent Studio：教練透過引導式訪談描述自己的教學方法，預覽 agent，再發布版本給自己的運動員。",
        ],
      },
      {
        company: "AIthentic LLC",
        role: "創辦人",
        dates: "2025 年 7 月 – 現在",
        context: "台北 · Replai 與 ReadShore",
        bullets: [
          "做出 Replai：團隊用自己的文件、網站與 GitHub repository 建立 AI 客服 agent，接上網站 widget 或 LINE，在共用收件匣核准草稿或直接接手。NexRex 的 LINE 客服就跑在上面。",
          "推出訂閱制的稍後閱讀 app ReadShore：我用 Swift 原生開發 iOS app 與分享擴充功能，後端是 Supabase，AI worker 用 Python。",
        ],
      },
      {
        company: "Novo Nordisk",
        role: "Business Analyst Supervisor",
        dates: "2023 年 6 月 – 2024 年 12 月",
        context: "台北",
        bullets: [
          "主導跨部門專案，把財務、供應鏈、Business Success 與業務各自不同的醫院代碼整合成同一把主鍵，涵蓋約 10,000 家醫療機構，讓原本各自獨立的系統可以共用資料。",
          "用 dbt 設計 Snowflake 資料倉儲與 star schema，把報表時間縮短 80%。",
        ],
      },
      {
        company: "Appier",
        role: "Senior Data Analyst",
        dates: "2019 年 6 月 – 2023 年 6 月",
        context: "台北",
        bullets: [
          "在 300 多個廣告活動中偵測 SDK spoofing 與點擊詐欺，省下超過 100 萬美元。Campaign manager 用我做的 dashboard 封鎖詐欺流量，並向上游流量商追回費用。",
          "用規則式調整改善 AI 出價，經 A/B test 驗證，ROI 提升 5% 到 40%。",
        ],
      },
      {
        company: "Juvo+、Sinlead（Cyberbiz）",
        role: "Data Scientist",
        dates: "2017 年 8 月 – 2019 年 1 月",
        context: "台北",
        bullets: [
          "在 Juvo+，替財務與供應鏈團隊做庫存分析，缺貨與庫存過剩減少 17%。",
          "在 Sinlead，為 Cyberbiz 電商平台做了 30 多個企業版 dashboard，並協助中大型商家導入使用。",
        ],
      },
    ],
  },
  build: {
    title: "我怎麼開發",
    lead: "我同時跑多個 Claude Code 與 Codex agent，每個 agent 有自己的 worktree，跑在我自己維護的 harness 上：共用的 skill、指令防護、跨模型 review 與上線檢查。",
    contributions_label: "過去一年的 GitHub 貢獻",
    contributions_note:
      "這是我的個人 GitHub 帳號，包含私有 repository。NexRex 的工作在另一個帳號，合併了超過 2,000 個 pull request，沒有算在這裡。",
    agents_title: "2026 年 12 月，同時運行的 agent",
    agents_note:
      "數字來自我自己三台電腦上的 Claude Code 與 Codex session 紀錄，期間是 12 月 1 日到 27 日，不含 subagent 和自動執行的工作。",
    agents_cta: "看整個月的紀錄",
    stats: [
      { value: n(agents.peak), label: "個 agent，最高紀錄" },
      { value: n(agents.medianDailyPeak), label: "個 agent，每日最高的中位數" },
      { value: n(agents.projectsAtPeak), label: "個專案，最高紀錄當下" },
    ],
  },
  agents: {
    meta: {
      title: "2026 年 12 月的 coding agent | Steven Wu",
      description: `最多同時 ${agents.peak} 個 Claude Code 與 Codex agent，逐日紀錄與產出。`,
    },
    title: `最多同時 ${agents.peak} 個 coding agent`,
    intro:
      "2026 年 12 月，我同時帶著 Claude Code 與 Codex agent 開發多個產品。下圖是每一天同一時刻最多有幾個 agent 在跑。",
    chart_label: "每天最多同時運行的 agent 數，2026 年 12 月 1 日到 27 日",
    chart_note: `${agents.days.length} 天裡有 ${busyDays} 天達到 10 個以上。最忙的時候，${agents.peak} 個 agent 分布在 ${agents.projectsAtPeak} 個專案。`,
    median: `中位數 ${agents.medianDailyPeak}`,
    unit: "個 agent",
    day: "日期",
    output_title: "這個月的數字",
    output: [
      { value: n(agents.mergedPullRequests), label: "個合併的 pull request，個人與工作 GitHub 帳號合計" },
      { value: n(sessions), label: "個 agent session，每個至少進行 10 分鐘" },
      { value: n(hours), label: "小時的 agent 運行時間，同時跑的 agent 分別計算" },
    ],
    tools_title: "各工具的 agent 運行時數",
    method_title: "計算方式",
    method: [
      "資料來自我三台電腦上的 session 紀錄。程式只用時間計算，不取用對話內容。",
      "一個 agent 的訊息間隔在 5 分鐘以內，就算持續運行。",
      "只算主要的 session，不含 subagent、程式自動執行的工作，以及進行不到 10 分鐘的 session。",
      "在電腦之間複製過的 session 只算一次。",
      "日期以台北時間為準，12 月 27 日算到當天下午。",
    ],
  },
  work: {
    title: "其他作品",
    cta: "閱讀案例",
  },
  opensource: {
    title: "開源",
    items: [
      {
        name: "Codex Browser Recorder",
        url: "https://github.com/flsteven87/codex-browser-recorder",
        description:
          "一個 Codex plugin，把瀏覽器測試流程錄成本機 MP4，讓 QA 和 reviewer 看得到實際過程。已發布八個版本，有 CI、CodeQL 與發版檢查。",
      },
      {
        name: "llm-wiki-mcp",
        url: "https://github.com/flsteven87/llm-wiki-mcp",
        description:
          "給 Karpathy 式 LLM wiki 用的 MCP server，已上架 PyPI 與官方 MCP Registry，具備原子寫入、衝突檢查與路徑限制。",
      },
      {
        name: "上游回報與收錄",
        url: "https://github.com/flsteven87",
        description:
          "我回報過 Orca 與 Archon 的 bug，也向 no-mistakes 提出功能需求，三項都已由維護者完成並關閉。我的 pull request 被合併後，Replai 與 ReadShore 收錄進五個社群 MCP 目錄。",
      },
    ],
  },
  contact: {
    title: "聯絡我",
    description:
      "寫信給我最快。我在台北（UTC+8）。",
    email: "flsteven87@gmail.com",
    linkedin: "https://www.linkedin.com/in/flsteven87/",
    github: "https://github.com/flsteven87",
    cta: "寫信給我",
  },
  project: {
    tech: "技術棧",
    visit: "前往網站",
    website: "官網",
    back: "返回首頁",
    details_available: "程式碼不公開，可以另約時間說明。",
  },
} as const;
