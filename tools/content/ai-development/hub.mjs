// AI Development (hub) · copy from "Inoveys AI Development Main Page" (Google Drive)
// Links use the doc's URLs; tools/build-pages.mjs maps them to local files.
export default {
  name: "AI Development",
  title: "AI Development Services",
  desc: "AI development services from Inoveys: eight AI services, each led by a Micro-Founder, for founders and product teams in the US, UK, Saudi Arabia and the UAE who want AI that ships.",
  image: "assets/img/pages/tech-circuit-board.jpg",
  heroTitle: "AI development services for products that have to <em>work after the demo</em>",
  lead: "Eight AI services, each led by a Micro-Founder who has solved this kind of problem before. For founders and product teams in the US, UK, Saudi Arabia and the UAE who want AI that ships, not another pilot.",
  heroCta2: "See the eight services",
  strip: ["8 AI services", "AI only where it earns its place", "Evaluation from day one", "No hidden charges"],
  formQ: "What do you want AI to do?",

  def: {
    h2: "The hard part of AI is deciding <em>where it belongs.</em>",
    p: [
      "Our AI development services put AI inside your product or your operations. A Micro-Founder runs each project: a senior engineer chosen because they have solved this kind of problem before. You speak to them directly, not to an account manager.",
      "What we add on top of the build is <span class=\"hl\">the decision before the build</span>: which job AI should do, whether your data can support it, and how you will know it works. If the answer is no, we say so.",
    ],
    fit: [
      "A task repeats, involves text, documents, images or calls, and someone can check whether an answer is right.",
      "You have a prototype or pilot that has not reached real users.",
      "Your data sits across several tools and nobody fully trusts it yet.",
      "You want to talk to the senior engineer who is building it.",
    ],
    notFit: [
      "A fixed rule, a spreadsheet or an off-the-shelf tool already does the job.",
      "You want a price before anything is decided. Any figure that early is a guess.",
      "You need a proof of concept to show a board, with no plan to ship it.",
    ],
    stats: [
      ["80%+", "By some estimates, more than 80% of AI projects fail, twice the rate of IT projects without AI.", "RAND Corporation, 2024"],
      ["50%+", "At least half of generative AI projects were abandoned after proof of concept by the end of 2025.", "Gartner"],
      ["40%+", "Over 40% of agentic AI projects are forecast to be cancelled by the end of 2027.", "Gartner, June 2025"],
    ],
    note: "RAND’s interviews with 65 data scientists and engineers keep returning to the same causes: a misunderstood problem, missing data, and chasing the technology instead of the problem.",
  },

  build: {
    h2: "Eight AI development services. <em>Pick by the job.</em>",
    p: "Start from what you need the AI to do. Each of our AI software development services has its own page with the detail.",
    items: [
      ["agent", "AI Agent Development", "For work that takes several steps and several tools: checking, deciding and acting, with a person approving what matters.", "/services/ai-development/ai-agent-development/"],
      ["spark", "Generative AI & LLM Development", "For features that write, summarise or reason over text inside your product, with quality measured before users see it.", "/services/ai-development/generative-ai-llm-development/"],
      ["doc", "RAG & Knowledge Systems", "For answers that must come from your own documents and data, with the source shown next to each one.", "/services/ai-development/rag-knowledge-systems/"],
      ["chat", "AI Chatbot Development", "For customer conversations on web chat, WhatsApp or email that resolve the request or hand over to a person cleanly.", "/services/ai-development/ai-chatbot-development/"],
      ["mic", "Voice AI & Conversational AI", "For phone lines, bookings and support calls that a voice agent can answer, or pass to a person when it cannot.", "/services/ai-development/voice-ai-conversational-ai/"],
      ["flow", "AI Workflow Automation", "For repetitive back-office work that follows the rules most days and needs judgement on the rest.", "/services/ai-development/ai-workflow-automation/"],
      ["scan", "Document AI & OCR", "For invoices, forms, contracts and scans that people retype today, turned into structured data that is checked.", "/services/ai-development/document-ai-ocr/"],
      ["eye", "Computer Vision & Machine Learning", "For images, video and predictions inside a product, fast enough that users never notice the AI.", "/services/ai-development/computer-vision-machine-learning/"],
    ],
    note: "Some jobs need two of these. Knowledge systems feed agents and chatbots, and reading documents feeds workflow automation. Your Micro-Founder maps the combination in the free architecture design.",
    cta: "Not sure which of the eight fits? <span>Describe the job</span> and we will tell you.",
  },

  uses: {
    h2: "AI looks different <em>in every industry.</em>",
    p: "Healthcare and fintech first: both are regulated, and wrong answers cost more.",
    items: [
      ["assets/img/work-emr.jpg", "Healthcare &amp; healthtech", "Start with the paperwork", "Staff lose hours to records and admin. 57% of US physicians surveyed named cutting that load AI’s biggest opportunity (AMA, 2024 survey)."],
      ["assets/img/out-accounting.jpg", "Fintech &amp; financial services", "Where oversight comes first", "86% of UK financial firms surveyed already use AI (Bank of England and FCA, 2026). The open question is oversight: who checks what it decides."],
      ["assets/img/industries/ecommerce.jpg", "E-commerce &amp; retail", "Conversations that stay consistent", "Customers write on many channels and expect the store to remember them. AI helps only if it keeps context and does not repeat itself."],
      ["assets/img/industries/saas.jpg", "SaaS &amp; enterprise", "AI inside the product", "Adding AI to software that already has users and rules means fitting what exists, not starting again."],
    ],
  },

  how: {
    h2: "How an AI project <em>runs.</em>",
    p: "AI projects fail in predictable places: the problem, the data, the cost. Each step below is there to catch one of them.",
    lead: {
      h3: "A Micro-Founder who has done this before.",
      p: "Your project is run by a Micro-Founder, hand-picked because they have already solved a problem like yours, not because they were free that week. In AI work that experience shows up in the unglamorous layers: retrieval, reliability, speed and running cost. You talk to them directly, and they ask five questions before any code.",
      qs: [
        ["Who are your users?", "Who reads the AI’s output, and what do they do without it today?"],
        ["What problem are you solving?", "Which job should AI do, and what is that job costing you now?"],
        ["How will success be measured?", "What does a good answer look like, how often can it be wrong, and who checks?"],
        ["What should be built now?", "One workflow or one body of knowledge, with the data it needs."],
        ["What can wait?", "More channels, more agents, fine-tuning: later, once the first job works."],
      ],
    },
    steps: [
      ["Check the job", "Before any code", "We ask the five questions, then test whether AI should do this job at all. Sometimes plain software, or a person, is the better answer.", "Written go or no-go on AI"],
      ["Check the data", "Before any code", "AI is only as useful as what it can read. We look at where your data lives, how clean it is and who may use it.", "Data readiness note"],
      ["Build the smallest version", "First build", "One job, one workflow, working inside your real tools. Small enough to judge with real users, not a demo.", "Working first version"],
      ["Measure before launch", "Before launch", "We agree how good and bad answers are scored, then test against that before anyone outside the team sees it.", "Evaluation results"],
      ["Launch and watch", "After launch", "We release it, watch real use and stay after launch. Costs, errors and drift show up in production, not in the pilot.", "Live, monitored system"],
    ],
  },

  get: {
    h2: "What you have <em>at the end.</em>",
    p: "Things you can open, read and run. Not a slide deck and a promise.",
    items: [
      ["A written plan", "How the system is structured, which tools it uses and what comes first."],
      ["A plain answer on AI", "Where AI belongs in your product, and where it does not."],
      ["A working system", "Running inside your product or tools, on your real data, not in a sandbox."],
      ["Evaluation you can read", "Test results for good and bad answers, so quality is visible before and after launch."],
      ["A direct line", "Direct contact with the senior engineer building it. No account manager in between."],
      ["Help after launch", "We stay after launch. Ayesha walks you through the support arrangement."],
    ],
  },

  tech: {
    h2: "What we build <em>AI with.</em>",
    p: "Picked after the job is clear, so the stack follows the problem.",
    groups: [
      ["Models and frameworks", ["OpenAI", "Claude", "PyTorch"]],
      ["Agents and orchestration", ["LangChain", "LangGraph", "Model Context Protocol (MCP)", "Temporal"]],
      ["Knowledge and memory", ["RAG", "Vector databases", "PostgreSQL", "Redis", "MongoDB", "Supabase"]],
      ["Voice and real time", ["LiveKit"]],
      ["Backend and cloud", ["Python (FastAPI, Django)", "Node.js", "NestJS", "AWS", "Google Cloud", "Azure", "Docker", "Kubernetes"]],
    ],
  },

  work: {
    h2: "Three AI problems we have <em>already worked on.</em>",
    p: "We are a young company. Here is the AI work we can already show.",
    items: [
      ["Agents · E-commerce", "Support that acts, with checks first", "PuppyPad, a US pet-care brand, needed AI to handle customer emails, refunds, returns and order changes. Every action passes safety checks first, and the team watches it all from one dashboard.", "PuppyPad"],
      ["Data agents · Business intelligence", "Ask in plain English. Get the company’s own numbers.", "Lemmata lets business leaders ask questions and get answers from their own data. Each agent is set up around the client’s business rules and data model, so the figures come from real records. A Micro-Founder has delivered more than ten client agents on it.", "Lemmata"],
      ["Document review · Security", "AI that checks documents against 38 controls", "InfosecAgent helps security consultancies assess clients against ISO 27001 and NIS2. The AI reads client documents and interview answers, checks them against 38 controls, then drafts gap reports and policy documents.", "InfosecAgent"],
    ],
  },

  banner: {
    img: "assets/img/services/ai-team-screen.jpg",
    h2: "Not sure AI belongs in your product? <em>Ask a Micro-Founder.</em>",
    p: "Tell us the job you want AI to do. We will tell you whether it suits AI, which of the eight services fits, and what we would decide first.",
  },

  more: {
    label: "Beyond AI",
    h2: "AI needs <em>more than a model.</em>",
    p: "Most AI work needs software around it and data and cloud underneath it. Your Micro-Founder leads all of it, so you are not coordinating three vendors.",
    items: [
      ["browser", "Software Development", "The product, portal or API the AI sits inside.", "/services/software-development/"],
      ["cloud", "Cloud, Data & DevOps", "Data pipelines, deployment and monitoring, including MLOps and LLMOps.", "/services/cloud-data-devops/"],
      ["people", "Hire Micro-Founders", "Bring a senior engineer into your existing team.", "/hire-micro-founders/"],
    ],
    dark: { h3: "All services", href: "/services/" },
  },

  faq: {
    h2: "Questions <em>before you start.</em>",
    items: [
      ["What do AI development services include?", "AI development services cover anything from one AI feature inside a product to a system that acts on a person’s behalf. Inoveys groups its AI software development services into eight areas: agents, language models, knowledge systems, chatbots, voice, workflow automation, document reading and OCR, and computer vision with machine learning."],
      ["How do I know if my business needs AI at all?", "Three signs it is worth testing: the task repeats, it involves text, documents, images or calls, and someone can check whether an answer is right. If none apply, a simpler tool may serve you better. Gartner analysts say using AI where it is not needed is the biggest drag on AI momentum."],
      ["How much do AI development services cost?", "It depends on the job, the state of your data, how many systems the AI must connect to, and how strictly its answers must be checked. We do not give a price before the job is defined, because an early figure would only be a guess. There are no hidden charges."],
      ["Why do so many AI projects fail, and how do you lower the risk?", "Most fail on the problem and the data, not the model. RAND’s interviews with 65 data scientists and engineers found misunderstood problems, missing data and technology-first thinking behind failures, and Gartner reports at least half of generative AI projects were abandoned after proof of concept. We lower the risk by checking the job, the data and the success measure before building."],
      ["How do you stop an AI system giving wrong answers?", "You cannot get to zero, so the work is to measure and contain mistakes. We agree how good and bad answers are scored before building, test against that before launch, ground answers in your own data where it matters, and keep a person approving anything that is costly to get wrong."],
      ["Should I hire an AI development company, a freelancer or build in-house?", "A freelancer fits a small, fixed brief. An in-house team fits when AI is your core product and you can hire senior people. An AI development company fits when the problem still needs deciding. Consulting alone stops at advice; we stay through the build and after launch, and a Micro-Founder can also join your team."],
      ["Can you build AI for healthcare or financial data?", "Yes. The first step is to find out which rules apply to your data and design around them with your compliance team. Where AI decisions affect people, such as patients or credit, we design for a person to review them."],
    ],
  },

  book: {
    h2: "Talk to the Micro-Founder <em>who would build it.</em>",
    p: "A 30-minute call with Ayesha, our Chief Revenue Officer. Bring the job you want AI to do. You leave knowing whether it suits AI, which service fits and what we would decide first.",
    steps: [
      ["Tell us the job.", "A few lines on what you want AI to do and what it touches."],
      ["We ask the five questions.", "Users, problem, success, what first, what can wait."],
      ["You get a free architecture design.", "A written plan, and a straight answer on whether AI belongs."],
    ],
  },
};
