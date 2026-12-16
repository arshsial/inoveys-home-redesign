// Cloud, Data & DevOps hub · copy from "Cloud Data DevOps Hub Page" (Google Drive)
export default {
  name: "Cloud, Data & DevOps",
  title: "Cloud Migration Services",
  desc: "Cloud migration services across eight cloud, data and DevOps services, each led by a Micro-Founder, leaving you a system you can rebuild, see and afford.",
  image: "assets/img/services/cloud-datacenter.jpg",
  heroTitle: "Cloud migration services that leave you a system you can <em>rebuild, see and afford</em>",
  lead: "Eight cloud, data and DevOps services, each led by a Micro-Founder chosen for having done this kind of work. For founders and product teams in the US, UK, Saudi Arabia and the UAE whose product has to keep running after the move.",
  heroCta2: "See the eight services",
  strip: ["8 cloud, data and DevOps services", "Rebuildable, visible, affordable", "A rehearsal before every move", "No hidden charges"],
  formQ: "Where does it run today, and what worries you?",

  def: {
    h2: "Moving it is <em>the easy part.</em>",
    p: [
      "Our cloud migration services move a product to the cloud, or tidy one that is already there, and cover the work around it: release pipelines, containers, security, data and models in production. Eight services, each led by a Micro-Founder who stays on the problem and answers to you directly.",
      "A move is finished when one page answers three questions. Could you <span class=\"hl\">rebuild it, see it and afford it</span>? Rebuild means starting from an empty account and getting the same system back. See means knowing what is running and what it costs this month. Afford means a bill that does not surprise you. A system that has run for a few years often cannot answer all three.",
    ],
    fit: [
      "Only one person knows how to deploy, and nothing is written down.",
      "The cloud bill rises and nobody can say why.",
      "You are moving off your own servers, or from one provider to another.",
      "Your data sits in several places and the reports disagree.",
    ],
    notFit: [
      "A simple site on managed hosting works fine. We will say so.",
      "You want a full-time operations seat on your own staff. See <a href=\"/hire-micro-founders/\">Hire Micro-Founders</a>.",
      "You only want a provider picked on price. A price list does not need us.",
    ],
    stats: [
      ["29%", "Organizations estimated that 29% of their cloud spend was wasted in 2026, the first rise in five years.", "Flexera, State of the Cloud Report 2026"],
      ["Two halves", "The provider secures the cloud itself; the customer secures what they put in it, and how much work that is depends on the services chosen.", "Amazon Web Services, Shared Responsibility Model"],
      ["Four measures", "DORA tracks how often you release, how long a change takes to go live, how often a release fails and how fast you recover, so speed and stability are read together.", "DORA (Google), as summarized by Atlassian"],
    ],
    note: "The Flexera figure comes from a survey of cloud decision-makers and is an estimate, not an audit. The AWS model is one provider’s wording; the other two describe the same split in their own terms. DORA is a research programme, not a rule. We use all three to ask the same plain questions before we touch anything.",
  },

  build: {
    h2: "Eight services, sorted by <em>what is hurting.</em>",
    p: "Start from the symptom, not the product name. The detail is on each service page.",
    items: [
      ["compass", "Cloud Architecture & Deployment", "For a new product, or a move, that needs a plan for where each part runs before anything is built or moved.", "/services/cloud-data-devops/cloud-architecture/", "Design"],
      ["cloud", "AWS, Azure & GCP", "For picking a cloud provider, or getting more out of the one you already pay for.", "/services/cloud-data-devops/aws-azure-gcp/", "Choose and use"],
      ["pipeline", "DevOps & CI/CD", "For releases that are slow, manual or frightening, and for the day only one person knows how to deploy.", "/services/cloud-data-devops/devops-cicd/", "Release"],
      ["box", "Kubernetes & Containerization", "For products that have outgrown a single server and need to run in containers that start the same way every time.", "/services/cloud-data-devops/kubernetes/", "Package"],
      ["shield", "Cloud Security & Monitoring", "For knowing who can reach what, and how you would find out if someone did.", "/services/cloud-data-devops/cloud-security/", "Protect"],
      ["db", "Data Engineering & ETL", "For data that sits in many places and has to arrive in one reliable shape.", "/services/cloud-data-devops/data-engineering/", "Move data"],
      ["chart", "Data Analytics & BI", "For dashboards and reports that people trust enough to act on.", "/services/cloud-data-devops/analytics-bi/", "See"],
      ["gauge", "MLOps & LLMOps", "For models and language-model features already live, which need watching and safe updates.", "/services/cloud-data-devops/mlops-llmops/", "Keep models honest"],
    ],
    note: "A move to the cloud usually touches four of these: design, provider, releases and security. Data and models come next. The architecture design says which, and in what order.",
    cta: "Not sure which of the eight? Tell us what keeps you up at night and <span>we will point to one</span>.",
  },

  uses: {
    h2: "Where a bad night <em>costs the most.</em>",
    p: "Healthcare and fintech first, where systems hold sensitive records and money and cannot simply be switched off.",
    items: [
      ["assets/img/work-emr.jpg", "Healthcare &amp; healthtech", "Who may open which record", "Access, backups and a trail of who changed what, set up inside whatever rules your compliance team has told us apply."],
      ["assets/img/out-accounting.jpg", "Fintech &amp; financial services", "Money that survives a restart", "Payment and ledger systems where a failed server must not lose or repeat a transaction, with a tested way to restore."],
      ["assets/img/industries/ecommerce.jpg", "Marketplaces &amp; e-commerce", "Traffic that arrives all at once", "Sales days and campaigns that send ten times the usual visitors, handled without a bill that surprises you the month after."],
      ["assets/img/industries/saas.jpg", "SaaS &amp; B2B tools", "What each customer costs you", "Hosting and data set up so you can see cost by customer or by feature, and price on facts."],
    ],
  },

  how: {
    h2: "Five steps, <em>each ending in proof.</em>",
    p: "A written sheet, a design, a rebuild, a rehearsal and a handover. Each step produces something you can check.",
    lead: {
      h3: "The engineer who rebuilds it from scratch to prove it can be.",
      p: "A senior Micro-Founder leads the work and tests their own setup by tearing it down and building it again. Before the first change, they put five questions to you.",
      qs: [
        ["Who are your users?", "When are they online, and what happens to them if it is down for an hour?"],
        ["What problem are you solving?", "Cost, speed of release, risk, or a deadline such as a contract ending."],
        ["How will success be measured?", "Release time, incidents, the monthly bill, time to restore."],
        ["What should be built now?", "The smallest move that removes the worst risk."],
        ["What can wait?", "Moves that work today and can stay."],
      ],
    },
    steps: [
      ["Write the production sheet", "Before any change", "We list what runs where, who can deploy, who has access, what it costs per month and what happens when it fails. Gaps stay on the page as gaps.", "Production sheet"],
      ["Draw the smallest move", "Before any change", "We design where each part should run and choose the least a move needs, so you pay for no more than the risk asks.", "Target design"],
      ["Rebuild it in an empty account", "First build", "The setup is written as instructions a machine can run, then run in a clean account. If the copy differs from the original, the sheet was wrong and we fix the sheet.", "Rebuild proof"],
      ["Rehearse the move, then do it", "Before the move", "We run the move on a copy, time it and write down what broke. The real move follows the rehearsed order, with a way back at every stage.", "Rehearsal log"],
      ["Watch it, then hand it over", "After the move", "Alerts, a monthly cost limit and a restore test go in before we step back. The runbook is written for whoever is on call, who may not be us.", "Runbook and alerts"],
    ],
  },

  get: {
    h2: "What you can hand <em>to the next engineer.</em>",
    p: "Each item is written so a stranger could pick it up.",
    items: [
      ["The production sheet", "One page: what runs where, who can change it, what it costs and who is called when it fails."],
      ["The setup as code", "Your cloud setup written as instructions a machine can run, kept with your own code."],
      ["A release pipeline", "Changes tested and deployed the same way each time, with a way to undo one."],
      ["Alerts and a cost limit", "Messages for the things that matter, and a warning before the bill passes the line you set."],
      ["A restore test", "Proof that a backup can be brought back, with the time it took."],
      ["A runbook", "Plain steps for the person on call: what to check, what to restart, who to call."],
    ],
  },

  tech: {
    h2: "Tools chosen for the job, <em>not the trend.</em>",
    p: "We name the tools we use; we do not claim every product on the market.",
    groups: [
      ["Cloud", ["AWS", "Google Cloud", "Azure", "Vercel"]],
      ["Packaging and running", ["Docker", "Kubernetes"]],
      ["Data", ["PostgreSQL", "MySQL", "MongoDB", "Redis", "Supabase"]],
      ["Code that runs on it", ["Python (FastAPI, Django)", "Node.js", "NestJS", "Express.js", "Temporal"]],
    ],
  },

  work: {
    h2: "Three systems we <em>helped keep running.</em>",
    p: "None of these is a textbook migration. Each shows a habit we would bring to one.",
    items: [
      ["Deploy and watch", "Live on Google Cloud, with someone watching", "Lemmata’s assistants answer leaders’ questions from company data. The Micro-Founder on that work deployed them to Google Cloud and kept an eye on them in production.", "Lemmata"],
      ["Built for real load", "Slow work moved off the main road", "Cloaked protects people’s digital identity. Slow jobs were pulled out of the path a user waits on, results were cached, and the architecture was made to cope with many users at the same moment.", "Cloaked"],
      ["Release safely", "A release with a backup and a rollback", "InfosecAgent serves security consultancies, each in its own workspace. Every production release was prepared with a database backup and a way to roll it back, so a bad release could be undone.", "InfosecAgent"],
    ],
  },

  banner: {
    img: "assets/img/services/cloud-rack.jpg",
    h2: "Tell us where it runs today. <em>We will tell you what we would check first.</em>",
    p: "Share what you run on, what it costs and what worries you. You leave with the first lines of a production sheet and the service that fits.",
  },

  more: {
    label: "Beyond infrastructure",
    h2: "Somewhere to run is only useful <em>with something to run.</em>",
    p: "A product needs software worth hosting and, often, AI built into it. The same Micro-Founder can lead either.",
    items: [
      ["sw", "Software Development", "The product itself: new builds, old systems brought up to date, and the connections between them.", "/services/software-development/"],
      ["ai", "AI Development", "AI features that run on the setup you build here.", "/services/ai-development/"],
      ["people", "Hire Micro-Founders", "A senior engineer on your own team, instead of a project.", "/hire-micro-founders/"],
    ],
    dark: { h3: "All services", p: "All five areas, side by side.", href: "/services/" },
  },

  faq: {
    h2: "Questions before you <em>move anything.</em>",
    items: [
      ["What are cloud migration services?", "Cloud migration services move an application, its data and its supporting systems from servers you run, or from another provider, to a cloud provider such as AWS, Google Cloud or Azure. Good ones also cover what comes after: releases, security, monitoring and cost. Here the work starts with a Micro-Founder writing down what runs today."],
      ["How much do cloud migration services cost, and how long does a move take?", "It depends on what is moving, so a price or a date before we have seen it would be a guess. Cost rises with the amount of data, the number of systems, how well today’s setup is written down and how little downtime you can accept. After the production sheet and the rehearsal, we give a figure for the first stage, with the assumptions beside it. No hidden charges."],
      ["Do we need to move to the cloud at all?", "Not always. A small site on managed hosting that works and costs little should usually stay where it is. A move makes sense when releases are manual and risky, one machine is a single point of failure, you need to grow quickly, or a contract ends on the old servers. We will tell you when the answer is no."],
      ["Which of these eight services is ours?", "Start with what hurts. Slow or frightening releases are <a href=\"/services/cloud-data-devops/devops-cicd/\">DevOps and CI/CD</a>. A product that outgrew one server is <a href=\"/services/cloud-data-devops/kubernetes/\">Kubernetes and containerization</a>. Choosing a provider is <a href=\"/services/cloud-data-devops/aws-azure-gcp/\">AWS, Azure and GCP</a>. A plan for where everything lives is <a href=\"/services/cloud-data-devops/cloud-architecture/\">cloud architecture</a>. Exposure is <a href=\"/services/cloud-data-devops/cloud-security/\">cloud security</a>. Scattered data is <a href=\"/services/cloud-data-devops/data-engineering/\">data engineering</a>, untrusted reports are <a href=\"/services/cloud-data-devops/analytics-bi/\">analytics and BI</a>, and live models are <a href=\"/services/cloud-data-devops/mlops-llmops/\">MLOps and LLMOps</a>."],
      ["Should we use AWS, Azure or Google Cloud?", "Usually the one your team, your customers or your existing tools already point to. The three can all run most products, and the real differences are in pricing, a few services and the skills you can hire. We compare them against your workload, and a single provider is often simpler than several. The <a href=\"/services/cloud-data-devops/aws-azure-gcp/\">AWS, Azure and GCP</a> page goes into this."],
      ["Will the product go down during the move?", "It can be kept up through most moves, and we aim for that, but we do not promise zero downtime before seeing the system. We rehearse the move on a copy, time each stage, move the least risky parts first and keep a way back until the new setup has run cleanly. If a short pause is unavoidable we agree the time with you in advance."],
      ["Who is responsible for security in the cloud?", "Both sides. The provider secures the cloud itself, and you secure what you put in it: your data, access rules and settings. How much work that is depends on the services you choose. We set up access and monitoring on your side and write down who can reach what."],
    ],
  },

  book: {
    h2: "Show us where it runs. <em>Leave with the production sheet started.</em>",
    p: "Ayesha Maryam, our Chief Revenue Officer, spends 30 minutes on where the product runs, what it costs and what worries you. You leave knowing which of the eight services fits and what we would check first.",
    steps: [
      ["Tell us where it runs.", "Provider, servers, who deploys, what it costs."],
      ["We work through the five questions.", "Users, problem, success, what now, what can wait."],
      ["You get a free architecture design.", "A written plan, with the first lines of the production sheet."],
    ],
  },
};
