// AI Agent Development · copy from "AI Agent Development Page" (Google Drive)
export default {
  slug: "ai-agent-development",
  name: "AI Agent Development",
  parentName: "AI Development",
  title: "AI Agent Development Services",
  desc: "AI agent development services from Inoveys: agents that plan, use your tools and finish multi-step work, inside limits you set, with every action on record. Run by a Micro-Founder.",
  image: "assets/img/services/ai-robot.jpg",
  heroTitle: "AI agent development services for agents that <em>know when to stop</em>",
  lead: "Agents that plan, use your tools and finish multi-step work, inside limits you set, with every action on record. Run by a Micro-Founder who has already shipped agents, for founders and product teams in the US, UK, Saudi Arabia and the UAE.",
  heroCta2: "See what we build",
  strip: ["Narrow permissions by default", "A person approves what matters", "Every action logged", "No hidden charges"],
  formQ: "What job should the agent do?",

  def: {
    h2: "A chatbot answers. <em>An agent does the work.</em>",
    p: [
      "Our AI agent development services build software that takes a goal, works out the steps, uses your tools and finishes the job: checks the order, updates the record, drafts the reply. One Micro-Founder owns it, from the first decision to the first week in production.",
      "What we add is the part many agent builds skip: <span class=\"hl\">what the agent may do alone, and what it must ask first</span>. We set permissions, approval points and stopping rules before it touches a live system, then test it on the cases that go wrong.",
    ],
    fit: [
      "The work has several steps across more than one tool, such as an inbox, a CRM and a store.",
      "The steps change with each case, so a fixed script keeps breaking.",
      "A wrong action can be caught, reversed or approved before it lands.",
      "Someone on your team can say what a good outcome looks like.",
    ],
    notFit: [
      "The steps never change. Plain automation is cheaper and steadier.",
      "The job is only answering questions. That is a chatbot or a knowledge system.",
      "A mistake cannot be undone and nobody can review it first.",
    ],
    stats: [
      ["58% to 35%", "Leading AI agents completed about 58% of single-turn CRM tasks, and about 35% when the task took several turns.", "Salesforce AI Research, CRMArena-Pro, 2025"],
      ["83%+", "Top agents passed 83% on workflow execution, the easiest skill tested. Agents do best on defined workflows.", "Salesforce AI Research, CRMArena-Pro, 2025"],
      ["Under 25%", "In a 2024 retail test, leading agents of the day got the same task right eight times in a row less than a quarter of the time.", "Sierra, tau-bench (ICLR 2025)"],
    ],
    note: "Benchmarks age fast, so read them for the pattern. Agents are strong when the workflow is defined, and weaker when a task is open-ended or has to come out the same every time. That is why we build around a workflow, not around a promise.",
  },

  build: {
    h2: "Six kinds of agents. <em>Each with a job and a limit.</em>",
    p: "Our AI agent development services cover six kinds of work. Pick by what the agent has to do.",
    items: [
      ["agent", "Task agents", "One job across your tools: read the inbox, check the CRM, draft the reply. A person approves anything a customer will see."],
      ["refresh", "Support and operations agents", "Refunds, returns, cancellations and order changes, with a check before every action that touches money."],
      ["route", "Multi-agent systems", "Specialist agents under one coordinator, for work too broad for a single model: retrieval, calculation, validation, handoffs."],
      ["chart", "Data agents", "Leaders ask in plain English. The agent answers from your own records, using your business rules and data model."],
      ["people", "Agents with approval steps", "The agent prepares, a person approves. For work where one wrong action is costly, such as payments or patient records."],
      ["layers", "Tools, memory and monitoring", "The parts around the agent: tool connections, memory across sessions, an action log and a dashboard your team can read."],
    ],
    note: "Many agents need retrieval behind them (see <a href=\"/services/rag-knowledge-systems/\">RAG &amp; Knowledge Systems</a>) or a chat front on top (see <a href=\"/services/ai-chatbot-development/\">AI Chatbot Development</a>). We scope the pair together in the free architecture design.",
    cta: "Got a job in mind? Describe it and we will say whether it needs <span>an agent</span>.",
  },

  uses: {
    h2: "Where agents <em>earn their place.</em>",
    p: "Healthcare and fintech lead. AI agents for business are judged by what they may do, not only what they can.",
    items: [
      ["assets/img/work-emr.jpg", "Healthcare &amp; healthtech", "Admin first, never the clinical call", "US practices complete 39 prior authorization requests per physician a week, about 13 hours of work (AMA, 2024 survey). An agent can prepare each case. A person decides."],
      ["assets/img/out-accounting.jpg", "Fintech &amp; financial services", "Agents recommend. People decide.", "80% of UK financial firms surveyed run agents that support decisions, and only 2% give agents broad autonomy (Bank of England and FCA, 2026). We build to that shape."],
      ["assets/img/industries/ecommerce.jpg", "E-commerce &amp; retail", "Support that can change an order", "Customers ask for refunds, returns and address changes on several channels. An agent makes the change within rules you set, and hands over the rest."],
      ["assets/img/industries/enterprise.jpg", "SaaS &amp; enterprise", "Agents inside the systems you run", "Sales, purchasing, inventory and accounting each have their own data and rules. Specialist agents work in each, and a coordinator routes every request."],
    ],
  },

  how: {
    h2: "From a job description <em>to a live agent.</em>",
    p: "We treat an agent like a new hire: a clear job, limited access, a trial period, and a review before it works alone.",
    lead: {
      h3: "The engineer who has watched an agent go wrong.",
      p: "Agents fail in ways demos hide: a reply sent twice, a thread lost between channels, a handoff to a person that drops the context. Our Micro-Founders have fixed these in live systems. You work with them directly, and they put five questions to you before any code is written.",
      qs: [
        ["Who are your users?", "Who gives the agent work, and who receives what it produces?"],
        ["What problem are you solving?", "Which job, in how many steps, and what does it cost you today?"],
        ["How will success be measured?", "What counts as done, how often may it be wrong, and who reviews it?"],
        ["What should be built now?", "One job, the two or three tools it needs, and a clear stopping point."],
        ["What can wait?", "More tools, more agents, more freedom: later, once the first one has earned it."],
      ],
    },
    steps: [
      ["Write the job description", "Before any code", "We list the trigger, the steps, the tools and who gets the result, and mark where a person must decide.", "Agent brief"],
      ["Set the limits", "Before any code", "Read-only where possible. Spending caps, approval points and stopping rules, written before the agent gets access.", "Permissions and approval rules"],
      ["Give it one real tool", "First build", "One workflow, connected to one or two of your systems. Small enough to judge, real enough to matter.", "Working agent in your stack"],
      ["Test the bad cases", "Before launch", "We run each task many times, replay your messiest inputs and try to make it misbehave. One good run proves little.", "Test pack with repeat-run results"],
      ["Trial period, then trust", "After launch", "It goes live with approvals on. As the log shows it behaving, we loosen them one at a time.", "Live agent, action log, dashboard"],
    ],
  },

  get: {
    h2: "What you can <em>open and check.</em>",
    p: "Documents, logs and a running agent. Nothing you have to take on trust.",
    items: [
      ["An agent brief", "The job, the tools, the limits and the approval points, in plain language your team can sign off."],
      ["A permissions map", "What the agent can read, write and spend, and nothing beyond that."],
      ["A working agent", "Connected to your own systems and tested on real cases, not left in a demo."],
      ["A test pack", "Repeat-run results and bad-case replays you can run again after every change."],
      ["An action log", "Every step the agent took, so your team can see, pause and override it."],
      ["Someone to ask", "The person who built it answers your questions, in any week, including after launch."],
    ],
  },

  tech: {
    h2: "What our agents <em>run on.</em>",
    p: "We choose the agentic framework after the workflow is clear, not before.",
    groups: [
      ["Models", ["OpenAI", "Claude"]],
      ["Agent frameworks and tool access", ["LangChain", "LangGraph", "Model Context Protocol (MCP)"]],
      ["Reliability and memory", ["Temporal", "Redis", "PostgreSQL", "MongoDB", "Supabase"]],
      ["Knowledge", ["RAG", "Vector databases"]],
      ["Backend and cloud", ["Python (FastAPI, Django)", "Node.js", "NestJS", "AWS", "Google Cloud", "Azure", "Docker", "Kubernetes"]],
    ],
  },

  work: {
    h2: "Three agents, <em>three different jobs.</em>",
    p: "We are a young company, so we show only what is real. Here are three agent projects.",
    items: [
      ["Multi-agent · ERP", "Splitting one big job between agents", "Bloomstack’s business software spans sales, purchasing, inventory, manufacturing and accounting. We designed specialist agents under one orchestrator, with validation before results reach the business.", "Bloomstack"],
      ["Actions · E-commerce", "Refunds with a safety check on each", "PuppyPad’s agents work through refunds, cancellations, returns and order changes. The lead AI engineer focuses on accuracy, safety and running cost, and approves every change before it goes live.", "PuppyPad"],
      ["Data agents · Business intelligence", "Answers that start from business rules", "Lemmata’s agents answer leaders’ questions from company data. Each starts from the client’s business rules and data model. A Micro-Founder has delivered more than ten, deployed and monitored on Google Cloud.", "Lemmata"],
    ],
  },

  banner: {
    img: "assets/img/services/ai-team-screen.jpg",
    h2: "Got a job for an agent? <em>Let’s decide what it may do.</em>",
    p: "Describe the job. We will say whether it needs an agent, plain automation or something else, and what we would limit first.",
  },

  more: {
    label: "More from AI Development",
    h2: "Sometimes the answer <em>is not an agent.</em>",
    p: "Your Micro-Founder will say so if another service fits better. Here is when to pick each of the others, and the page that holds all eight.",
    items: [
      ["spark", "Generative AI & LLM Development", "Pick this if the job is writing, summarising or reasoning inside a feature, with no actions to take.", "/services/generative-ai-llm-development/"],
      ["doc", "RAG & Knowledge Systems", "Pick this if the problem is answers from your own documents, with the source shown.", "/services/rag-knowledge-systems/"],
      ["chat", "AI Chatbot Development", "Pick this if customers mostly ask and the bot mostly answers, with a clean handover to a person.", "/services/ai-chatbot-development/"],
      ["mic", "Voice AI & Conversational AI", "Pick this if the work arrives as phone calls.", "/services/ai-development/voice-ai-conversational-ai/"],
      ["flow", "AI Workflow Automation", "Pick this if the steps are fixed and only some cases need judgement.", "/services/ai-development/ai-workflow-automation/"],
      ["scan", "Document AI & OCR", "Pick this if the input is invoices, forms or scans.", "/services/ai-development/document-ai-ocr/"],
      ["eye", "Computer Vision & Machine Learning", "Pick this if the input is images, video or numbers to predict from.", "/services/ai-development/computer-vision-machine-learning/"],
    ],
    dark: { h3: "AI Development", p: "All eight AI services, and how to choose between them.", href: "/services/ai-development/" },
    note: "Want to hire AI agent developers to work inside your own team? A Micro-Founder can join it. <a href=\"/hire-micro-founders/\">Hire Micro-Founders →</a>",
  },

  faq: {
    h2: "Questions <em>about agents.</em>",
    items: [
      ["What is an AI agent, and how is it different from a chatbot?", "An AI agent is software that takes a goal, plans the steps, uses tools such as your CRM or inbox, and acts to finish the job. A chatbot replies to a message. An agent can also do something about it. Anthropic describes workflows as paths set in code, and agents as systems where the model directs its own steps and tool use."],
      ["When do I need an agent, and when is plain automation enough?", "Use plain automation when the steps never change. Anthropic advises the simplest solution that works, which sometimes means no agent at all. Choose an agent when the steps depend on the case, such as reading a request, checking three systems and deciding what to do. If the job is only answering questions, a chatbot or a knowledge system fits better."],
      ["How much does AI agent development cost?", "Custom AI agent development depends on the job, not the label. The main drivers are how many systems the agent connects to, how much it may do without approval, how strictly it is tested, and what it costs to run, because agents make several model calls per task. Anthropic notes that agents trade cost and speed for better results. Our AI agent development services are quoted after the job is mapped. There are no hidden charges."],
      ["Can an AI agent be trusted to act on its own?", "Not without limits. OWASP names three root causes of damaging agent actions: too many functions, too many permissions and too much autonomy. So each agent gets only the access its job needs, high-impact actions wait for a person, permissions are enforced in your systems and not left to the prompt, and every action is logged."],
      ["What is a multi-agent system, and do I need one?", "A multi-agent system uses several specialist agents and one coordinator that routes each task. You rarely need one at the start. Begin with a single agent on a single workflow, and split it only when one agent has to handle retrieval, calculation, validation and handoffs and becomes unreliable. We designed this pattern for Bloomstack."],
      ["How do you test an AI agent before it acts on live systems?", "We test in a sandbox, run each task many times and replay your messiest real inputs. One good run proves little: in Sierra’s 2024 benchmark, success fell sharply when the same task was repeated eight times. Anthropic also recommends extensive sandbox testing with guardrails. You receive a test pack you can rerun after every change."],
      ["Should we build our first agent ourselves or hire an AI agent development company?", "You can build a first demo yourself, because agentic frameworks make that quick. Bring in help when the agent must touch live systems, cope with messy cases or stay inside rules. As an AI agent development company we stay on the project after launch too, or a Micro-Founder can join your team. If the product itself is not built yet, start with <a href=\"/services/mvp-development/\">MVP Development</a>."],
    ],
  },

  book: {
    h2: "Bring the job. <em>Meet the Micro-Founder who would build the agent.</em>",
    p: "Thirty minutes with Ayesha, our Chief Revenue Officer. Describe the job you want an agent to do. By the end you know whether it needs an agent, what we would limit first, and what the free architecture design covers. Think of it as AI agent consulting before any build.",
    steps: [
      ["Describe the job.", "What triggers it, which tools it touches, who receives the result."],
      ["We write the agent brief.", "The job, the tools and the limits, in plain language."],
      ["We hand you a free architecture design.", "How the agent is structured, what it may do and what comes first."],
    ],
  },
};
