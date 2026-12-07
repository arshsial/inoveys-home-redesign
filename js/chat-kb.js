/* ==========================================================================
   Inoveys assistant: knowledge base
   --------------------------------------------------------------------------
   This file is the ONLY thing you need to edit to change what the chatbot
   knows. No server, no API key: everything runs in the visitor's browser.

   Each entry:
     id     unique key (used for follow-up chips)
     q      example questions a visitor might type (the more, the better)
     k      extra keywords / synonyms that point to this answer
     a      the answer. Use **bold**, new lines (\n) and "• " bullets.
     links  buttons under the answer: [label, href]
     next   ids of follow-up questions to suggest after this answer
     chip   short label used when this entry is offered as a suggestion

   To add content from a PDF/brochure: copy its text into new entries here.
   ========================================================================== */
(function () {
  "use strict";

  var CONTACT = {
    name: "Ayesha",
    email: "ayesha@inoveys.com",
    phone: "+92 348 4947699",
    phoneTel: "+923484947699",
    whatsapp: "https://wa.me/923484947699",
    calendly: "https://calendly.com/ayesha-inoveys/30min",
    page: "contact.html"
  };

  var entries = [
    /* ---------------- About ---------------- */
    { id: "about", chip: "What does Inoveys do?",
      q: ["what does inoveys do", "what is inoveys", "who are you", "tell me about your company", "what kind of company is this", "about inoveys", "what do you guys do"],
      k: ["company", "agency", "software house", "about", "overview", "introduction"],
      a: "Inoveys is an **AI-native product engineering company**, founded in 2025. We design, build and launch web apps, mobile apps, SaaS platforms and AI products for founders and businesses.\n\nOur rule: **we think before we build.** Every project starts by answering five questions about your users, problem and success metric, so you don't spend money building the wrong thing.",
      links: [["Who we are", "who-we-are.html"], ["All services", "services.html"]],
      next: ["services", "micro-founder", "process"] },

    { id: "micro-founder", chip: "What is a micro-founder?",
      q: ["what is a micro founder", "what do you mean by micro-founder", "micro founders meaning", "who will work on my project", "are your engineers senior"],
      k: ["microfounder", "micro-founder", "senior", "seniors", "engineer", "engineers", "developer", "developers", "team member", "junior"],
      a: "A **micro-founder** is a senior engineer or AI specialist who owns your product like a co-founder would: they shape scope, make the architecture calls and stay accountable for the result.\n\nWe're **senior-only**: the people in the first call are the people who build. No hand-off to juniors after the contract is signed.",
      links: [["Meet the people", "the-people.html"]],
      next: ["embed", "team", "process"] },

    /* ---------------- Services ---------------- */
    { id: "services", chip: "What services do you offer?",
      q: ["what services do you offer", "what can you build", "what do you build", "list your services", "what are your offerings", "services", "can you make an app for me"],
      k: ["service", "services", "offer", "offering", "build", "develop", "solutions", "capabilities"],
      a: "We cover the full product lifecycle:\n• **Product Discovery & Strategy**\n• **UI/UX & Product Design**\n• **Web App Development**\n• **Mobile App Development** (iOS & Android)\n• **AI & Machine Learning**\n• **Cloud, DevOps & Infrastructure**\n• **Data Engineering & Analytics**\n• **QA, Security & Support**\n\nTap one below to learn more.",
      links: [["See all services", "services.html"]],
      next: ["svc-web", "svc-mobile", "svc-ai", "svc-design", "svc-discovery", "svc-cloud", "svc-data", "svc-qa"] },

    { id: "svc-discovery", chip: "Product discovery",
      q: ["product discovery", "do you do strategy", "help me plan my product", "i have an idea where do i start", "discovery sprint", "can you validate my idea", "product strategy"],
      k: ["discovery", "strategy", "idea", "plan", "planning", "validate", "validation", "scope", "scoping", "roadmap", "workshop"],
      a: "**Product Discovery & Strategy** (usually 1–2 weeks) decides what to build before anyone builds it.\n\nYou get:\n• User & problem interviews\n• Success metrics agreed upfront\n• A scoped feature map (now / later / never)\n• An architecture outline\n• A fixed estimate and roadmap\n\nIf you're not sure where to start, this is the right first step.",
      links: [["Discovery details", "services.html#discovery"], ["Book a discovery call", CONTACT.calendly]],
      next: ["pricing", "timeline", "process"] },

    { id: "svc-design", chip: "UI/UX design",
      q: ["do you do ui ux design", "can you design my app", "product design", "website design", "figma design", "wireframes and prototypes", "redesign my app"],
      k: ["design", "designer", "ui", "ux", "uiux", "figma", "wireframe", "wireframes", "prototype", "prototypes", "interface", "redesign"],
      a: "**UI/UX & Product Design** (usually 2–4 weeks): research-led flows, wireframes, high-fidelity UI and a design system your engineers can build from. Prototypes are tested with real users before they become expensive code.\n\nTools: Figma, FigJam, Framer, Storybook.",
      links: [["Design details", "services.html#design"]],
      next: ["svc-web", "svc-mobile", "pricing"] },

    { id: "svc-web", chip: "Web app development",
      q: ["do you build web apps", "web application development", "can you build a website", "saas platform development", "build a dashboard", "react next js development", "web portal", "online store website", "ecommerce website"],
      k: ["web", "website", "webapp", "web-app", "saas", "platform", "portal", "dashboard", "react", "nextjs", "next.js", "node", "frontend", "backend", "fullstack", "api"],
      a: "**Web App Development** (usually 6–16 weeks): production-grade web apps and SaaS platforms, including front end, back end, APIs, auth, billing and admin dashboards. We plan the architecture for the load you'll have in 18 months, not just launch day.\n\nStack: React, Next.js, Node.js, Python, PostgreSQL.",
      links: [["Web development", "services.html#web"], ["SaaS products", "what-we-build.html#saas-products"]],
      next: ["svc-mvp", "pricing", "timeline"] },

    { id: "svc-mobile", chip: "Mobile apps",
      q: ["do you build mobile apps", "ios and android app", "can you make an app", "react native or flutter", "app store submission", "mobile application development"],
      k: ["mobile", "app", "apps", "ios", "android", "iphone", "flutter", "react native", "swift", "kotlin", "playstore", "appstore"],
      a: "**Mobile App Development** (usually 8–16 weeks): cross-platform and native iOS & Android apps with offline support, push notifications and smooth performance. We handle App Store and Google Play submission and connect the app to the same back end as your web product.\n\nStack: React Native, Flutter, Swift, Kotlin.",
      links: [["Mobile development", "services.html#mobile"]],
      next: ["svc-web", "pricing", "timeline"] },

    { id: "svc-ai", chip: "AI products",
      q: ["do you build ai products", "can you add ai to my product", "chatbot development", "ai agent", "llm integration", "rag over our documents", "machine learning development", "build me an ai assistant"],
      k: ["ai", "artificial intelligence", "ml", "machine learning", "llm", "gpt", "openai", "claude", "chatbot", "bot", "agent", "agents", "rag", "automation", "genai", "langchain", "crm", "integrate", "integration", "integrations"],
      a: "**AI & Machine Learning** (usually 4–12 weeks): AI assistants, autonomous agents, RAG search over your own data, document & voice AI and workflow automation. We design the model, the data and the guardrails as one system, with evaluations so you know it works.\n\nWe only add AI where it creates real value. Often the first step is fixing the data underneath.",
      links: [["AI services", "services.html#ai"], ["AI products", "what-we-build.html#ai-products"]],
      next: ["only-ai", "svc-data", "pricing"] },

    { id: "svc-cloud", chip: "Cloud & DevOps",
      q: ["do you do devops", "cloud migration", "aws setup", "ci cd pipeline", "kubernetes docker", "server infrastructure", "hosting and deployment"],
      k: ["cloud", "devops", "aws", "gcp", "azure", "docker", "kubernetes", "terraform", "cicd", "ci/cd", "deployment", "hosting", "server", "servers", "infrastructure", "migration"],
      a: "**Cloud, DevOps & Infrastructure** (usually 2–8 weeks): cloud architecture, CI/CD, containers, monitoring and cost control, whether it's a first deployment or a migration off a fragile legacy setup.\n\nStack: AWS, GCP, Docker, Kubernetes, Terraform.",
      links: [["Cloud services", "services.html#cloud"]],
      next: ["svc-qa", "rescue", "pricing"] },

    { id: "svc-data", chip: "Data & analytics",
      q: ["data engineering", "build a data pipeline", "dashboards and reporting", "business intelligence", "data warehouse", "analytics setup"],
      k: ["data", "analytics", "pipeline", "pipelines", "etl", "elt", "warehouse", "bigquery", "dbt", "airflow", "bi", "reporting", "reports", "metabase"],
      a: "**Data Engineering & Analytics** (usually 3–10 weeks): pipelines, warehouses and dashboards that replace spreadsheets and guesswork. Clean data is usually the first thing an AI feature needs, so we often fix this layer first.\n\nStack: BigQuery, dbt, Airflow, Metabase.",
      links: [["Data services", "services.html#data"]],
      next: ["svc-ai", "pricing"] },

    { id: "svc-qa", chip: "QA, security & support",
      q: ["do you provide support after launch", "maintenance and support", "qa testing", "security review", "bug fixing", "performance optimization", "ongoing support"],
      k: ["qa", "testing", "test", "tests", "security", "secure", "pentest", "bugs", "bug", "maintenance", "maintain", "support", "monitoring", "performance", "after launch", "post launch"],
      a: "**QA, Security & Support** (ongoing): automated testing, security reviews, performance tuning, monitoring and monthly improvement cycles.\n\nLaunch isn't where we stop. We monitor, fix and improve the product while your team focuses on growth.",
      links: [["QA & support", "services.html#qa"]],
      next: ["code-ownership", "pricing"] },

    { id: "svc-mvp", chip: "MVP development",
      q: ["can you build an mvp", "minimum viable product", "i am a startup founder", "build my first version", "prototype to launch", "startup app development"],
      k: ["mvp", "startup", "start-up", "founder", "founders", "first version", "launch", "early stage", "pre-seed", "seed"],
      a: "Yes. **MVP development** is one of our most common starting points. We begin with discovery so the first version tests the riskiest assumption, not every feature on the wish list. Then we design, build and launch it in two-week sprints with a live demo every sprint.\n\nSmall, early or messy projects are exactly who we're built for.",
      links: [["MVP development", "what-we-build.html#mvp-development"]],
      next: ["svc-discovery", "pricing", "timeline"] },

    { id: "rescue", chip: "Take over an existing project",
      q: ["can you take over a project another team started", "my previous developer left", "fix my existing app", "rescue project", "modernize legacy software", "my project is a mess", "improve old system"],
      k: ["takeover", "take over", "existing", "legacy", "rescue", "fix", "broken", "mess", "modernize", "modernise", "modernization", "refactor", "rewrite", "old", "previous developer", "agency left"],
      a: "Yes. **Rescue and modernization** projects are a common way engagements start. We audit what's there, map what's load-bearing, and tell you honestly what to keep, what to fix and what to rebuild, before touching anything.",
      links: [["Product modernization", "what-we-build.html#product-modernization"]],
      next: ["svc-qa", "pricing", "contact"] },

    { id: "only-ai", chip: "Do you only build AI?",
      q: ["do you only build ai products", "do you do non ai projects", "is everything ai", "regular software too"],
      k: ["only ai", "non-ai", "without ai", "normal app", "regular"],
      a: "No. We build web, mobile, data and cloud products too. We're AI-native in **how we work**, but we only add AI to your product where it creates real value.",
      links: [["All services", "services.html"]],
      next: ["services", "svc-ai"] },

    { id: "industries", chip: "Which industries do you serve?",
      q: ["which industries do you work with", "do you work in healthcare", "industries you serve", "do you have fintech experience", "do you work with ecommerce"],
      k: ["industry", "industries", "sector", "sectors", "domain", "healthcare", "fintech", "finance", "ecommerce", "e-commerce", "logistics", "education", "edtech", "real estate", "proptech", "automotive", "travel", "hospitality", "food", "manufacturing", "legal", "agriculture", "media", "nonprofit", "erp", "enterprise"],
      a: "We work across 16 sectors, including **Healthcare, Fintech & Banking, E-commerce & Retail, Logistics, Education, Real Estate, Automotive, Travel & Hospitality, Food & Delivery, Manufacturing, Legal, Agriculture, Media, Nonprofit, B2B SaaS and Enterprise/ERP**.\n\nThe discipline is the same everywhere: understand the domain first, then build what it actually needs.",
      links: [["Industries", "index.html#industries"], ["Our work", "our-work.html"]],
      next: ["case-studies", "contact"] },

    /* ---------------- Process ---------------- */
    { id: "process", chip: "How do you work?",
      q: ["how do you work", "what is your process", "development process", "how does a project run", "what are the steps", "five questions", "your methodology"],
      k: ["process", "work", "working", "steps", "methodology", "approach", "workflow", "sprint", "sprints", "agile", "phases", "five questions", "5 questions"],
      a: "Every project follows five phases:\n• **Discover** (week 1–2): five questions answered with you: users, problem, success, scope.\n• **Design** (week 2–5): flows, UI and architecture, validated with real users.\n• **Build** (2-week sprints): working software every sprint, demoed to you live.\n• **Launch**: testing, security checks and a calm, rehearsed release.\n• **Grow** (ongoing): we measure against the success metric and keep improving.",
      links: [["How we work", "how-we-work.html"]],
      next: ["involvement", "models", "timeline"] },

    { id: "models", chip: "Engagement models",
      q: ["what are your engagement models", "how can we work together", "plans and packages", "do you offer packages", "hiring models", "contract types"],
      k: ["engagement", "models", "model", "plan", "plans", "package", "packages", "contract", "options"],
      a: "Three ways to work with us:\n• **Discovery Sprint** (1–2 weeks): for when you need clarity before committing a build budget.\n• **Build My Product** (scoped per project): one accountable team designs, builds and launches end to end. *Most chosen.*\n• **Embed a Micro-Founder** (monthly): a senior engineer or AI expert joins your existing team.",
      links: [["Compare models", "services.html#engage"], ["How we work", "how-we-work.html#models"]],
      next: ["pricing", "embed", "which-service"] },

    { id: "embed", chip: "Work with our in-house team",
      q: ["can you work with our in house team", "staff augmentation", "embed an engineer in our team", "hire a dedicated developer", "we already have developers", "can i hire a senior engineer"],
      k: ["in-house", "inhouse", "our team", "embed", "embedded", "augmentation", "dedicated", "hire developer", "hire engineer", "outstaff", "extend team", "monthly"],
      a: "Yes. That's our **Embed a Micro-Founder** model. A senior engineer or AI expert joins your standups and tools, shapes scope and owns outcomes. It adds senior judgment to your team rather than just more hands. It's usually a flexible monthly arrangement.",
      links: [["Embed a micro-founder", "how-we-work.html#models"]],
      next: ["pricing", "micro-founder", "contact"] },

    { id: "which-service", chip: "Which service should I start with?",
      q: ["which service should i start with", "where do i begin", "not sure what i need", "what should i choose", "recommend a service"],
      k: ["start", "begin", "first step", "not sure", "confused", "recommend", "suggest", "choose"],
      a: "If you're not sure, start with a **Discovery Sprint**. In 1–2 weeks it answers what to build, what it will cost and how long it takes, before you commit a full budget.",
      links: [["Book a discovery call", CONTACT.calendly]],
      next: ["svc-discovery", "pricing"] },

    { id: "involvement", chip: "How involved do I need to be?",
      q: ["how involved do i need to be", "what time commitment is needed from me", "will i get updates", "how do you communicate", "progress updates"],
      k: ["involved", "involvement", "time commitment", "updates", "communication", "communicate", "meetings", "demo", "demos", "report", "reporting", "standup"],
      a: "About **an hour a week**: a sprint demo every two weeks and quick decisions when they matter. You have direct access to your micro-founder throughout, with no account manager in between.",
      links: [["How we work", "how-we-work.html"]],
      next: ["process", "timeline"] },

    { id: "timeline", chip: "How long does a project take?",
      q: ["how long does it take", "project timeline", "how fast can you deliver", "when can you start", "delivery time", "how many weeks to build an app", "deadline"],
      k: ["time", "timeline", "timelines", "duration", "long", "weeks", "months", "fast", "quick", "quickly", "deadline", "deliver", "delivery", "eta", "when"],
      a: "It depends on scope. Typical ranges:\n• Discovery: **1–2 weeks**\n• Design: **2–4 weeks**\n• Web app: **6–16 weeks**\n• Mobile app: **8–16 weeks**\n• AI feature/product: **4–12 weeks**\n\nYou get a fixed estimate and roadmap at the end of discovery, before the build starts.",
      links: [["Book a call to scope it", CONTACT.calendly]],
      next: ["pricing", "process"] },

    /* ---------------- Commercials ---------------- */
    { id: "pricing", chip: "How much does it cost?",
      q: ["how much does it cost", "what are your prices", "pricing", "how much for an app", "what is your hourly rate", "project cost estimate", "how much will my website cost", "budget"],
      k: ["price", "prices", "pricing", "cost", "costs", "charge", "charges", "rate", "rates", "hourly", "budget", "quote", "quotation", "estimate", "fee", "fees", "expensive", "cheap", "affordable", "payment", "pay", "dollar", "usd", "money", "invest"],
      a: "It depends on the model:\n• **Build My Product** is scoped per project after discovery.\n• **Embed a Micro-Founder** is a monthly arrangement.\n• A **Discovery Sprint** gives you a fixed build estimate in 1–2 weeks.\n\n**No hidden charges:** the quote is the price. For a number for your project, a short call with Ayesha is the fastest route.",
      links: [["Get an estimate", "contact.html"], ["Book a 30-min call", CONTACT.calendly]],
      next: ["models", "timeline", "hidden-charges"] },

    { id: "hidden-charges", chip: "Any hidden charges?",
      q: ["are there hidden charges", "any extra costs", "will the price change later", "is the quote final"],
      k: ["hidden", "extra", "additional", "surprise", "final price", "fixed price"],
      a: "No. **The quote is the price.** We protect your budget like our own, and any change in scope is agreed with you before it's built, never billed as a surprise.",
      links: [["Pricing models", "services.html#engage"]],
      next: ["pricing", "code-ownership"] },

    { id: "code-ownership", chip: "Do we own the code?",
      q: ["do we own the code", "who owns the ip", "intellectual property", "source code ownership", "will i get the source code", "vendor lock in"],
      k: ["own", "ownership", "ip", "intellectual property", "source code", "code", "lock-in", "lockin", "buyout", "handover", "hand-over", "repository", "github"],
      a: "Yes, **completely**. The code and IP are yours when the engagement ends. No holdback, no vendor lock-in, no buyout fee.",
      links: [["Read the FAQs", "faqs.html"]],
      next: ["nda", "svc-qa"] },

    { id: "nda", chip: "Will you sign an NDA?",
      q: ["will you sign an nda", "is my idea safe", "confidentiality", "non disclosure agreement", "how do you protect my idea"],
      k: ["nda", "confidential", "confidentiality", "privacy", "secret", "safe", "protect", "non-disclosure", "agreement"],
      a: "Yes, **as a matter of course**, signed before any real conversation about your product. You don't have to ask.",
      links: [["Contact us", "contact.html"]],
      next: ["code-ownership", "contact"] },

    /* ---------------- Proof & people ---------------- */
    { id: "case-studies", chip: "Show me your work",
      q: ["show me your work", "case studies", "portfolio", "previous projects", "who are your clients", "examples of your work", "what have you built"],
      k: ["portfolio", "case", "cases", "case study", "case studies", "work", "projects", "examples", "clients", "client", "previous", "past", "gratefully", "suuvo", "revora", "cloaked", "bloomstack"],
      a: "We've helped build products like **gratefully.ai, suuvo, REVORA, Cloaked and bloomstack**, across healthcare, fintech & identity, nonprofit, logistics and commerce.\n\nEach case study breaks down the challenge, what we built and the result.",
      links: [["See our work", "our-work.html"]],
      next: ["industries", "contact"] },

    { id: "team", chip: "Who is on the team?",
      q: ["who is on your team", "who runs inoveys", "who is ayesha", "founders", "leadership", "meet the team", "how big is your team"],
      k: ["team", "people", "founder", "ceo", "leadership", "ayesha", "staff", "employees", "size", "who"],
      a: "Inoveys is a team of **senior engineers and AI specialists** (we call them micro-founders). **Ayesha** is your first point of contact. She reads and replies to every message herself.",
      links: [["The people", "the-people.html"]],
      next: ["micro-founder", "contact"] },

    { id: "location", chip: "Where are you located?",
      q: ["where are you located", "where is your office", "which country are you from", "do you work with clients in usa", "time zone", "do you work internationally"],
      k: ["location", "located", "office", "address", "country", "lahore", "pakistan", "usa", "us", "uk", "saudi", "ksa", "uae", "dubai", "timezone", "time zone", "international", "remote", "overseas"],
      a: "Our core delivery team is in **Lahore, Pakistan**. We work with founders and business leaders in the **US, UK, Saudi Arabia and the UAE**, with overlapping working hours for demos and decisions.",
      links: [["Contact", "contact.html"]],
      next: ["contact", "involvement"] },

    { id: "why-us", chip: "Why Inoveys over a big agency?",
      q: ["why should i choose you", "why not a bigger agency", "what makes you different", "why inoveys", "why not hire my own engineers", "are you just another ai company"],
      k: ["why", "different", "difference", "better", "compare", "agency", "agencies", "unique", "hype", "choose", "advantage"],
      a: "• **Direct access:** you talk to the person making the decisions, not an account manager.\n• **Senior-only:** the people in the pitch are the people building.\n• **Strategy first:** we'll question whether you're building the right thing, because speed on the wrong thing just burns money.\n• **You own everything:** code, IP, no lock-in.",
      links: [["Who we are", "who-we-are.html"], ["FAQs", "faqs.html"]],
      next: ["case-studies", "pricing"] },

    { id: "careers", chip: "Are you hiring?",
      q: ["are you hiring", "job openings", "can i apply for a job", "internship", "careers at inoveys", "i want to work with you"],
      k: ["job", "jobs", "career", "careers", "hiring", "vacancy", "vacancies", "apply", "application", "intern", "internship", "cv", "resume"],
      a: "We hire senior engineers and AI specialists who want to own outcomes, not tickets. Open roles and how to apply are on the Careers page.",
      links: [["Careers", "careers.html"]],
      next: ["team"] },

    { id: "blog", chip: "Do you have a blog?",
      q: ["do you have a blog", "articles", "insights", "resources"],
      k: ["blog", "article", "articles", "insights", "read", "resources", "guides"],
      a: "Yes. Our blog covers product strategy, AI and engineering, written by the people doing the work.",
      links: [["Read the blog", "blog.html"], ["FAQs", "faqs.html"]],
      next: ["about"] },

    /* ---------------- Contact ---------------- */
    { id: "contact", chip: "How do I contact you?",
      q: ["how do i contact you", "contact details", "how can i reach ayesha", "book a call", "schedule a meeting", "talk to sales", "phone number", "email address", "whatsapp number"],
      k: ["contact", "reach", "call", "phone", "number", "email", "mail", "whatsapp", "meeting", "meet", "schedule", "book", "booking", "calendly", "appointment", "talk", "speak", "consultation"],
      a: "You can reach **Ayesha** directly. She reads and replies to every message herself:\n• Email: **" + CONTACT.email + "**\n• Phone / WhatsApp: **" + CONTACT.phone + "**\n• Or book a free 30-minute call below.",
      links: [["Book a 30-min call", CONTACT.calendly], ["Contact page", CONTACT.page], ["WhatsApp", CONTACT.whatsapp]],
      next: ["pricing", "nda"] }
  ];

  /* Starter chips (shown when the chat opens). Page-aware: the key is the
     page's body class (page--services, page--contact …) or "home". */
  var starters = {
    _default: ["services", "pricing", "timeline", "@help", "case-studies", "contact"],
    home: ["about", "services", "pricing", "@help", "case-studies", "contact"],
    services: ["which-service", "svc-ai", "svc-web", "svc-mobile", "pricing", "@help"],
    build: ["svc-mvp", "svc-ai", "rescue", "pricing", "@help"],
    how: ["process", "models", "involvement", "timeline", "@help"],
    work: ["case-studies", "industries", "why-us", "@help"],
    people: ["team", "micro-founder", "careers", "@help"],
    faqs: ["code-ownership", "nda", "pricing", "location", "@help"],
    contact: ["contact", "pricing", "nda", "timeline"],
    careers: ["careers", "team", "@help"]
  };

  /* "I need help" menu: maps a visitor's goal to the right answer. */
  var helpMenu = [
    ["I have a new product idea", "svc-discovery"],
    ["I need an MVP built", "svc-mvp"],
    ["Fix or take over an existing project", "rescue"],
    ["Add AI to my product", "svc-ai"],
    ["Add a senior engineer to my team", "embed"],
    ["Get a price estimate", "pricing"],
    ["Talk to a human", "contact"]
  ];

  /* Word normalisation: any word on the left is treated as the canonical word.
     Includes common Roman-Urdu/Hindi words visitors type. */
  var synonyms = {
    cost: ["price", "prices", "pricing", "costs", "charge", "charges", "rate", "rates", "fee", "fees", "quote", "budget", "kitna", "kitne", "kitni", "paise", "paisa", "qeemat", "keemat", "rupees", "dollars", "kharcha", "kharch", "lagat", "lagega"],
    app: ["apps", "application", "applications"],
    website: ["site", "websites", "webpage", "landing"],
    contact: ["rabta", "raabta", "reach"],
    time: ["waqt", "din", "days", "duration"],
    ai: ["a.i", "artificial", "intelligence", "gpt", "chatgpt", "llm", "llms"],
    hire: ["hiring", "naukri"],
    mobile: ["android", "ios", "iphone"],
    help: ["madad"],
    build: ["banana", "banane", "banwana", "banwani", "banwana", "bnana", "bnwana", "banao", "bana"]
  };

  window.INOVEYS_KB = {
    version: "2026-12-02",
    contact: CONTACT,
    entries: entries,
    starters: starters,
    helpMenu: helpMenu,
    synonyms: synonyms
  };
})();
