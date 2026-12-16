// Cloud Architecture & Deployment · copy from "Cloud Architecture Deployment Page" (Google Drive)
const SIBS = [
  ["cloud", "AWS, Azure & GCP", "Pick this if the design is done and you need to choose a provider, or trim the bill on the one you have.", "/services/cloud-data-devops/aws-azure-gcp/"],
  ["pipeline", "DevOps & CI/CD", "Pick this if releases are slow or manual and the architecture is already settled.", "/services/cloud-data-devops/devops-cicd/"],
  ["box", "Kubernetes & Containerization", "Pick this if one server is no longer enough and you want containers.", "/services/cloud-data-devops/kubernetes/"],
  ["shield", "Cloud Security & Monitoring", "Pick this if your worry is who can reach what, not what happens when a part fails.", "/services/cloud-data-devops/cloud-security/"],
  ["db", "Data Engineering & ETL", "Pick this if your data sits in many places and must reach one.", "/services/cloud-data-devops/data-engineering/"],
  ["chart", "Data Analytics & BI", "Pick this if the data is there but nobody trusts the reports.", "/services/cloud-data-devops/analytics-bi/"],
  ["gauge", "MLOps & LLMOps", "Pick this if a model or language-model feature is live and needs watching.", "/services/cloud-data-devops/mlops-llmops/"],
];

