export const zh = {
  meta: {
    title: "Steven Wu（Po-Chi Wu）| 技術共同創辦人、AI 工程師",
    description:
      "台北的技術共同創辦人與 AI 工程師。NexRex 共同創辦人暨技術負責人，也是 AIthentic 創辦人，做了 Replai 和 ReadShore。",
  },
  nav: {
    about: "關於",
    experience: "經歷",
    work: "作品",
    contact: "聯絡",
  },
  hero: {
    greeting: "嗨，我是",
    name: "Steven Wu",
    title: "技術共同創辦人、AI 工程師",
    intro:
      "我決定一個 AI 產品該長什麼樣子，然後把它做出來。現在手上是 NexRex 超過 1,000 名用戶的訓練平台，還有我在 AIthentic 自己做的兩個產品。",
  },
  about: {
    title: "關於我",
    bio: [
      "在 NexRex，我負責一個跑者與教練訓練平台的架構，這個平台是我和共同創辦人一起做出來的。在我自己的公司 AIthentic，我做了 Replai，讓團隊建立、測試並發布 AI 客服 agent；也做了 ReadShore，一款訂閱制的 iOS 稍後閱讀 app，裡面的 agent 會根據你存下來的內容回答。",
      "我用多個 Claude Code 與 Codex agent 平行開發，每個 agent 有自己的 worktree，跑在我自己維護的 harness 上：共用的 skill、指令防護、跨模型 review 與上線檢查。到 2026 年 11 月為止的十二個月，我的個人 GitHub 帳號累積超過 14,000 次貢獻，做出四個獨立產品；NexRex 的工作帳號另外合併了超過 2,000 個 pull request。",
      "這些工作有很大一部分，是讓產品能被別人的 agent 直接使用。我做過或帶上線五個 MCP server：NexRex（33 個工具）、Replai（103 個工具）、ReadShore、TKT Manager（11 個工具），以及開源的 llm-wiki-mcp，其中三個有自己的任務評測。",
      "在這之前，我做了七年的數據與分析。在 Appier，我在 300 多個廣告活動中找出廣告詐欺，省下超過 100 萬美元。在 Novo Nordisk，我主導一個跨四個部門的專案，替約 10,000 家醫療機構建立同一把主鍵，並設計 Snowflake 資料倉儲，把報表時間縮短 80%。我畢業於台大心理系。",
    ],
    skills_title: "技術領域",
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
    title: "經歷",
    resume_cta: "完整履歷",
    resume_url:
      "https://chatter-denim-f09.notion.site/Steven-Wu-d3912e22adc344899dfb224af39463be",
    roles: [
      {
        company: "NexRex",
        role: "共同創辦人暨技術負責人",
        dates: "2026 年 1 月 – 現在",
        context: "遠端 · 跑者與教練的 AI 訓練平台 · 超過 1,000 名用戶",
        bullets: [
          "和共同創辦人一起做出 NexRex：教練 Web 後台、兩個品牌的 iOS 與 Android 運動員 app、Python 後端、Strava、Garmin 與 Apple Health 的活動匯入，以及 AI 教練。",
          "把 AI 教練從舊的多 agent 系統重建成單一 LangGraph agent，帶著每位運動員的歷史與長期記憶，修改訓練計畫前要經過人工核准。",
          "做出 Agent Studio：教練透過引導式訪談描述自己的教學方法，預覽 agent，再發布版本給自己的運動員。",
          "把 33 個工具的 MCP server 從 alpha 帶到正式上線，並撰寫平台 72 份架構決策紀錄中的 65 份。",
        ],
      },
      {
        company: "AIthentic LLC",
        role: "創辦人",
        dates: "2025 年 7 月 – 現在",
        context: "台北 · Replai 與 ReadShore",
        bullets: [
          "做出 Replai：團隊用自己的文件、網站與 GitHub repository 建立 AI 客服 agent，接上網站 widget 或 LINE，在共用收件匣核准草稿或直接接手。NexRex 的 LINE 客服就跑在上面。",
          "推出 ReadShore：訂閱制的原生 iOS 稍後閱讀 app，包含分享擴充功能、Supabase 後端與 Python AI worker。",
          "Shopify 把核心檢查功能改成免費後，凍結了我在 Shopify App Store 上架的 AI Commerce Ready，把重心移到 Replai 與 ReadShore。",
        ],
      },
      {
        company: "Novo Nordisk",
        role: "Business Analyst Supervisor",
        dates: "2023 年 6 月 – 2024 年 12 月",
        context: "台北",
        bullets: [
          "主導跨部門專案，整合財務、供應鏈、Business Success 與業務各自不同的醫院代碼：替約 10,000 家醫療機構建立同一把主鍵，讓原本各自獨立的系統可以共用資料。",
          "用 dbt 設計 Snowflake 資料倉儲與 star schema，把報表時間縮短 80%。",
          "用 LLM agent 驗證醫療 metadata，減少 90% 的人工作業。",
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
          "用 Airflow 與 SQL 自動化 pipeline 串接 Grafana 與 Tableau dashboard，把報表時間縮短 90%。",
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
  work: {
    title: "我做過的東西",
    cta: "閱讀案例",
  },
  opensource: {
    title: "開源",
    items: [
      {
        name: "Codex Browser Recorder",
        url: "https://github.com/flsteven87/codex-browser-recorder",
        description:
          "Codex plugin，把瀏覽器測試流程錄成本機 MP4，當作 QA 與 review 的證據。已發布八個版本，有 CI、CodeQL 與發版檢查。",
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
          "回報 Orca 與 Archon 的 bug、向 no-mistakes 提出功能需求，三項都已由維護者完成並關閉。Replai 與 ReadShore 透過我被合併的 pull request，收錄在五個社群 MCP 目錄。",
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
    back: "返回首頁",
    details_available: "程式碼不公開，可以另約時間說明。",
  },
} as const;
