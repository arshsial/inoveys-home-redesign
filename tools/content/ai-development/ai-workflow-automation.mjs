// AI Workflow Automation · copy from "AI Workflow Automation Page Sitemap" (Google Drive)
export default {
  slug: "ai-workflow-automation",
  name: "AI Workflow Automation",
  parentName: "AI Development",
  title: "AI Workflow Automation Agency",
  desc: "AI workflow automation that reads, sorts, moves, checks and follows up on work across your tools, with odd cases passed to a named person. Built from your real cases, every step logged.",
  image: "assets/img/pages/process-board.jpg",
  heroTitle: "AI workflow automation that starts with <em>how the work really runs</em>",
  lead: "We build workflows that read, sort, move, check and follow up on work across your tools, and pass the odd cases to a named person. A Micro-Founder watches how the work really runs before anything is automated. For founders and product teams in the US, UK, Saudi Arabia and the UAE.",
  heroCta2: "See what we build",
  strip: ["Built from your real cases", "Every step logged", "Odd cases go to a named person", "No hidden charges"],
  formQ: "Which process eats your week?",

  def: {
    h2: "The process on paper is not <em>the process people follow.</em>",
    p: [
      "AI workflow automation turns a repeated piece of work into steps that software runs: read the request, decide where it goes, update the right systems, chase the reply. The AI part covers the steps that used to need a person to read something, such as an email, a free-text form or a messy attachment. An AI automation agency, or any team that does this work, is judged on one thing: what happens to the cases that do not fit.",
      "So we start by <span class=\"hl\">watching the work, not by reading the process document</span>. We collect real past cases, the awkward ones included, and count how many leave the plain path. Then we automate the plain path, and build a clear place for the rest to go, with a named person to pick them up.",
    ],
    fit: [
      "The same work repeats every week, in roughly the same few steps.",
      "Inputs arrive as text, files or messages, not as tidy fields.",
      "Someone can say what “done correctly” looks like.",
      "You can share twenty or more real past cases, including the messy ones.",
    ],
    notFit: [
      "The process changes every week. Settle it first, then automate it.",
      "The route is not known in advance and the system must choose its own steps. See <a href=\"/services/ai-agent-development/\">AI Agent Development</a>.",
      "The whole job is a judgement a person must own. Automate the preparation, not the decision.",
    ],
    stats: [
      ["45%", "About 45% of the activities people are paid to do could be automated with technology already demonstrated, but fewer than 5% of occupations could be automated entirely. Automate activities, not jobs.", "McKinsey Global Institute, “A future that works”, 2017"],
      ["1 key", "The standard fix for a step that may run twice is a unique key per operation, so a retry returns the first result and never repeats the action. Without it, a workflow can charge or send twice.", "Stripe API documentation, idempotent requests"],
      ["Human review", "In the UK, the ICO’s guidance on solely automated decisions with legal or similarly significant effects lists safeguards that include human intervention and the right to contest.", "ICO, automated decision-making guidance (draft update, 31 March 2026)"],
    ],
    note: "Three things decide a good automation: what to automate, what must run only once, and who looks at the rest.",
  },

  build: {
    h2: "Six kinds of repeated work, <em>handed to software.</em>",
    p: "Pick by the work that repeats in your week, not by the tool.",
    items: [
      ["tag", "Intake and sorting", "Emails, forms and requests are read, labelled and sent to the right person or queue the moment they arrive."],
      ["plug", "Moving data between your tools", "Details from a message or form are checked and written into your CRM, finance or support system, without retyping."],
      ["check", "Approvals with a person in the loop", "The workflow prepares the decision and waits for a named approver. Nothing goes out until they say yes."],
      ["refresh", "Follow-ups and reminders", "Chases late replies, unpaid items and open tasks, on the schedule you set, and stops when the person answers."],
      ["chart", "Scheduled checks and reports", "Runs the same check every day or week, and sends a short report or an alert only when something is off."],
      ["clock", "Workflows that can wait", "Jobs that pause for a reply, a payment or an approval for days, and pick up exactly where they stopped."],
    ],
    note: "If a workflow needs to choose its own steps, see <a href=\"/services/ai-agent-development/\">AI Agent Development</a>. If the work starts as a conversation, see <a href=\"/services/ai-chatbot-development/\">AI Chatbot Development</a>.",
    cta: "Send us twenty real cases of one process. We will tell you <span>how much of it is a plain path</span> and how much is an exception.",
  },

  uses: {
    h2: "Where the paperwork <em>piles up first.</em>",
    p: "Healthcare and fintech first, because every step there needs a record of what happened and who approved it.",
    items: [
      ["assets/img/work-emr.jpg", "Healthcare &amp; healthtech", "Referrals, intake forms and scheduling", "Sort incoming referrals, check forms for missing details, and chase patients for what is missing. Staff make every clinical call, and your clinical team decides what counts as one."],
      ["assets/img/work-kyc.jpg", "Fintech &amp; financial services", "Onboarding checks and reconciliation prep", "Gather documents, run the checks you define, and prepare matched records for a person to approve, with a log of every step. Your compliance team decides which decisions must stay human."],
      ["assets/img/industries/ecommerce.jpg", "E-commerce &amp; retail", "Returns, cancellations and order changes", "Requests arrive by email in many shapes. Each type gets its own routine, with a check before any refund or change and a person for the odd ones."],
      ["assets/img/out-accounting.jpg", "Professional services &amp; operations", "Client onboarding and invoice chasing", "Collect what a new client owes you, remind them politely, and tell the account owner only when something is stuck."],
    ],
  },

  how: {
    h2: "Watch the work. <em>Then automate the plain path.</em>",
    p: "Most of the effort goes into the cases that do not fit. We plan for them from day one.",
    lead: {
      h3: "The engineer who makes retries safe.",
      p: "A workflow touches money, messages and records, and sooner or later a step runs twice or stops halfway. That person decides what happens then, and builds it so a repeat does no harm. Before building, they ask the five questions.",
      qs: [
        ["Who are your users?", "Who does this work today, who approves it, and who sees the result?"],
        ["What problem are you solving?", "Slow turnaround, errors, or people stuck on copying and chasing?"],
        ["How will success be measured?", "Hours saved, cases finished without help, and errors found late."],
        ["What should be built now?", "One process, its plain path and its exception queue."],
        ["What can wait?", "Rare cases, extra systems and fancy reports."],
      ],
    },
    steps: [
      ["Shadow the real work", "Before any code", "We sit with the people who do it and collect twenty or more real cases, the awkward ones included.", "Process map as it really runs"],
      ["Count the exceptions", "Before any code", "We sort the cases: plain path, needs a check, needs a person. That share decides what is worth automating.", "Exception list with shares"],
      ["Automate the plain path", "First build", "One workflow, each step with a clear input and output, safe to repeat, and logged.", "Working workflow in your tools"],
      ["Build the exception queue", "Before launch", "Cases the workflow cannot settle go to a named person with the history attached, and nothing is lost.", "Queue and hand-off rules"],
      ["Run beside the person, then instead", "After launch", "The workflow runs in shadow mode first. We compare its work with theirs, then switch over.", "Shadow-mode report"],
    ],
  },

  get: {
    h2: "A process written down, <em>and a log of every run.</em>",
    p: "Each item can be read, replayed or counted.",
    link: "How a build runs",
    items: [
      ["A map of the real process", "The steps as people actually take them, with the shortcuts and workarounds written down."],
      ["An exception list", "The cases that leave the plain path, how often, and who handles each."],
      ["A working workflow", "Live in your tools, with each step safe to repeat."],
      ["A run log", "What each step did, when, and with what result, for every case."],
      ["A shadow-mode report", "The workflow’s work set against the team’s, case by case, before it takes over."],
      ["Alerts and a weekly look", "A message when a step fails, and a short review of what went to the exception queue."],
    ],
  },

  tech: {
    h2: "What our workflows <em>run on.</em>",
    p: "We use the lightest tool that does the job, and write code where rules, scale or an audit trail need it.",
    groups: [
      ["Language models", ["OpenAI", "Claude"]],
      ["Orchestration and tools", ["Temporal", "LangGraph", "LangChain", "MCP"]],
      ["Backend and data", ["Python (FastAPI, Django)", "Node.js", "NestJS", "PostgreSQL", "MongoDB", "Redis", "Supabase"]],
      ["Cloud", ["AWS", "Google Cloud", "Azure", "Docker", "Kubernetes"]],
    ],
  },

  work: {
    h2: "Three workflows <em>we have already built.</em>",
    p: "Different work, the same habit: clean inputs first, a person on the approvals, and every step visible.",
    items: [
      ["Approvals · Fundraising", "Sync first, then draft, then a person approves", "Gratefully AI works with donor history spread across a CRM. We rebuilt the data sync first, then the step that drafts outreach, which a person approves before anything is sent.", "Gratefully AI"],
      ["Multi-step work · ERP", "One big job, split into steps with one owner", "Bloomstack makes ERP software. We designed it so specialist steps report to one coordinator, and we planned how to test, release and watch it before building.", "Bloomstack"],
      ["Request types · E-commerce", "Many kinds of email, one routine for each", "PuppyPad, a pet care brand, receives customer emails of several kinds. Each kind has its own routine, with a check before any action, so the team handles only what is unusual.", "PuppyPad"],
    ],
  },

  banner: {
    img: "assets/img/pages/cta-whiteboard.jpg",
    h2: "Which process do you dread? <em>Show us twenty cases.</em>",
    p: "Send twenty real cases of one process, easy and awkward alike. We will tell you how much is plain path, how much needs a person, and what a first workflow would cover.",
  },

  more: {
    label: "More from AI Development",
    h2: "Automation is one route. <em>Check the others.</em>",
    p: "Some work does not fit a fixed set of steps. Here is how to tell, and where the other services sit.",
    items: [
      ["agent", "AI Agent Development", "Pick this if the system has to choose its own steps across your tools.", "/services/ai-agent-development/"],
      ["chat", "AI Chatbot Development", "Pick this if the work starts as a typed conversation with a customer or colleague.", "/services/ai-chatbot-development/"],
      ["mic", "Voice AI & Conversational AI", "Pick this if the work starts as a phone call.", "/services/ai-development/voice-ai-conversational-ai/"],
      ["doc", "RAG & Knowledge Systems", "Pick this if the job is answering from a large library with sources.", "/services/rag-knowledge-systems/"],
      ["spark", "Generative AI & LLM Development", "Pick this if you want AI that drafts or summarises inside your product.", "/services/generative-ai-llm-development/"],
      ["scan", "Document AI & OCR", "Pick this if the main job is reading scanned pages, forms or PDFs.", "/services/ai-development/document-ai-ocr/"],
      ["eye", "Computer Vision & Machine Learning", "Pick this if the input is images, video or sensor data.", "/services/ai-development/computer-vision-machine-learning/"],
    ],
    dark: { h3: "AI Development", p: "All eight AI services, side by side.", href: "/services/ai-development/" },
    note: "Rather have this skill inside your own team? A Micro-Founder can join it. <a href=\"/hire-micro-founders/\">Hire Micro-Founders →</a>",
  },

  faq: {
    h2: "Questions about <em>AI workflow automation.</em>",
    items: [
      ["What does an AI automation agency actually do?", "It finds a repeated piece of work, builds software that does the plain version of it, and gives the odd cases to a person. The useful part is not the tool. It is the map of how the work really runs and the plan for what does not fit. We work this way: we watch the work, count the exceptions, automate the plain path, and build the queue for the rest."],
      ["How much does AI workflow automation cost?", "What drives cost: the number of steps, the systems involved, how messy the inputs are, and how many exceptions need their own route. A price comes once the process map exists, at the end of the free architecture design. No hidden charges."],
      ["Is automating a process worth it?", "It is when the work repeats often, the plain path covers most cases, and the time saved is more than the cost of keeping it running. Count how often it happens, how many minutes each case takes, and what share goes off the plain path. McKinsey’s research suggests that tasks, not whole jobs, are what can be automated, so we measure at that level."],
      ["Which process should we automate first?", "The one that repeats most often, has a clear definition of done, and does little harm when it goes wrong. A reminder or a sorting step is a good start. Anything that moves money or sends messages to customers comes later, with a person approving it. We pick it with you in the architecture design."],
      ["What happens when a step fails halfway?", "The workflow stops where it failed and picks up from there, without repeating the steps that already worked. We build each step so a repeat does no harm, using a unique key per operation, and we run long jobs on a system built to resume after a crash. Temporal, which we use, is designed for this. A failed case goes to the exception queue with its history."],
      ["Can a workflow make decisions about people?", "It can prepare them. Where a decision has legal or similarly significant effects on a person, the rules in some countries limit solely automated decisions. In the UK, the ICO lists safeguards that include human intervention and a way to contest. We design the approval step first and leave the call to a named person. Not legal advice."],
      ["Do we need a custom build, or can we use off-the-shelf automation tools?", "Off-the-shelf tools are enough for simple, low-risk chains of steps. Go custom when the work needs rules of your own, many systems, safe retries, a full log or an approval step. If a ready-made tool is enough, we say so."],
    ],
  },

  book: {
    h2: "Bring one problem. <em>Leave with a plan.</em>",
    p: "Half an hour with Ayesha, our Chief Revenue Officer. Describe the work that repeats. You leave with an honest view on whether it is worth automating, and what the free design would cover.",
    steps: [
      ["Describe the process.", "Who does it, how often, and where it hurts."],
      ["We look at the real cases.", "Plain path, checks, and exceptions."],
      ["We hand you a free architecture design.", "The workflow, its exception queue and a trial plan."],
    ],
  },
};
