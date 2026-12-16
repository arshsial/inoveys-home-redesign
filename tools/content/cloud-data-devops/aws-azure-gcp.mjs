// AWS, Azure & GCP · copy from "AWS Azure GCP Page" (Google Drive)
export default {
  slug: "aws-azure-gcp",
  name: "AWS, Azure & GCP",
  parentName: "Cloud, Data & DevOps",
  title: "AWS Consulting Services",
  desc: "AWS consulting services that first ask if AWS is the right cloud. We work on AWS, Microsoft Azure and Google Cloud, and pick between them from your own list of facts.",
  image: "assets/img/services/cloud-rack.jpg",
  heroTitle: "AWS consulting services that first ask <em>if AWS is the right cloud</em>",
  lead: "We work on AWS, Microsoft Azure and Google Cloud, and we pick between them from your own list of facts, not from a logo. A Micro-Founder runs it, and you talk to them directly. For founders and product teams in the US, UK, Saudi Arabia and the UAE.",
  heroCta2: "See what we build",
  strip: ["One-page fit sheet", "Month-one bill estimate", "Three clouds, no favourite", "No hidden charges"],
  formQ: "What runs today, and which cloud are you weighing?",

  def: {
    h2: "The right cloud is <em>the one that fits your list.</em>",
    p: [
      "Our AWS consulting services start with a question most providers will not ask: is AWS the right cloud for you? We work on AWS, Microsoft Azure and Google Cloud, and we set up, move or review your account on whichever fits. A Micro-Founder runs the work and answers to you directly.",
      "Teams usually choose a cloud by habit, a credit offer or a friend’s advice. We write the facts down first: where your users and data must be, what your team already knows, what you already pay for, and what leaving would take. <span class=\"hl\">A one-page fit sheet beats a favourite</span>. Then the choice is easy to defend.",
    ],
    fit: [
      "You are choosing a cloud for the first time, or for a new product.",
      "A provider’s free credits are driving the decision.",
      "Your bill is higher than anyone predicted.",
      "You want to move one product, or move off one provider.",
    ],
    notFit: [
      "You already chose, and need the design drawn. See <a href=\"/services/cloud-data-devops/cloud-architecture/\">Cloud Architecture &amp; Deployment</a>.",
      "Your main worry is who can reach what. See <a href=\"/services/cloud-data-devops/cloud-security/\">Cloud Security &amp; Monitoring</a>.",
      "You want a cloud specialist permanently on your own staff. See <a href=\"/hire-micro-founders/\">Hire Micro-Founders</a>.",
    ],
    stats: [
      ["Often by accident", "Multi-cloud use keeps rising, and Flexera finds it is often driven by mergers, SaaS sprawl and separate teams rather than a deliberate plan.", "Flexera, 2026 State of the Cloud Report"],
      ["All three waive it", "AWS, Google Cloud and Microsoft each offer free data transfer for customers leaving them, since 2024. The conditions differ: Google credits it after you end your agreement, Azure asks you to close your environment.", "UK cloud market investigation, Appendix N; TechCrunch, 2024"],
      ["December 2026", "AWS says its first Saudi Arabia region is on track to launch that month. Regions change often, so we check each provider’s list on the day you decide.", "Saudi Ministry of Communications and IT, 9 January 2026"],
    ],
    note: "Prices and region lists change. These are the facts as published when this page was written; we recheck them with you before any decision.",
  },

  build: {
    h2: "Six jobs we do <em>on the big three.</em>",
    p: "Pick the one that matches your week. Most clients need two.",
    items: [
      ["compass", "A provider comparison on your list", "A one-page fit sheet scoring AWS, Azure and Google Cloud against your own facts, with a plain verdict.", null, "Choose"],
      ["cloud", "A first account, set up properly", "Accounts, roles, billing alerts and regions arranged on day one, so nothing has to be tidied up later.", null, "Set up"],
      ["tag", "A month-one bill estimate", "A written estimate of your first real bill, with each assumption beside the figure.", null, "Price"],
      ["blocks", "The right managed service for each job", "For each need, whether to use the provider’s own database, queue, storage or AI service, or run it yourself.", null, "Use"],
      ["route", "A move between clouds, or off one", "A plan for moving one product, or leaving a provider, including what the exit will charge.", null, "Move"],
      ["search", "A second look at a running account", "A read of what you run and pay for today, with the changes worth making first.", null, "Review"],
    ],
    note: "How the whole system is drawn is on the <a href=\"/services/cloud-data-devops/cloud-architecture/\">Cloud Architecture</a> page. How releases reach it is on the <a href=\"/services/cloud-data-devops/devops-cicd/\">DevOps</a> page.",
    cta: "Name the clouds you are weighing. <span>We will say which facts would decide it.</span>",
  },

  uses: {
    h2: "Where the choice of cloud <em>matters most.</em>",
    p: "Healthcare and fintech first, where the location of data is a rule, not a preference.",
    items: [
      ["assets/img/work-emr.jpg", "Healthcare &amp; healthtech", "Where records may live", "Regions and providers checked against the data rules your compliance team gives us, before an account is opened."],
      ["assets/img/out-accounting.jpg", "Fintech &amp; financial services", "A cloud your regulator can live with", "The choice recorded with its reasons, so it can be explained to a partner bank or a regulator."],
      ["assets/img/industries/ecommerce.jpg", "Marketplaces &amp; e-commerce", "A bill that follows your orders", "Cost estimated per order and per busy day, so a sale does not produce a surprise."],
      ["assets/img/industries/saas.jpg", "SaaS &amp; B2B tools", "A cloud your customers will accept", "Enterprise buyers often ask where their data sits. We make sure you have an answer ready."],
    ],
  },

  how: {
    h2: "Five steps, <em>from facts to the first bill.</em>",
    p: "Collect the facts, score the clouds, estimate, set up, then read the real bill.",
    lead: {
      h3: "The engineer who has read the bill line by line.",
      p: "A senior Micro-Founder leads this, someone who has traced a surprise charge back to a single setting. They do not mind which cloud wins. Before comparing anything, they ask you five questions.",
      qs: [
        ["Who are your users?", "Which countries, and which rules about where data may sit?"],
        ["What problem are you solving?", "A first home, a bill, a move or a second opinion."],
        ["How will success be measured?", "A monthly bill you predicted, an audit you passed, a move without downtime."],
        ["What should be built now?", "The smallest set of cloud services that runs the product."],
        ["What can wait?", "Extra regions, extra services and a second provider."],
      ],
    },
    steps: [
      ["Collect five facts", "Before any account", "Where users and data must be, what your team knows, what you already pay for or hold, what the product needs, and what leaving would cost.", "Fact list"],
      ["Score the clouds on your list", "Before any account", "AWS, Azure and Google Cloud scored against each fact, with the trade-offs written in plain words and a recommendation.", "Fit sheet"],
      ["Estimate month one", "Before you commit", "A written estimate of the first bill, with each assumption beside the number, and the settings most likely to move it.", "Bill estimate"],
      ["Set up the account", "First build", "Roles, billing alerts, regions and separate spaces for testing and live, set up on day one.", "Account set-up"],
      ["Read the real bill", "After the first bill", "We compare the first real bill with the estimate, explain every gap and fix what is avoidable.", "Bill review"],
    ],
  },

  get: {
    h2: "Papers that explain <em>the choice to anyone.</em>",
    p: "Written so that a new engineer, an investor or an auditor can follow the reasoning.",
    items: [
      ["The fit sheet", "Your facts, each cloud scored against them, and the verdict with its reasons."],
      ["A month-one bill estimate", "The expected first bill, with assumptions and the settings that move it."],
      ["An account set-up record", "Who can do what, where things run, and which alerts are on."],
      ["A service choice list", "For each job, the managed service or self-run option picked and why."],
      ["An exit note", "What it would take, and cost, to move away from this provider later."],
      ["A bill review", "The first real bill compared with the estimate, gap by gap."],
    ],
  },

  tech: {
    h2: "Three clouds, <em>and what runs on them.</em>",
    p: "We work on all three, so the advice has no brand to protect.",
    groups: [
      ["Clouds", ["AWS", "Google Cloud", "Azure", "Vercel"]],
      ["Packaging and running", ["Docker", "Kubernetes"]],
      ["Data", ["PostgreSQL", "MySQL", "MongoDB", "Redis", "Supabase"]],
      ["Code that runs on them", ["Python (FastAPI, Django)", "Node.js", "NestJS", "Express.js", "Temporal"]],
    ],
  },

  work: {
    h2: "Three products, <em>and where they run.</em>",
    p: "None is a cloud-selection project. Each shows a decision about where and how a product runs.",
    items: [
      ["One cloud, per client", "Run on Google Cloud, watched in production", "On Lemmata, a Micro-Founder deployed the assistants on Google Cloud and monitored them there as each client’s setup grew.", "Lemmata"],
      ["Decided early", "Running costs planned before building", "Bloomstack’s plan covered how it would be tested, deployed and watched before building began, so where it runs was settled early, not patched in.", "Bloomstack"],
      ["Built for load", "A sensitive backend that holds under load", "For Cloaked’s privacy platform, the team hardened a Python backend for real concurrency, with caching, and long jobs moved away from the request path.", "Cloaked"],
    ],
  },

  banner: {
    img: "assets/img/pages/cta-team-table.jpg",
    h2: "Name the clouds you are weighing. <em>We will write the fit sheet.</em>",
    p: "Tell us what runs today, where your users are and which providers are on your list. You get the first draft of the fit sheet, and the facts we would still need.",
  },

  more: {
    label: "More from Cloud, Data & DevOps",
    h2: "If the provider is settled, <em>one of these may be next.</em>",
    p: "Choose by what is hurting.",
    items: [
      ["compass", "Cloud Architecture & Deployment", "Pick this if the cloud is chosen but the design and what must survive a failure are not.", "/services/cloud-data-devops/cloud-architecture/"],
      ["pipeline", "DevOps & CI/CD", "Pick this if releases are slow, manual or scary.", "/services/cloud-data-devops/devops-cicd/"],
      ["box", "Kubernetes & Containerization", "Pick this if the product has outgrown one server.", "/services/cloud-data-devops/kubernetes/"],
      ["shield", "Cloud Security & Monitoring", "Pick this if your question is who can reach what.", "/services/cloud-data-devops/cloud-security/"],
      ["db", "Data Engineering & ETL", "Pick this if data from several sources has to land in one clean place.", "/services/cloud-data-devops/data-engineering/"],
      ["chart", "Data Analytics & BI", "Pick this if you have the data but not the answers.", "/services/cloud-data-devops/analytics-bi/"],
      ["gauge", "MLOps & LLMOps", "Pick this if a model is in use and nobody is watching it.", "/services/cloud-data-devops/mlops-llmops/"],
    ],
    dark: { h3: "Cloud, Data & DevOps", p: "The whole area, side by side.", href: "/services/cloud-data-devops/" },
    note: "Want this skill on your own staff? A Micro-Founder can join them. <a href=\"/hire-micro-founders/\">Hire Micro-Founders →</a>",
  },

  faq: {
    h2: "Questions before you <em>pick a cloud.</em>",
    items: [
      ["What do AWS consulting services include?", "AWS consulting services cover choosing, setting up, pricing, moving and reviewing an AWS account. Here, the first step is checking that AWS suits your needs, using a one-page fit sheet. If it does, we set up the account, estimate the bill and review the first real invoice. A Micro-Founder leads and you talk to them directly."],
      ["Which cloud suits a startup: AWS, Azure or Google Cloud?", "The one that matches your facts. Check where your users and data must be, what your team already knows, what you already pay for, and what the product needs. A team living in Microsoft tools may lean to Azure, and a data-heavy product may lean to Google Cloud. None of this is a rule, which is why we score each cloud against your list."],
      ["How much do AWS consulting services cost?", "The price depends on whether you need a comparison, a set-up, a move or a review, so we ask which before naming a figure. After the fit sheet we price the next step and show our assumptions. No hidden charges."],
      ["Can we switch clouds later, and what does leaving cost?", "Yes, and it is easier than it was. AWS, Google Cloud and Microsoft each say they waive data-transfer fees for customers who are leaving. The terms differ: Google credits the fee after you end your agreement, and Azure asks you to close your environment. The transfer fee is only part of the cost. The rest is the work of rebuilding, which is why the exit note records it up front."],
      ["Is there a region in my country?", "Maybe, and the answer changes. AWS says its first Saudi Arabia region is on track for December 2026. Each provider publishes a region list, and we check it on the day you decide, not from memory. If your rules say data must stay in a country, we check that before any account is opened."],
      ["Why is my cloud bill higher than the estimate?", "Usually a few settings: services left running, data moving between regions or out to the internet, and storage nobody cleaned up. Estimates also assume steady use, and real traffic is not steady. We compare the first real bill with the estimate line by line, so you know which gaps were avoidable."],
      ["Are you an AWS, Azure or Google Cloud partner?", "We build on all three. Inoveys is young, and we do not claim partner tiers or certifications we have not confirmed. You can ask us anything about how we have used each one."],
    ],
  },

  book: {
    h2: "Bring your cloud shortlist. <em>Leave with a fit sheet to argue with.</em>",
    p: "Ayesha Maryam, our Chief Revenue Officer, spends 30 minutes on what you run, where your users are and which providers you are weighing. You leave with the first draft of your fit sheet.",
    steps: [
      ["Tell us what you run.", "Users, countries, team skills and current bills."],
      ["We work through the five questions.", "Users, problem, success, what now, what can wait."],
      ["You get a free architecture design.", "A written plan that includes the fit sheet."],
    ],
  },
};
