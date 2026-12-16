// MLOps & LLMOps · copy from "MLOps LLMOps Page" (Google Drive)
export default {
  slug: "mlops-llmops",
  name: "MLOps & LLMOps",
  parentName: "Cloud, Data & DevOps",
  title: "MLOps Consulting",
  desc: "MLOps consulting: the release, watching and way back for models and LLM features already in your product, so a drop in quality has a findable cause.",
  image: "assets/img/services/ai-robot.jpg",
  heroTitle: "MLOps consulting that keeps a record of <em>what changed when quality dropped</em>",
  lead: "We set up the release, watching and way back for models and LLM features already in your product, so a drop in quality has a findable cause. A Micro-Founder runs it, and you talk to them directly. For founders and product teams in the US, UK, Saudi Arabia and the UAE.",
  heroCta2: "See what we build",
  strip: ["A change record", "A watch sheet", "A way back", "No hidden charges"],
  formQ: "Which model or prompt worries you in production?",

  def: {
    h2: "When quality drops, <em>you should be able to say what changed.</em>",
    p: [
      "Our MLOps consulting sets up how models and LLM features are released, watched and rolled back once they are live. A Micro-Founder leads the work and you talk to them directly. We start by asking what was changed last, because most quality drops follow a change nobody wrote down.",
      "A model is a small part of a live system. The rest is data, settings, prompts, versions and the code that feeds it. <span class=\"hl\">If you cannot name the last thing that changed, you cannot fix what broke</span>. So we keep one record of every change, one sheet of what to watch, and one tested way back.",
    ],
    fit: [
      "A model or AI feature is live, and nobody can say which version.",
      "Answers got worse and nobody can say since when.",
      "Prompts are edited in place, with no record of the old ones.",
      "A model provider is about to change or retire a version you use.",
    ],
    notFit: [
      "You are still deciding whether to use AI. See <a href=\"/services/ai-development/\">AI Development</a>.",
      "The data feeding the model is unreliable. See <a href=\"/services/cloud-data-devops/data-engineering/\">Data Engineering &amp; ETL</a>.",
      "You need reports on business numbers. See <a href=\"/services/cloud-data-devops/analytics-bi/\">Data Analytics &amp; BI</a>.",
    ],
    stats: [
      ["A small part", "Google researchers describe the model code as a small part of a real machine learning system, surrounded by data, configuration, serving and monitoring.", "Sculley et al., Hidden Technical Debt in Machine Learning Systems, NeurIPS 2015"],
      ["Change one thing", "The same paper says changing anything in such a system can affect everything else, and calls hidden debt dangerous because it compounds silently.", "Sculley et al., NeurIPS 2015"],
      ["Drift", "Model drift is a fall in performance caused by changes in the data, or in the relationship between inputs and the outcome.", "IBM, What is model drift?"],
    ],
    note: "These are published descriptions of how live systems behave, not results we promise. The 2015 paper is old, and we use it as a reason to ask questions, not as a measurement.",
  },

  build: {
    h2: "Six things we set up <em>around a live model.</em>",
    p: "Start with the change record. Most teams add the watch sheet second.",
    items: [
      ["doc", "A change record", "One log of every model version, prompt, setting and data change, with who made it and when.", null, "Record"],
      ["pipeline", "A tested release path for models and prompts", "A change goes live in small steps, after it passes the same test set the last one did.", null, "Release"],
      ["eye", "A watch sheet", "A short list of what we watch, what counts as a problem, and who is told first.", null, "Watch"],
      ["refresh", "A way back that has been tried", "The previous model or prompt kept ready, and a rollback we have actually run.", null, "Way back"],
      ["tag", "A running-cost view", "What each model call, job or feature costs per day, so a rise is noticed early.", null, "Cost"],
      ["clock", "A refresh rule", "When a model is retrained or a prompt re-tested, and what must pass before it goes live.", null, "Refresh"],
    ],
    note: "Building the model itself is on the <a href=\"/services/ai-development/\">AI Development</a> pages. Getting it onto a server is on the <a href=\"/services/cloud-data-devops/devops-cicd/\">DevOps</a> page.",
    cta: "Tell us which model is live today. <span>We will tell you what we would write down first.</span>",
  },

  uses: {
    h2: "Where a quiet drop in quality <em>costs the most.</em>",
    p: "Healthcare and fintech first, where a wrong answer has a cost and someone will ask why.",
    items: [
      ["assets/img/work-emr.jpg", "Healthcare &amp; healthtech", "A model change you can explain afterwards", "A record of which version produced which output, so a clinical or admin team can ask what changed."],
      ["assets/img/out-accounting.jpg", "Fintech &amp; financial services", "Scores and flags that stay steady", "Watching a scoring or flagging model for drift, with a release gate before any change reaches customers."],
      ["assets/img/industries/ecommerce.jpg", "Marketplaces &amp; e-commerce", "Search and ranking that follow the season", "Recommendation and ranking models refreshed on a rule, not whenever someone remembers."],
      ["assets/img/industries/saas.jpg", "SaaS &amp; B2B tools", "An AI feature that survives a provider update", "Prompts and model versions tracked, so a provider change shows up in a test, not in a customer ticket."],
    ],
  },

  how: {
    h2: "Five steps, from a live model <em>to one you can explain.</em>",
    p: "Find what is live, write it down, set the watch, test the way back, then keep the rule.",
    lead: {
      h3: "The engineer who has been asked what changed.",
      p: "A senior Micro-Founder owns this work, and has traced a drop in quality back to a setting, a prompt or a new batch of data. They write the change down first and the clever part second. Before any tooling, they ask five questions.",
      qs: [
        ["Who are your users?", "Who sees the model’s output, and who is asked when it is wrong?"],
        ["What problem are you solving?", "Answers that got worse, changes nobody recorded, or a bill that rose."],
        ["How will success be measured?", "Time to find the cause, a rollback that works, a cost that stays in range."],
        ["What should be built now?", "The change record and the way back for the model that matters most."],
        ["What can wait?", "Fancy dashboards, automatic retraining and every model that is not live."],
      ],
    },
    steps: [
      ["List what is live", "Before any tooling", "Every model, prompt and data source in production: which version, who owns it, and who is told when it fails.", "Live list"],
      ["Start the change record", "Before any tooling", "From today, each change to a model, prompt, setting or data source is written down with a date and a name.", "Change record"],
      ["Set the watch sheet", "First build", "We choose a few signals per model, say what counts as a problem, and name who gets told.", "Watch sheet"],
      ["Try the way back", "Before wider launch", "We roll one model or prompt back on purpose, in front of you, and time it.", "Rollback test"],
      ["Agree the refresh rule", "After launch", "When it is retrained or re-tested, and the score it must reach before it replaces the current one.", "Refresh rule"],
    ],
  },

  get: {
    h2: "What your team can <em>pick up without us.</em>",
    p: "Plain notes, kept next to the code, readable in an afternoon.",
    items: [
      ["The live list", "Every model and prompt in production, with owner and version."],
      ["The change record", "Who changed what, when, and why, for models, prompts, settings and data."],
      ["The watch sheet", "What is watched, what counts as a problem, and who is told."],
      ["A tried rollback", "Steps for going back, with the time it took when we ran it."],
      ["The refresh rule", "When models are retrained or re-tested and what must pass."],
      ["Hand-over notes", "How releases work, where the logs are and who to ask."],
    ],
  },

  tech: {
    h2: "Built on code and accounts <em>you control.</em>",
    p: "We use your accounts where we can, so the keys stay with you.",
    groups: [
      ["Code", ["Python (FastAPI, Django)", "Node.js", "NestJS", "Express.js"]],
      ["Long-running work", ["Temporal", "Redis"]],
      ["Data stores", ["PostgreSQL", "MySQL", "MongoDB", "Supabase"]],
      ["Cloud and packaging", ["AWS", "Google Cloud", "Azure", "Docker", "Kubernetes"]],
    ],
  },

  work: {
    h2: "Three systems that were <em>built to be watched.</em>",
    p: "None is an MLOps engagement. Each is a habit we would bring to one.",
    items: [
      ["Testing and watching from day one", "Evaluation planned before the build", "Bloomstack’s multi-agent ERP design had evaluation, testing, deployment and monitoring planned before building started.", "Bloomstack"],
      ["ML infrastructure", "A backend a model can live in", "Cloaked’s Python backend and AI/ML infrastructure moved slow work off the request path and was hardened for many users at once.", "Cloaked"],
      ["A way back on release", "Releases that can be undone", "InfosecAgent’s production releases are done with a database backup and a rollback ready.", "InfosecAgent"],
    ],
  },

  banner: {
    img: "assets/img/services/ai-team-screen.jpg",
    h2: "Tell us what is live. <em>We will write down what changed.</em>",
    p: "Send us the models and prompts running today and who looks after them. We reply with a short list: what to record, what to watch and what to roll back first.",
  },

  more: {
    label: "More from Cloud, Data & DevOps",
    h2: "If the model is fine, <em>the trouble may be nearby.</em>",
    p: "Choose by what is hurting.",
    items: [
      ["db", "Data Engineering & ETL", "Pick this if the model is fed bad or late data.", "/services/cloud-data-devops/data-engineering/"],
      ["chart", "Data Analytics & BI", "Pick this if the model works but nobody reads its numbers.", "/services/cloud-data-devops/analytics-bi/"],
      ["pipeline", "DevOps & CI/CD", "Pick this if code releases, not models, keep breaking.", "/services/cloud-data-devops/devops-cicd/"],
      ["compass", "Cloud Architecture & Deployment", "Pick this if the system around the model needs designing.", "/services/cloud-data-devops/cloud-architecture/"],
      ["cloud", "AWS, Azure & GCP", "Pick this if you are deciding where models should run.", "/services/cloud-data-devops/aws-azure-gcp/"],
      ["box", "Kubernetes & Containerization", "Pick this if the work needs many machines.", "/services/cloud-data-devops/kubernetes/"],
      ["shield", "Cloud Security & Monitoring", "Pick this if the worry is access to models and data.", "/services/cloud-data-devops/cloud-security/"],
    ],
    dark: { h3: "Cloud, Data & DevOps", p: "The whole area, side by side.", href: "/services/cloud-data-devops/" },
    note: "Want this skill on your own staff? A Micro-Founder can join them. <a href=\"/hire-micro-founders/\">Hire Micro-Founders →</a>",
  },

  faq: {
    h2: "Questions before you <em>operate a model.</em>",
    items: [
      ["What does MLOps consulting include?", "MLOps consulting sets up how machine learning models are released, watched and rolled back once they are live. Ours covers a list of what is in production, a change record, a watch sheet, a rollback we have tried and a rule for when to refresh. A Micro-Founder leads and you talk to them directly."],
      ["What is the difference between MLOps and LLMOps?", "MLOps covers models you train; LLMOps covers apps built on a language model you usually do not train. The habits are the same: record every change, test before release, watch after. For LLM features the things that change are prompts, retrieved documents and the provider’s model version, so those go in the record too."],
      ["How much does MLOps consulting cost?", "Cost follows the number of live models, how often they change and what you already have in place, so we ask first. After the live list we price the first set-up and list our assumptions. No hidden charges."],
      ["Why does a model get worse after launch?", "Usually because the world or the data moved. IBM describes model drift as a fall in performance from changes in the data, or in the link between inputs and outcomes. The other common cause is a change made on our side. A change record separates the two quickly."],
      ["Do we need to retrain, or just change the prompt?", "Start with the cheaper change: test a prompt or setting change against your fixed test set. Retrain only when the test shows the model itself falls short. We write the rule down so the answer is the same next time."],
      ["What happens when the model provider changes or retires a version?", "You find out from a test, not from customers. We keep the provider’s model version in the record, run the fixed test set against the new one, and release in small steps with the old version ready. Check the provider’s own notice for dates."],
      ["Can you take over models someone else built?", "Yes. We begin by listing what is live and who owns it, then write the first change record from what we find. Missing history is normal; we note what is unknown instead of guessing."],
    ],
  },

  book: {
    h2: "Bring the model you worry about. <em>Leave with a record of what changed.</em>",
    p: "Ayesha Maryam, our Chief Revenue Officer, spends 30 minutes on what is live and who looks after it. You leave with a first list to record, watch and test.",
    steps: [
      ["Tell us what is live.", "Models, prompts and the data behind them."],
      ["We work through the five questions.", "Users, problem, success, what now, what can wait."],
      ["You get a free architecture design.", "A written plan that includes the change record."],
    ],
  },
};