export default {
  slug: "cloud-architecture",
  name: "Cloud Architecture & Deployment",
  parentName: "Cloud, Data & DevOps",
  title: "Cloud Architecture Consulting",
  desc: "Cloud architecture consulting: where your product runs, which failures it must survive and what each costs, written down before anything is built or moved.",
  image: "assets/img/pages/tech-server-racks.jpg",
  heroTitle: "Cloud architecture consulting that starts with <em>the outage you can afford</em>",
  lead: "We design where your product runs, and write down which failures it must survive and what each costs. A Micro-Founder leads it and answers to you directly. For founders and product teams in the US, UK, Saudi Arabia and the UAE.",
  heroCta2: "See what we build",
  strip: ["The outage sheet first", "Downtime priced in minutes", "Each part switched off on purpose", "No hidden charges"],
  formQ: "What runs today, and what must never go down?",

  def: {
    h2: "Decide what you can afford to lose <em>before you draw a box.</em>",
    p: [
      "Our cloud architecture consulting decides where each part of your product runs, how the parts connect, and what happens when one fails. Cloud architecture services here are run by a Micro-Founder, a senior engineer who stays with the design and answers to you.",
      "Most diagrams show what runs. Ours also shows <span class=\"hl\">what happens when it stops</span>. For each failure we write two numbers: how long you can be down, and how much recent data you can lose. Those numbers, not the provider’s catalogue, decide the design and the monthly bill.",
    ],
    fit: [
      "You are about to build or move a product and want the plan first.",
      "Everything runs on one server, or in one place, and you know it.",
      "A customer or contract now asks how much downtime you allow.",
      "Your setup grew by accident and nobody has drawn it.",
    ],
    notFit: [
      "You already have a design and need it built or automated. See <a href=\"/services/cloud-data-devops/devops-cicd/\">DevOps &amp; CI/CD</a>.",
      "You only need to compare providers on price. See <a href=\"/services/cloud-data-devops/aws-azure-gcp/\">AWS, Azure &amp; GCP</a>.",
      "Your product is a simple site that works on managed hosting. We will say so.",
    ],
    stats: [
      ["52.56 min", "A 99.99% availability target allows about 52.56 minutes of downtime in a year, and each extra nine cuts that allowance by ten.", "Google, Site Reliability Engineering book, Embracing Risk"],
      ["Three nines", "Even with services that each reach three and a half nines, a system built on them can end up at three, because your design adds its own dependencies.", "Google Cloud blog, Composite availability"],
      ["Six pillars", "AWS reviews a design against operational excellence, security, reliability, performance efficiency, cost and sustainability, and notes that security and operations are generally not traded off against the rest.", "AWS Well-Architected Framework, Definitions"],
    ],
    note: "The SRE figure is arithmetic, not a promise: a target is not a result. The composite example is Google Cloud’s own worked case and your numbers will differ. The pillars are one provider’s framework; we use them as a checklist, not a certificate.",
  },

  build: {
    h2: "Six pieces of <em>architecture work.</em>",
    p: "Most engagements need two or three of these. The one that worries you most goes first.",
    items: [
      ["compass", "Architecture for a new product", "Where each part runs, how they connect and what it costs each month, drawn before the first line of code.", null, "Design"],
      ["search", "A second look at what runs today", "Your current setup drawn as it really is, with single points of failure and surprise costs marked.", null, "Review"],
      ["refresh", "Availability and recovery design", "How long you can be down, how much recent data you can lose, and the design that meets both.", null, "Failure"],
      ["layers", "Development, staging and live", "Separate places to build, test and run, so a test never touches a customer.", null, "Environments"],
      ["tag", "Cost design", "Budgets, limits and tags, so you can see what each customer or feature costs.", null, "Cost"],
      ["route", "Where and how code reaches production", "The release path and its stages, drawn here and built on the DevOps page.", null, "Deployment"],
    ],
    note: "Moving an existing product? <a href=\"/services/cloud-data-devops/\">The hub page covers cloud migration</a>. Already have the design? <a href=\"/services/cloud-data-devops/devops-cicd/\">DevOps &amp; CI/CD</a> builds the pipeline.",
    cta: "Name what must never go down, and <span>we will write the first outage sheet</span>.",
  },

  uses: {
    h2: "Where one failure reaches <em>a customer fastest.</em>",
    p: "Healthcare and fintech first, where records and money cannot wait for someone to wake up.",
    items: [
      ["assets/img/work-emr.jpg", "Healthcare &amp; healthtech", "Records that stay reachable", "Where patient or booking data lives, who can reach it and how it is restored, designed inside the rules your compliance team gives us."],
      ["assets/img/out-accounting.jpg", "Fintech &amp; financial services", "A transaction is never half done", "Designs where a failed part cannot lose or repeat a payment, with the recovery steps written and rehearsed."],
      ["assets/img/svc-saas-products.jpg", "Marketplaces &amp; e-commerce", "A sale day without a crash", "Capacity that grows for a campaign and shrinks after, with a ceiling on spend so the bill stays readable."],
      ["assets/img/industries/saas.jpg", "SaaS &amp; B2B tools", "One customer cannot slow the rest", "Layouts that keep one heavy customer from starving the others, and a cost view per customer."],
    ],
  },

  how: {
    h2: "Five steps, <em>one failure at a time.</em>",
    p: "List the failures, price the downtime, draw the design, break it on purpose, record the choices.",
    lead: {
      h3: "The engineer who asks what happens when this part is gone.",
      p: "The Micro-Founder on the design asks that question of every box. Before drawing anything, they put five questions to you.",
      qs: [
        ["Who are your users?", "Where are they, and which hours can you least afford to be down?"],
        ["What problem are you solving?", "Growth, a customer demand, a bill, or a failure that already happened."],
        ["How will success be measured?", "Minutes of downtime, recovery time, monthly cost."],
        ["What should be built now?", "The smallest design that meets today’s numbers."],
        ["What can wait?", "Resilience you will need later, written down so it is not forgotten."],
      ],
    },
    steps: [
      ["List the failures", "Before any design", "One server lost, one data centre lost, a bad release, a deleted database, a provider outage. For each, who notices and how.", "Outage sheet"],
      ["Put a number on each", "Before any design", "For every failure we write how long you can be down and how much recent data you can lose, then what meeting that costs a month.", "Targets and costs"],
      ["Draw it with failures marked", "Design", "The diagram shows each part, each dependency and what stands in when it fails. Every extra part is justified by a number on the sheet.", "Architecture diagram"],
      ["Switch each part off on purpose", "Before launch", "In a test copy we stop each component in turn and time the recovery. Where the sheet and the result disagree, the design changes.", "Failure test report"],
      ["Record the choices", "After launch", "Each decision is written with the reason and the cost, so a later engineer knows what can safely change.", "Decision log"],
    ],
  },

  get: {
    h2: "Six pages <em>a stranger could follow.</em>",
    p: "Each item is written for the engineer who joins next year.",
    items: [
      ["The outage sheet", "Every failure we planned for, with downtime allowed, data loss allowed and the cost of each."],
      ["The architecture diagram", "One diagram of what runs where, with dependencies and fallbacks marked."],
      ["An environment plan", "What lives in development, staging and live, and who can change each."],
      ["A monthly cost estimate", "The design priced per month, with the assumptions beside the figure."],
      ["A failure test report", "What we switched off, what happened and how long recovery took."],
      ["A decision log", "Each choice, its reason and what would make us revisit it."],
    ],
  },

  tech: {
    h2: "Three clouds, <em>and the parts around them.</em>",
    p: "We design on the provider that fits, not the one we prefer.",
    groups: [
      ["Cloud", ["AWS", "Google Cloud", "Azure", "Vercel"]],
      ["Running code", ["Docker", "Kubernetes"]],
      ["Data", ["PostgreSQL", "MySQL", "MongoDB", "Redis", "Supabase"]],
      ["Code that runs on it", ["Python (FastAPI, Django)", "Node.js", "NestJS", "Express.js", "Temporal"]],
    ],
  },

  work: {
    h2: "Three designs shaped by <em>what could go wrong.</em>",
    p: "None is a pure architecture project. Each shows a design choice we would make again.",
    items: [
      ["Slow work off the main road", "A request path that stays quick", "On Cloaked’s backend, slow jobs ran in the background instead of in front of the user. Add caching and tidier calls between services, and heavy load no longer stalled everything.", "Cloaked"],
      ["Media under load", "Effects built into the app’s own backend", "On Suuvo, live video effects sit inside the product’s own media pipeline, not in a separate add-on, so they run where the video already is.", "Suuvo"],
      ["A restart that continues", "Progress saved, so a crash loses little", "Revora’s chat layer saves progress and blocks duplicates, so after a restart a conversation picks up where it stopped.", "Revora"],
    ],
  },

  banner: {
    img: "assets/img/pages/cta-whiteboard.jpg",
    h2: "Tell us what must never go down. <em>We will draw around it.</em>",
    p: "Share what runs today, who relies on it and what a bad hour would cost. You get an outage sheet to start from.",
  },

  more: {
    label: "More from Cloud, Data & DevOps",
    h2: "Once the design exists, <em>one of these usually comes next.</em>",
    p: "Pick by what is hurting now.",
    items: SIBS,
    dark: { h3: "Cloud, Data & DevOps", p: "All eight services, side by side.", href: "/services/cloud-data-devops/" },
    note: "Want this skill on your own staff? A Micro-Founder can join them. <a href=\"/hire-micro-founders/\">Hire Micro-Founders →</a>",
  },

  faq: {
    h2: "Questions before you <em>draw the design.</em>",
    items: [
      ["What does cloud architecture consulting involve?", "Cloud architecture consulting decides where each part of a product runs, how the parts connect and what happens when one fails. Here it produces an outage sheet, a diagram, a monthly cost estimate and a failure test, led by a Micro-Founder who answers to you directly."],
      ["What is a cloud architecture, with an example?", "A cloud architecture is the plan for which services run your product and how they depend on each other. For a small web product it might be one application service, one managed database with daily backups, a cache, and a second copy of the database restorable in another zone. The right shape depends on what you can afford to lose."],
      ["How much do cloud architecture services cost?", "The answer turns on what exists and how big it is, so we do not quote before seeing it. Once the outage sheet exists we price the design work, and give a separate monthly estimate for running it, each with its assumptions. No hidden charges."],
      ["What are the 7 types of cloud migration?", "AWS names seven: retire, retain, rehost, relocate, repurchase, replatform and refactor. Each is a choice for one application, between leaving it, moving it as it is and rebuilding it. We treat them as a menu and choose application by application once the outage sheet shows what each would carry."],
      ["How much downtime is acceptable?", "It depends on what an hour of downtime costs you. A 99.9% target allows about 8.8 hours a year, and 99.99% allows about 53 minutes. Each extra nine usually needs a more involved design and a higher bill. We write the target per failure and price it, so you choose with the cost in front of you."],
      ["Should we use one cloud or several?", "Usually one. A single provider is simpler to run and cheaper to staff, and several clouds add dependencies of their own. Multiple providers make sense when a contract, a regulator or a specific service requires it. We will tell you if your case is one of those."],
      ["Can you review the setup we already have?", "Yes. We draw what actually runs, mark the single points of failure and the costs nobody planned, and list the changes by risk. You can act on the list yourself, or ask us to do it. A review is often the first step, and it does not commit you to a rebuild."],
    ],
  },

  book: {
    h2: "Show us what runs. <em>Leave with an outage sheet started.</em>",
    p: "Ayesha Maryam, our Chief Revenue Officer, gives 30 minutes to what runs today and what a bad hour costs. You leave knowing which failures we would plan for first.",
    steps: [
      ["Tell us what runs.", "Provider, parts, who depends on them."],
      ["We work through the five questions.", "Users, problem, success, what now, what can wait."],
      ["You get a free architecture design.", "A written plan that includes the first outage sheet."],
    ],
  },
};
