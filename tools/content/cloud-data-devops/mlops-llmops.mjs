// MLOps & LLMOps · no Drive doc for this page; copy written in the same format as its siblings
export default {
  slug: "mlops-llmops",
  name: "MLOps & LLMOps",
  parentName: "Cloud, Data & DevOps",
  title: "MLOps & LLMOps Services",
  desc: "MLOps and LLMOps services: models and language-model features in production, watched against your own test cases and updated safely, with a way back.",
  image: "assets/img/services/ai-robot.jpg",
  heroTitle: "MLOps services that keep a live model <em>as good as the day it shipped</em>",
  lead: "We run machine-learning models and language-model features in production: tested on your own cases, watched as they run, and updated without surprises. A Micro-Founder leads it and answers to you directly. For founders and product teams in the US, UK, Saudi Arabia and the UAE.",
  heroCta2: "See what we build",
  strip: ["Your own test cases", "Every change scored first", "Cost and quality watched", "No hidden charges"],
  formQ: "Which model or AI feature is live, and what worries you about it?",

  def: {
    h2: "A model is never finished. <em>It is only watched or not.</em>",
    p: [
      "MLOps and LLMOps are the work of running models in production: versioning them, testing them, releasing them safely and watching what they do with real data. A Micro-Founder leads it and you talk to them directly.",
      "A model that scored well at launch can get worse quietly: the data changes, a provider updates its model, a prompt is edited. So we keep <span class=\"hl\">a set of your own test cases that every change must pass</span>, and we watch quality, cost and speed in production, not just whether it is up.",
    ],
    fit: [
      "A model or AI feature is live, and nobody checks its answers any more.",
      "A prompt or model change went out and something got worse.",
      "The monthly bill for model calls keeps rising.",
      "You cannot say which version of a model or prompt is running.",
    ],
    notFit: [
      "You have not built the AI feature yet. See <a href=\"/services/ai-development/\">AI Development</a>.",
      "The data feeding it is scattered or wrong. See <a href=\"/services/cloud-data-devops/data-engineering/\">Data Engineering &amp; ETL</a>.",
      "You want an ML engineer permanently on your own staff. See <a href=\"/hire-micro-founders/\">Hire Micro-Founders</a>.",
    ],
    stats: [
      ["A small fraction", "In real machine-learning systems, the model code is only a small part; the data, configuration, serving and monitoring around it make up most of the system.", "Sculley et al., Hidden Technical Debt in Machine Learning Systems, NeurIPS 2015"],
      ["#1", "Prompt injection is the first risk on OWASP’s list for applications built on large language models.", "OWASP Top 10 for LLM Applications"],
      ["Four functions", "NIST’s AI Risk Management Framework organizes the work into Govern, Map, Measure and Manage, and treats measuring as ongoing, not a launch step.", "NIST AI Risk Management Framework 1.0, 2023"],
    ],
    note: "These are a research paper, a risk ranking and a voluntary framework, not measurements of your system. We use them for one point: most of the work of a live model is around the model, and it does not stop at launch.",
  },

  build: {
    h2: "Six pieces of <em>model operations.</em>",
    p: "Most teams need two or three. The model that worries you most goes first.",
    items: [
      ["check", "A test set from your own cases", "Real examples with known good answers, scored automatically every time a model or prompt changes.", null, "Evaluate"],
      ["layers", "Versions for models and prompts", "Every model, prompt and setting versioned, so you can say what is running and go back to what worked.", null, "Version"],
      ["pipeline", "A safe release path", "Changes scored on the test set, tried on a small share of traffic, then rolled out or rolled back.", null, "Release"],
      ["gauge", "Quality, cost and speed monitoring", "Answer quality, cost per request and response time watched in production, with alerts on drift.", null, "Watch"],
      ["shield", "Guardrails and human review", "Checks on inputs and outputs, and a person in the loop where a wrong answer would cost money or trust.", null, "Guard"],
      ["db", "Data and feedback loops", "Real usage and corrections collected safely, so the next version is tested on what users actually ask.", null, "Learn"],
    ],
    note: "Building the AI feature itself is on the <a href=\"/services/ai-development/\">AI Development</a> pages. The data feeding it is on the <a href=\"/services/cloud-data-devops/data-engineering/\">Data Engineering</a> page.",
    cta: "Not sure your model is still good? Send us ten real cases and <span>we will show how we would score them</span>.",
  },

  uses: {
    h2: "Where a wrong answer <em>costs the most.</em>",
    p: "Healthcare and fintech first, where a model’s output can affect a record or a payment.",
    items: [
      ["assets/img/work-emr.jpg", "Healthcare &amp; healthtech", "A person checks before it counts", "Model output reviewed by staff before it touches a record, inside the rules your compliance team sets."],
      ["assets/img/out-accounting.jpg", "Fintech &amp; financial services", "Every decision can be traced", "Which model and version produced each result, recorded so a decision can be explained later."],
      ["assets/img/industries/ecommerce.jpg", "Marketplaces &amp; e-commerce", "Support that stays on script", "AI replies and actions checked against your policies, with a cost per conversation you can see."],
      ["assets/img/industries/saas.jpg", "SaaS &amp; B2B tools", "AI features that do not drift", "Language-model features scored on every change, so an update from the provider does not quietly break them."],
    ],
  },

  how: {
    h2: "Five steps, <em>tests first.</em>",
    p: "Collect your cases, score today’s model, version everything, release in small steps, then watch.",
    lead: {
      h3: "The engineer who checks the answers, not just the uptime.",
      p: "A senior Micro-Founder leads this, someone who has watched a live model get quietly worse. Before changing anything, they ask you five questions.",
      qs: [
        ["Who are your users?", "Who sees the model’s output, and what do they do with it?"],
        ["What problem are you solving?", "Falling quality, rising cost, risky changes or no idea what is running."],
        ["How will success be measured?", "Test-set score, cost per request, response time, complaints."],
        ["What should be built now?", "A test set and monitoring for the model that matters most."],
        ["What can wait?", "Automatic retraining and extra models, until the basics are in place."],
      ],
    },
    steps: [
      ["Collect your real cases", "Before any change", "Real inputs with known good answers, including the hard and embarrassing ones, agreed with the people who use the output.", "Test set"],
      ["Score what runs today", "Before any change", "Today’s model and prompts scored on the test set, with cost and speed, so every later change has a baseline.", "Baseline score"],
      ["Version everything", "First build", "Models, prompts, settings and data versions recorded, so you can say what is running and go back.", "Version record"],
      ["Release in small steps", "Before rollout", "Each change scored first, tried on a small share of traffic, then rolled out or rolled back.", "Release path"],
      ["Watch, then hand over", "After launch", "Quality, cost and speed watched in production, with alerts and a runbook for whoever is on call.", "Monitoring and runbook"],
    ],
  },

  get: {
    h2: "What lets you <em>trust a live model.</em>",
    p: "Each item is written so a new engineer can use it in their first week.",
    items: [
      ["A test set", "Your own cases with known good answers, kept with your code."],
      ["A baseline score", "How today’s model does on the test set, with cost and speed."],
      ["A version record", "Which model, prompt and settings are running, and what ran before."],
      ["A release path", "Changes scored, tried on a little traffic, then rolled out or back."],
      ["Monitoring and alerts", "Quality, cost and speed in production, sent to a named person."],
      ["A runbook", "What to check, what to roll back and who to call when answers go wrong."],
    ],
  },

  tech: {
    h2: "Tools for models <em>in production.</em>",
    p: "We work with the model providers and clouds you already use.",
    groups: [
      ["Code around the model", ["Python (FastAPI, Django)", "Node.js", "Temporal"]],
      ["Data", ["PostgreSQL", "MongoDB", "Redis", "Supabase"]],
      ["Packaging and running", ["Docker", "Kubernetes"]],
      ["Cloud", ["AWS", "Google Cloud", "Azure"]],
    ],
  },

  work: {
    h2: "Three AI products <em>we helped keep honest.</em>",
    p: "Each shows a habit we would bring to any live model.",
    items: [
      ["Watched in production", "Live on Google Cloud, with someone watching", "Lemmata’s assistants answer leaders’ questions from company data. They were deployed to Google Cloud and monitored there, and adjusted once each client had used them.", "Lemmata"],
      ["Checks before action", "AI actions that pass a check first", "PuppyPad’s AI handles refunds, cancellations and returns. Each action passes safety checks first, with a dashboard where the team watches it.", "PuppyPad"],
      ["A person approves", "Drafts a person signs off", "Gratefully AI drafts donor outreach from CRM data. The data was fixed first, and a person approves every draft before it reaches a donor.", "Gratefully AI"],
    ],
  },

  banner: {
    img: "assets/img/services/ai-team-screen.jpg",
    h2: "Send us ten real cases. <em>We will show how your model does on them.</em>",
    p: "Share what the model does, a handful of real inputs and what a good answer looks like. You get a first test set and a sense of where it stands.",
  },

  more: {
    label: "More from Cloud, Data & DevOps",
    h2: "If the model is not the problem, <em>one of these may be.</em>",
    p: "Choose by what is hurting.",
    items: [
      ["compass", "Cloud Architecture & Deployment", "Pick this if you have not decided where things run or what must survive a failure.", "/services/cloud-data-devops/cloud-architecture/"],
      ["cloud", "AWS, Azure & GCP", "Pick this if you need to choose a cloud provider or trim a bill.", "/services/cloud-data-devops/aws-azure-gcp/"],
      ["pipeline", "DevOps & CI/CD", "Pick this if releases of ordinary code are slow, manual or scary.", "/services/cloud-data-devops/devops-cicd/"],
      ["box", "Kubernetes & Containerization", "Pick this if the product has outgrown one server.", "/services/cloud-data-devops/kubernetes/"],
      ["shield", "Cloud Security & Monitoring", "Pick this if your question is who can reach what.", "/services/cloud-data-devops/cloud-security/"],
      ["db", "Data Engineering & ETL", "Pick this if the data feeding the model is scattered or wrong.", "/services/cloud-data-devops/data-engineering/"],
      ["chart", "Data Analytics & BI", "Pick this if the data exists but the reports are not trusted.", "/services/cloud-data-devops/analytics-bi/"],
    ],
    dark: { h3: "Cloud, Data & DevOps", p: "The whole area, side by side.", href: "/services/cloud-data-devops/" },
    note: "Want this skill on your own staff? A Micro-Founder can join them. <a href=\"/hire-micro-founders/\">Hire Micro-Founders →</a>",
  },

  faq: {
    h2: "Questions about <em>models in production.</em>",
    items: [
      ["What is MLOps, and what is LLMOps?", "MLOps is the work of running machine-learning models in production: versioning, testing, releasing and monitoring them. LLMOps is the same work for features built on large language models, where prompts, provider updates and cost per request add their own risks."],
      ["How do you know if a model is getting worse?", "By scoring it on a fixed set of your own cases every time something changes, and by watching real output in production. Uptime alone says nothing about whether the answers are still good."],
      ["How much do MLOps services cost?", "It depends on how many models are live, how they are built and what already exists. After the test set and baseline score we price the next step, with our assumptions beside the figure. No hidden charges."],
      ["What happens when the model provider updates its model?", "The new version is scored on your test set before it is used. If it does worse, you stay on the old version where the provider allows it, or adjust prompts until it passes."],
      ["How do you control the cost of model calls?", "We measure cost per request first, then look for waste: repeated calls, oversized prompts, a larger model than the task needs, or no caching. Each change is scored on the test set so savings do not cost quality."],
      ["Do we need to retrain our model?", "Not always. Often the data or the prompt has changed, not the model’s ability. We check the test set and production data first, and retrain only when the evidence says so."],
      ["Can you take over a model someone else built?", "Yes. We start by finding out what is running, collecting real cases and scoring it as it is. You get a baseline and a list of risks before anything changes."],
    ],
  },

  book: {
    h2: "Tell us what your model does. <em>Leave with a first test set.</em>",
    p: "Ayesha Maryam, our Chief Revenue Officer, spends 30 minutes on what your model or AI feature does, who relies on it and what worries you. You leave knowing how we would test it first.",
    steps: [
      ["Tell us what is live.", "The model or feature, who uses it and what went wrong."],
      ["We work through the five questions.", "Users, problem, success, what now, what can wait."],
      ["You get a free architecture design.", "A written plan that includes a first test set."],
    ],
  },
};
