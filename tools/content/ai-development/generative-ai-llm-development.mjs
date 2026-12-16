// Generative AI & LLM Development · copy from "Generative AI LLM Development Page" (Google Drive)
export default {
  slug: "generative-ai-llm-development",
  name: "Generative AI & LLM Development",
  parentName: "AI Development",
  title: "Generative AI & LLM Development Company",
  desc: "Generative AI development company: features that write, summarise and reason inside your product, scored on your own examples before any user sees them. Led by a Micro-Founder.",
  image: "assets/img/pages/tech-code-screen.jpg",
  heroTitle: "Generative AI development company for AI that is <em>measured, not guessed</em>",
  lead: "We build features that write, summarise and reason inside your product, and score them on your own examples before any user sees them. Our Micro-Founder, with language models already in live products, owns the build. For founders and product teams in the US, UK, Saudi Arabia and the UAE.",
  heroCta2: "See what we build",
  strip: ["Scored on your own examples", "Model chosen by test, not by brand", "Data rules set before the build", "No hidden charges"],
  formQ: "What should the model do for you?",

  def: {
    h2: "The model is the easy part. <em>Knowing it is good is the work.</em>",
    p: [
      "Generative AI development means building features where a large language model writes, summarises, sorts or reasons inside your product: the reply drafted for a support agent, the call turned into notes, the clause flagged in a contract. Our LLM development services cover everything around the model: choosing it, shaping the prompts, connecting your data, adding guardrails and checking the results.",
      "As a generative AI development company, the part we add is an exam. Before we pick a model or write a prompt, we collect real examples from your work and agree what a good answer looks like. <span class=\"hl\">How you will know the answer is good</span> then settles everything after it: which model, which method, and when it is ready to launch.",
    ],
    fit: [
      "The feature writes, summarises, sorts or reasons over text, and a person or a rule can check the result.",
      "You have examples of good and bad output, or can gather them with us.",
      "The inputs vary too much for templates or fixed rules.",
      "You know which mistakes you can live with and which you cannot.",
    ],
    notFit: [
      "The answer must be exact every time, such as a tax figure. Ordinary code does that better.",
      "Every answer has to be traceable to your own files. Start with <a href=\"/services/rag-knowledge-systems/\">RAG &amp; Knowledge Systems</a>.",
      "The software has to take actions in your tools. That is an AI agent.",
    ],
    stats: [
      ["84% to 51%", "GPT-4 told prime from composite numbers correctly 84% of the time in March 2023, and 51% of the time on the same questions in June. One maths task, one model name, two behaviours.", "Chen, Zaharia and Zou, Stanford and UC Berkeley, 2023"],
      ["Up to 76 points", "Same meaning, different formatting: one open-source model’s accuracy moved by up to 76 points. Across 50+ tasks and several models, the average gap was about 10 points.", "Sclar et al., ICLR 2024"],
      ["17% to 33%", "Legal research tools built on retrieval still made things up between 17% and 33% of the time in an independent Stanford test.", "Magesh et al., Stanford RegLab and HAI, 2024; Journal of Empirical Legal Studies, 2025"],
    ],
    note: "None of this is a reason to avoid generative AI. It is the reason to test it on your own cases, before launch and again after every model update.",
  },

  build: {
    h2: "What a language model can do <em>inside your product.</em>",
    p: "Our LLM development services come as six kinds of features, plus the tests that keep them honest. Pick by what the model has to do.",
    items: [
      ["doc", "Drafting and writing", "Replies, reports, descriptions and outreach in your tone. A person edits before anything is sent."],
      ["layers", "Summaries and extraction", "Long calls, threads and documents become short notes, or fields your product can store and search."],
      ["tag", "Classification and routing", "Tickets, leads and messages tagged by topic and urgency, then sent to the right queue."],
      ["spark", "Copilots inside your product", "A helper on the screen your users already work in, suggesting the next step."],
      ["target", "Model choice and fine-tuning", "Two or three models scored on your examples. Fine-tuning only if prompts and retrieval fall short."],
      ["shield", "Tests, guardrails and monitoring", "The scorecard, the safety checks and the dashboard that shows when quality slips."],
    ],
    note: "If the answers have to come from your files, see <a href=\"/services/rag-knowledge-systems/\">RAG &amp; Knowledge Systems</a>. If the software must act in your tools, see <a href=\"/services/ai-agent-development/\">AI Agent Development</a>. The free architecture design works out how they fit together.",
    cta: "Describe the feature and we will say <span>what we would test first</span>, and whether a model is the right tool.",
  },

  uses: {
    h2: "Where someone will read the output, <em>and care.</em>",
    p: "Healthcare and fintech first, because both check what they publish. Generative AI earns trust only when its output can be checked.",
    items: [
      ["assets/img/work-emr.jpg", "Healthcare &amp; healthtech", "Drafts for a clinician to sign", "In a JAMA study across five US hospitals, AI scribes cut documentation time by about 16 minutes a day, roughly 10% (2026). Real, and modest. That is why we measure, and why a clinician reviews every draft."],
      ["assets/img/out-accounting.jpg", "Fintech &amp; financial services", "Same rules, new tool", "FINRA says its rules apply to generative AI as they do to any technology, whether a firm builds the tool or buys it (Notice 24-09, 2024). We build the review step and the record. Your compliance team decides what it needs."],
      ["assets/img/industries/ecommerce.jpg", "E-commerce &amp; retail", "Catalogue-sized writing, checked against facts", "Product descriptions, review summaries and support replies by the thousand. Each is checked against your catalogue data, so an invented size or colour is caught before it goes live."],
      ["assets/img/industries/saas.jpg", "SaaS &amp; enterprise", "A feature your customers see as yours", "Reports, summaries and suggestions inside your product, written from each customer’s own data and rules, with one customer’s data kept apart from another’s."],
    ],
  },

  how: {
    h2: "Write the exam first. <em>Then pick the model.</em>",
    p: "The test is the brief. Every choice after it is settled by score, not by opinion.",
    lead: {
      h3: "The engineer who has read the bad outputs.",
      p: "Generative AI fails quietly: a confident wrong answer, a summary that drops the one clause that mattered, a prompt that worked until the model changed. Our Micro-Founders have caught these in live products. That person joins your calls, reads your test results and answers when quality slips. Before any code, they ask five questions.",
      qs: [
        ["Who are your users?", "Who sees the model’s words, and what does a wrong one cost them?"],
        ["What problem are you solving?", "Which task, how often, and how much of your team’s time does it take today?"],
        ["How will success be measured?", "Which examples count as a pass, which as a fail, and who has the final say?"],
        ["What should be built now?", "One feature, tried on one model first, with only the data it must see."],
        ["What can wait?", "More features, more languages, a custom model: later, once the first feature passes its test."],
      ],
    },
    steps: [
      ["Write the exam", "Before any code", "We collect real examples from your work, good and bad, and agree how each answer is scored.", "Test set and scorecard"],
      ["Pick the model by score", "Before any code", "Two or three models sit the same exam. We read score, speed and cost side by side.", "Model comparison"],
      ["Use the lightest method that passes", "First build", "Prompting first, then retrieval. Fine-tuning only if the score still falls short.", "Decision note"],
      ["Add the guardrails", "Before launch", "Checks on what goes in and what comes out, rules for private data, and a person wherever a mistake is costly.", "Guardrail rules"],
      ["Keep sitting the exam", "After launch", "A model update, a prompt change or a new data source is re-scored before it reaches your users.", "Live feature, dashboard, change log"],
    ],
  },

  get: {
    h2: "Numbers you can read, <em>and a log you can trust.</em>",
    p: "If we say it works, there is a score beside it.",
    items: [
      ["A test set and scorecard", "Real examples and a scoring method that you can rerun yourself."],
      ["A model comparison", "Score, speed and running cost for every model we tried, side by side."],
      ["A decision note", "Prompting, retrieval or fine-tuning, with the reason and the numbers behind it."],
      ["Guardrail rules", "What goes in, what comes out, what is masked and what a person reviews."],
      ["A working feature", "Inside your product, on your own data, with a dashboard for quality and cost."],
      ["A change log", "Every model, prompt and rule change, with the score before and after."],
    ],
  },

  tech: {
    h2: "What our language features <em>run on.</em>",
    p: "We choose the model after the test exists, and keep it swappable, because models change.",
    groups: [
      ["Models", ["OpenAI", "Claude"]],
      ["Orchestration and retrieval", ["LangChain", "LangGraph", "RAG", "Vector databases"]],
      ["Fine-tuning", ["PyTorch"]],
      ["Data and memory", ["PostgreSQL", "MongoDB", "Redis", "Supabase"]],
      ["Backend and cloud", ["Python (FastAPI, Django)", "Node.js", "NestJS", "AWS", "Google Cloud", "Azure", "Docker", "Kubernetes"]],
    ],
  },

  work: {
    h2: "Three builds, three ways of <em>keeping the model in check.</em>",
    p: "Only what is real: three products with a language model inside.",
    items: [
      ["Generation · Security consulting", "Rules in data, not in the model", "InfosecAgent lets security consultancies assess their clients against ISO 27001 and NIS2. Each consultancy gets its own workspace and a control library it can edit, so one AI follows different rules for each client. Releases to production are backed up and can be rolled back.", "InfosecAgent"],
      ["Drafting · Nonprofit", "A model you can swap, a person who approves", "Gratefully AI drafts donor outreach overnight, and nothing is sent until a person approves it. The system does not depend on one AI provider, so the model behind it can change.", "Gratefully AI"],
      ["Testing with clients · Business intelligence", "Tested with the client before it spreads", "Lemmata’s AI answers leaders’ questions in plain English from company data. Each one is tested with the client and adjusted on their feedback. More than ten such agents have been built for clients and run on Google Cloud.", "Lemmata"],
    ],
  },

  banner: {
    img: "assets/img/services/ai-team-screen.jpg",
    h2: "Got a feature in mind? <em>Let’s write its test first.</em>",
    p: "Describe what you want the model to do. We will say whether generative AI fits, what a good answer looks like and how we would score it.",
  },

  more: {
    label: "More from AI Development",
    h2: "Pick the service by the job, <em>not by the model.</em>",
    p: "If the job sits in a neighbouring service, we will say so on the first call. Here is how to tell them apart, and the page that holds all eight.",
    items: [
      ["agent", "AI Agent Development", "Pick this if the software must do things in your tools, not only write.", "/services/ai-agent-development/"],
      ["doc", "RAG & Knowledge Systems", "Pick this if the model keeps getting facts about your business wrong.", "/services/rag-knowledge-systems/"],
      ["chat", "AI Chatbot Development", "Pick this if people will talk to it in a chat window, on the web or on WhatsApp.", "/services/ai-chatbot-development/"],
      ["mic", "Voice AI & Conversational AI", "Pick this if people will talk to it out loud.", "/services/ai-development/voice-ai-conversational-ai/"],
      ["flow", "AI Workflow Automation", "Pick this if a fixed process needs one smart step, such as reading an email.", "/services/ai-development/ai-workflow-automation/"],
      ["scan", "Document AI & OCR", "Pick this if the work starts with paper, PDFs or scanned forms.", "/services/ai-development/document-ai-ocr/"],
      ["eye", "Computer Vision & Machine Learning", "Pick this if you need to predict from numbers or images, not write text.", "/services/ai-development/computer-vision-machine-learning/"],
    ],
    dark: { h3: "AI Development", p: "Where all eight services sit, and how to choose between them.", href: "/services/ai-development/" },
    note: "Need a language-model engineer on your own team? A Micro-Founder can join it. <a href=\"/hire-micro-founders/\">Hire Micro-Founders →</a>",
  },

  faq: {
    h2: "Questions <em>about generative AI.</em>",
    items: [
      ["What does a generative AI development company do?", "A generative AI development company builds features powered by large language models and makes them reliable enough to ship. Our LLM development services cover choosing the model, writing and testing prompts, connecting your data, adding guardrails and watching quality after launch. The model is one part of that list. The test that tells you whether it works is the part we start with."],
      ["How do you choose between GPT, Claude and other models?", "By score on your own examples, then by speed and cost, never by brand. We work with OpenAI and Claude models, run two or three through the same test and read the results side by side. A cheaper model that passes beats a dearer one that also passes. Then we keep the model swappable, because the best choice today may not be the best choice next year."],
      ["Do we need fine-tuning, or are prompts and retrieval enough?", "Start with the lightest method and move up only when the score demands it. Prompting is fastest. Retrieval (RAG) brings in your own documents. Fine-tuning changes the model itself, and usually earns its place when you need a fixed style or format. For adding facts, retrieval won in a 2024 Microsoft study: RAG consistently beat fine-tuning on knowledge the model had seen and on knowledge it had not. If retrieval is what you need, see <a href=\"/services/rag-knowledge-systems/\">RAG &amp; Knowledge Systems</a>."],
      ["How do you score what a generative AI feature writes?", "We turn “good” into a checklist and run it on real examples. A scorecard might check facts against your records, tone, format, length and whether a claim you ban has slipped in. Some checks run automatically, and a person reads a sample. We rerun it after every change to the model, the prompt or the data, and show you the before and after. One run proves little, because the same input can come back differently each time."],
      ["What happens to our data when it reaches a model provider?", "It depends on the provider’s terms and your settings, so we read them with you before anything is built. OpenAI states that data sent to its API has not been used for training since 1 March 2023 unless you opt in, and that abuse-monitoring logs are kept for up to 30 days by default. Anthropic’s commercial terms say it may not train models on customer content. Then your compliance team sets the rules and we build to them: what is masked, what is stored, what never leaves your systems. We also test against prompt injection, the first entry on OWASP’s list of LLM risks. Saudi Arabia’s SDAIA published generative AI guidelines in 2024, as guidance, not law."],
      ["What happens when the provider updates or retires a model?", "The feature can change even though you changed nothing, so we rerun the scorecard before any switch and record the result in a change log. Prices move too. Epoch AI estimates that the price of reaching a given performance level has fallen between 9 and 900 times a year, depending on the level. We keep the model behind a thin layer so it can be swapped, and we switch only when the new one scores at least as well on your examples."],
      ["Can’t we just use ChatGPT or a ready-made tool?", "Often yes, for internal or one-off work. Build your own when the feature lives inside your product, needs your data, has to follow your rules, or must serve many users at a predictable cost. A ready-made tool is a fair first test. If it already scores well on your examples, you may not need us. If it does not, we start from that score."],
    ],
  },

  book: {
    h2: "Bring the feature. <em>Meet the Micro-Founder who will write its test.</em>",
    p: "Half an hour with Ayesha, our Chief Revenue Officer. Tell her what you want the model to do. By the end you will know whether generative AI fits, what a good answer would look like, and what the free architecture design would cover.",
    steps: [
      ["Describe the feature.", "What goes in, what should come out, who reads it."],
      ["We draft the test.", "Examples, scoring and what good looks like, in plain language."],
      ["We hand you a free architecture design.", "Model options, the method, and what comes first."],
    ],
  },
};
