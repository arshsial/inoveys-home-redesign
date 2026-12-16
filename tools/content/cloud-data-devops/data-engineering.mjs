// Data Engineering & ETL · copy from "Data Engineering ETL Page" (Google Drive)
export default {
  slug: "data-engineering",
  name: "Data Engineering & ETL",
  parentName: "Cloud, Data & DevOps",
  title: "Data Engineering Services",
  desc: "Data engineering services: pipelines that move data from your apps into one trusted place, with a written trail showing where each key number came from.",
  image: "assets/img/pages/tech-server-room.jpg",
  heroTitle: "Data engineering services that trace <em>every number to its source</em>",
  lead: "We build the pipelines that move data from your apps into one trusted place, and we can show where each number came from. A Micro-Founder runs it, and you talk to them directly. For founders and product teams in the US, UK, Saudi Arabia and the UAE.",
  heroCta2: "See what we build",
  strip: ["A trail for every key number", "Re-run tests", "Checks on late and odd data", "No hidden charges"],
  formQ: "Which numbers do you not trust today?",

  def: {
    h2: "A number you cannot trace is <em>a number you cannot use.</em>",
    p: [
      "Our data engineering services build the pipelines that carry data from your apps, payments and spreadsheets into one place, cleaned and ready to use. A Micro-Founder leads the work and you talk to them directly. We start from the numbers your business argues about, not from the tools.",
      "Most data trouble shows up on one morning: two reports disagree and nobody knows why. So for each key figure we write down where it started, who owns that source, how old it is and which step changes it. <span class=\"hl\">If a number can be traced in minutes, people stop arguing about it</span>. Then the pipeline is built to keep that promise.",
    ],
    fit: [
      "Two reports give two answers, and nobody can say which is right.",
      "Someone copies data between tools by hand every week.",
      "You want AI or analytics, but the data is scattered or messy.",
      "A pipeline exists, but nobody dares to re-run it.",
    ],
    notFit: [
      "The data is fine and you need charts and dashboards. See <a href=\"/services/cloud-data-devops/analytics-bi/\">Data Analytics &amp; BI</a>.",
      "Your data is for a live model that needs watching. See <a href=\"/services/cloud-data-devops/mlops-llmops/\">MLOps &amp; LLMOps</a>.",
      "You want a data specialist permanently on your own staff. See <a href=\"/hire-micro-founders/\">Hire Micro-Founders</a>.",
    ],
    stats: [
      ["$12.9 million", "The average yearly cost of poor data quality, in Gartner research from 2020. It is an average across large organizations, not a figure for your company.", "Gartner, Data Quality"],
      ["Same answer", "A pipeline is safe to re-run when running it once or a hundred times leaves the data in the same state.", "dbt documentation, Idempotence"],
      ["Order matters", "ETL cleans data before loading it, ELT after. ETL can make privacy handling more systematic, because sensitive fields are dealt with before they land.", "IBM, ELT vs ETL"],
    ],
    note: "The Gartner figure is a large-company average from one study. We use it to show that bad data has a price, not to predict yours.",
  },

  build: {
    h2: "Six parts of a pipeline <em>you can trust.</em>",
    p: "Pick the part that is breaking. Most teams start with two.",
    items: [
      ["pipeline", "Pipelines from your tools into one place", "Data pulled on a schedule, or near live, from your app, payments, CRM and files into one central store.", null, "Collect"],
      ["refresh", "Cleaning and matching", "Duplicates merged, formats fixed and the same customer recognised across systems.", null, "Clean"],
      ["db", "A central database or warehouse", "A home for the data sized to your volume, with a plain note on why it is the right size.", null, "Store"],
      ["layers", "Tables ready for reports and models", "Raw data turned into tables people can use without knowing where it came from.", null, "Shape"],
      ["route", "A trail for every key number", "For each figure, its source, owner, age and every step that changes it, written down.", null, "Trail"],
      ["gauge", "Checks and alerts", "Tests that flag late, missing, duplicated or odd-looking data before a person finds it.", null, "Watch"],
    ],
    note: "Charts and dashboards are on the <a href=\"/services/cloud-data-devops/analytics-bi/\">Analytics &amp; BI</a> page. Where the data lives in the cloud is on the <a href=\"/services/cloud-data-devops/cloud-architecture/\">Cloud Architecture</a> page.",
    cta: "Name three numbers you do not trust. <span>We will show how we would trace them.</span>",
  },

  uses: {
    h2: "Where a wrong number <em>costs the most.</em>",
    p: "Healthcare and fintech first, where a figure may be audited or acted on.",
    items: [
      ["assets/img/work-emr.jpg", "Healthcare &amp; healthtech", "Sensitive fields handled before they land", "Pipelines that mask or restrict private fields early, within the rules your compliance team sets."],
      ["assets/img/out-accounting.jpg", "Fintech &amp; financial services", "Totals that match to the cent", "Balances and transactions reconciled between systems, with every difference explained."],
      ["assets/img/industries/logistics.jpg", "Marketplaces &amp; e-commerce", "Orders, payments and stock that agree", "One view of what sold, what was paid and what is left, even when three tools disagree."],
      ["assets/img/industries/saas.jpg", "SaaS &amp; B2B tools", "Usage you can bill and report from", "Product usage gathered per customer, so invoices, health scores and reports use the same figures."],
    ],
  },

  how: {
    h2: "Five steps, <em>one number at a time.</em>",
    p: "Choose the numbers, trace them, build for one, re-run it, then add checks.",
    lead: {
      h3: "The engineer who has been asked where a number came from.",
      p: "A senior Micro-Founder leads this, someone who has had to answer that question in front of a client or an auditor. That is why the trail is written before the pipeline. Before building anything, they put five questions to you.",
      qs: [
        ["Who are your users?", "Who reads the numbers, and who acts on them?"],
        ["What problem are you solving?", "Reports that disagree, manual copying, or data that is not ready for AI."],
        ["How will success be measured?", "Time to answer “where did this come from”, hours of manual work saved, or a clean month-end close."],
        ["What should be built now?", "The pipeline behind the ten numbers that matter most."],
        ["What can wait?", "Every other source, and the dashboards on top."],
      ],
    },
    steps: [
      ["Pick the ten numbers that matter", "Before any pipeline", "The figures people argue about or act on, ranked, with the person who owns each.", "Number list"],
      ["Trace each to its source", "Before any pipeline", "For each number: where it started, who owns that source, how old it is and what changes it on the way.", "Number trail"],
      ["Build the pipeline for one number", "First build", "One number built from source to report first, with a clean store behind it, before more are added.", "First pipeline"],
      ["Run last month again", "Before you trust it", "We re-run an earlier period, a day twice and a late file, and check that totals do not move.", "Re-run test"],
      ["Add checks, then the next numbers", "After launch", "Tests for late, missing and odd data go in, then the next numbers follow the same path.", "Check list"],
    ],
  },

  get: {
    h2: "What lets your team <em>trust the data without us.</em>",
    p: "Written so a new analyst or engineer can follow it in their first week.",
    items: [
      ["The number trail", "Each key figure with its source, owner, age and every step that changes it."],
      ["Working pipelines in your own code", "Loads, cleaning and tables, kept in your repository for your team to run and edit."],
      ["A re-run test", "A saved check that proves a re-run leaves the totals unchanged."],
      ["A data dictionary", "Every table and column in plain words, with what it means and who owns it."],
      ["Checks and alerts", "Tests for late, missing and odd data, and who gets told."],
      ["A recovery note", "How to re-run a day, a month or a whole source without making things worse."],
    ],
  },

  tech: {
    h2: "Tools your team <em>can read and change.</em>",
    p: "Ordinary code and databases first, so you are not tied to us.",
    groups: [
      ["Data stores", ["PostgreSQL", "MySQL", "MongoDB", "Redis", "Supabase"]],
      ["Pipeline code", ["Python (FastAPI, Django)", "Node.js", "NestJS", "Express.js", "Temporal"]],
      ["Cloud", ["AWS", "Google Cloud", "Azure"]],
      ["Packaging", ["Docker", "Kubernetes"]],
    ],
  },

  work: {
    h2: "Three products that depended on <em>clean data moving.</em>",
    p: "None is a data-engineering engagement. Each shows a data habit we would bring to one.",
    items: [
      ["Fix the data first", "Donor records that had to agree", "For Gratefully AI, the team rebuilt how donor data synced and was retrieved from the CRM before adding any feature on top.", "Gratefully AI"],
      ["Safe to repeat", "Messages that arrive twice", "On Revora, duplicate messages were blocked and progress saved at checkpoints, so a repeat or a restart did not double-process anything.", "Revora"],
      ["Long jobs, off the main road", "Heavy work that does not block the app", "Cloaked’s platform needed external integrations and long-running tasks at real scale. We moved slow work out of the request path.", "Cloaked"],
    ],
  },

  banner: {
    img: "assets/img/pages/cta-conversation.jpg",
    h2: "Pick three numbers you do not trust. <em>We will trace them.</em>",
    p: "Tell us which figures people argue about and where the data comes from. Expect a rough number trail back, plus the questions we would still ask.",
  },

  more: {
    label: "More from Cloud, Data & DevOps",
    h2: "If the data is not the problem, <em>one of these may be.</em>",
    p: "Choose by what hurts.",
    items: [
      ["compass", "Cloud Architecture & Deployment", "Pick this if you need the system around the data designed first.", "/services/cloud-data-devops/cloud-architecture/"],
      ["cloud", "AWS, Azure & GCP", "Pick this if you are choosing where the data should live.", "/services/cloud-data-devops/aws-azure-gcp/"],
      ["pipeline", "DevOps & CI/CD", "Pick this if changes to the pipelines reach production in a scary way.", "/services/cloud-data-devops/devops-cicd/"],
      ["box", "Kubernetes & Containerization", "Pick this if the jobs have outgrown one machine.", "/services/cloud-data-devops/kubernetes/"],
      ["shield", "Cloud Security & Monitoring", "Pick this if your question is who can see the data.", "/services/cloud-data-devops/cloud-security/"],
      ["chart", "Data Analytics & BI", "Pick this if the data is ready and you need reports people trust.", "/services/cloud-data-devops/analytics-bi/"],
      ["gauge", "MLOps & LLMOps", "Pick this if a model is live and its inputs need watching.", "/services/cloud-data-devops/mlops-llmops/"],
    ],
    dark: { h3: "Cloud, Data & DevOps", p: "The whole area, side by side.", href: "/services/cloud-data-devops/" },
    note: "Want this skill on your own staff? A Micro-Founder can join them. <a href=\"/hire-micro-founders/\">Hire Micro-Founders →</a>",
  },

  faq: {
    h2: "Questions before you <em>touch your data.</em>",
    items: [
      ["What is data engineering as a service?", "Data engineering as a service means a team builds and looks after the pipelines that move your data from where it is created to where it is used, cleaned and ready. Our data engineering services also write down where each key number came from. A Micro-Founder leads and you talk to them directly."],
      ["Do we need ETL or ELT?", "Either may fit, and the difference is order. ETL cleans data before loading it, ELT loads it first and cleans it inside the destination. ETL can make privacy handling simpler, because sensitive fields are dealt with before they land. ELT keeps the raw data for later re-use. We choose by your data and your rules."],
      ["How much do data engineering services cost?", "Cost follows how many sources, how messy they are and how fresh the data must be, so we ask first. Once the number trail exists, we price the first pipeline and list our assumptions. No hidden charges."],
      ["What happens when a pipeline fails or has to be re-run?", "It should be safe to run again. We build each step so that running it once or ten times leaves the data in the same state, with no duplicates. Then a retry, a late file or a fix to old data does no damage. We prove it with the re-run test before you rely on the pipeline."],
      ["How do you know the numbers are right?", "We trace them and test them. Each key figure has a written trail from its source. Totals are reconciled against the source system, and checks flag late, missing and duplicated data. Nothing can promise perfect data, but a wrong number gets caught early and explained."],
      ["Do we need a data warehouse yet?", "Often not yet. A small team with a few sources may do well with a well-organised database and a few scheduled jobs. A warehouse earns its cost when volume, many sources or many readers strain the simple version. We tell you where you stand today."],
      ["Can you prepare our data for AI features?", "Yes, and it is usually where AI projects stall. A model is only as dependable as the data it reads. We clean, match and document the data first, then connect it to the AI work. Our <a href=\"/services/ai-development/\">AI Development pages</a> cover what gets built on top."],
    ],
  },

  book: {
    h2: "Bring the numbers you doubt. <em>Leave with a trail you can follow.</em>",
    p: "Ayesha Maryam, our Chief Revenue Officer, spends 30 minutes on where your data starts, who reads it and which figures cause arguments. You walk away with a draft of your number trail.",
    steps: [
      ["Tell us where the data comes from.", "Apps, payments, files and who owns each."],
      ["We work through the five questions.", "Users, problem, success, what now, what can wait."],
      ["You get a free architecture design.", "A written plan that includes the number trail."],
    ],
  },
};
