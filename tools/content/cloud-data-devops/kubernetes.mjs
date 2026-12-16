// Kubernetes & Containerization · no Drive doc for this page; copy written in the same format as its siblings
export default {
  slug: "kubernetes",
  name: "Kubernetes & Containerization",
  parentName: "Cloud, Data & DevOps",
  title: "Kubernetes Consulting Services",
  desc: "Kubernetes consulting and containerization: your product packaged so it starts the same way everywhere, and run on Kubernetes only when one server is no longer enough.",
  image: "assets/img/services/cloud-datacenter.jpg",
  heroTitle: "Kubernetes consulting that first asks <em>if you need Kubernetes yet</em>",
  lead: "We package your product into containers that start the same way on every machine, and run them on Kubernetes when one server is no longer enough. A Micro-Founder leads it and answers to you directly. For founders and product teams in the US, UK, Saudi Arabia and the UAE.",
  heroCta2: "See what we build",
  strip: ["Containers before clusters", "Same start on every machine", "An upgrade plan from day one", "No hidden charges"],
  formQ: "What runs today, and what has outgrown its server?",

  def: {
    h2: "A container is a promise. <em>A cluster is a commitment.</em>",
    p: [
      "Containerization packages your product with everything it needs, so it starts the same way on a laptop, a test server and production. Kubernetes runs many of those containers across many machines, restarts the ones that fail and adds more when traffic rises. A Micro-Founder leads the work and you talk to them directly.",
      "Most products need the first long before they need the second. So we <span class=\"hl\">containerize first and add Kubernetes only when the numbers ask for it</span>: more traffic than one server handles, many services that must run together, or a customer who needs it. A cluster has to be upgraded and watched for as long as it runs.",
    ],
    fit: [
      "The product works on one machine and fails on another.",
      "One server is close to full, or is a single point of failure.",
      "You run several services that must start, scale and restart together.",
      "You already run Kubernetes and nobody is sure how it is set up.",
    ],
    notFit: [
      "A single small service on managed hosting works fine. We will say so.",
      "Releases are the real pain, not where things run. See <a href=\"/services/cloud-data-devops/devops-cicd/\">DevOps &amp; CI/CD</a>.",
      "You have not decided where the product should run. See <a href=\"/services/cloud-data-devops/cloud-architecture/\">Cloud Architecture &amp; Deployment</a>.",
    ],
    stats: [
      ["3 versions", "The Kubernetes project maintains release branches for the three most recent minor versions only, so a cluster that is never upgraded falls out of support.", "Kubernetes documentation, Version Skew Policy"],
      ["Self-healing", "Kubernetes restarts containers that fail and replaces ones that stop answering their health checks, but only if those checks are written.", "Kubernetes documentation, Overview"],
      ["One image", "A container image holds the code, runtime, libraries and settings an application needs, so it runs the same way wherever it starts.", "Docker documentation, What is a container?"],
    ],
    note: "These are the projects’ own descriptions of how their tools work, not measures of any one product. The point is the same in all three: containers remove “it works on my machine”, and a cluster only helps if someone keeps it upgraded and tells it what healthy looks like.",
  },

  build: {
    h2: "Six pieces of <em>container work.</em>",
    p: "Most teams need two or three. The one that is causing outages goes first.",
    items: [
      ["box", "Containers for your services", "Each service packaged as a small, repeatable image, with settings and secrets kept outside it.", null, "Package"],
      ["layers", "Local and test environments that match live", "The same images running on a laptop, in testing and in production, so a bug seen in one is seen in all.", null, "Match"],
      ["cloud", "A managed Kubernetes cluster", "A cluster on your chosen cloud, sized for today, with separate spaces for testing and live.", null, "Cluster"],
      ["gauge", "Scaling and health checks", "Rules for when to add or remove copies, and checks that tell the cluster when a service is unwell.", null, "Scale"],
      ["refresh", "Upgrades without downtime", "A written, rehearsed path for upgrading the cluster and its add-ons before support ends.", null, "Upgrade"],
      ["search", "A review of an existing cluster", "What runs, what it costs, who can change it and what would break first, in plain words.", null, "Review"],
    ],
    note: "How releases reach the cluster is on the <a href=\"/services/cloud-data-devops/devops-cicd/\">DevOps &amp; CI/CD</a> page. Who can reach what inside it is on the <a href=\"/services/cloud-data-devops/cloud-security/\">Cloud Security</a> page.",
    cta: "Not sure you need Kubernetes? Tell us what runs today and <span>we will say if a simpler setup will do</span>.",
  },

  uses: {
    h2: "Where a stuck server <em>costs the most.</em>",
    p: "Healthcare and fintech first, where a service that stops must come back without someone noticing first.",
    items: [
      ["assets/img/work-emr.jpg", "Healthcare &amp; healthtech", "Services that come back on their own", "Booking and record services restarted automatically when they fail, inside the rules your compliance team sets."],
      ["assets/img/out-accounting.jpg", "Fintech &amp; financial services", "No half-finished work after a restart", "Payment and ledger jobs designed so a container that stops mid-task does not lose or repeat a transaction."],
      ["assets/img/industries/ecommerce.jpg", "Marketplaces &amp; e-commerce", "More copies on sale days", "Extra copies added when traffic rises and removed after, with a ceiling so the bill stays readable."],
      ["assets/img/industries/saas.jpg", "SaaS &amp; B2B tools", "Many services, one way to run them", "Several small services started, scaled and updated the same way, so a small team can run them all."],
    ],
  },

  how: {
    h2: "Five steps, <em>containers before clusters.</em>",
    p: "Map what runs, package it, prove it starts anywhere, then add a cluster only if the numbers ask for one.",
    lead: {
      h3: "The engineer who has upgraded a cluster at midnight.",
      p: "A senior Micro-Founder leads this, someone who has kept a cluster running through an upgrade and knows what it costs to own one. Before packaging anything, they ask you five questions.",
      qs: [
        ["Who are your users?", "When is traffic highest, and what happens to them if a service stops?"],
        ["What problem are you solving?", "A full server, a single point of failure, slow environments or an untidy cluster."],
        ["How will success be measured?", "Time to recover, time to add capacity, monthly cost, upgrades done on time."],
        ["What should be built now?", "Containers for the services on the main path."],
        ["What can wait?", "A cluster, extra add-ons and more regions, until the numbers ask for them."],
      ],
    },
    steps: [
      ["Map what runs", "Before any change", "Every service, what it depends on, how it starts and how much it uses, written on one page.", "Service map"],
      ["Package each service", "First build", "Each service becomes a container image, with settings and secrets kept outside it and a health check written in.", "Container images"],
      ["Prove it starts anywhere", "Before launch", "The same images run on a laptop, in testing and in a clean account. Anything that differs is fixed before going further.", "Start-anywhere test"],
      ["Add the cluster, if needed", "If the numbers ask", "When one server is no longer enough, we set up a managed cluster with scaling rules and separate spaces for testing and live.", "Cluster set-up"],
      ["Plan the upgrades, then hand over", "After launch", "A written upgrade path, alerts and a runbook go in before we step back, so the cluster stays supported.", "Upgrade plan and runbook"],
    ],
  },

  get: {
    h2: "What your team can <em>run without us.</em>",
    p: "Each item is written so a new engineer can use it in their first week.",
    items: [
      ["The service map", "Every service, what it needs and how it starts."],
      ["Container images in your own code", "Build files kept with your code, which you own and can change."],
      ["A start-anywhere test", "Proof that the same images run the same way in every environment."],
      ["A cluster set-up record", "What runs where, who can change it and which scaling rules are on."],
      ["An upgrade plan", "When each part falls out of support, and the rehearsed path to the next version."],
      ["A runbook", "Plain steps for the person on call: what to check, what to restart, who to call."],
    ],
  },

  tech: {
    h2: "Tools that keep <em>containers running.</em>",
    p: "Common, well-documented tools, so the next engineer can read what we leave.",
    groups: [
      ["Packaging and running", ["Docker", "Kubernetes"]],
      ["Cloud", ["AWS", "Google Cloud", "Azure"]],
      ["Code inside the containers", ["Python (FastAPI, Django)", "Node.js", "NestJS", "Express.js", "Temporal"]],
      ["Data", ["PostgreSQL", "MySQL", "MongoDB", "Redis"]],
    ],
  },

  work: {
    h2: "Three products that <em>had to keep running.</em>",
    p: "None is a Kubernetes engagement. Each shows a habit we would bring to one.",
    items: [
      ["A way back", "Releases with a backup and a rollback", "For InfosecAgent, every production release was prepared with a database backup and a way to roll it back, so a bad release could be undone.", "InfosecAgent"],
      ["Built for real load", "Slow work moved off the main road", "On Cloaked, slow jobs were pulled out of the path a user waits on, results were cached, and the backend was made to cope with many users at once.", "Cloaked"],
      ["Watched in production", "Live on Google Cloud, with someone watching", "Lemmata’s assistants were deployed to Google Cloud and monitored there as each client’s setup grew.", "Lemmata"],
    ],
  },

  banner: {
    img: "assets/img/pages/tech-team-office.jpg",
    h2: "Tell us what has outgrown its server. <em>We will say what it needs next.</em>",
    p: "Share what runs today, how busy it gets and what failed last. You get a first service map, and an honest answer on whether a cluster is worth it yet.",
  },

  more: {
    label: "More from Cloud, Data & DevOps",
    h2: "If containers are not the problem, <em>one of these may be.</em>",
    p: "Choose by what is hurting.",
    items: [
      ["compass", "Cloud Architecture & Deployment", "Pick this if you have not decided where things run or what must survive a failure.", "/services/cloud-data-devops/cloud-architecture/"],
      ["cloud", "AWS, Azure & GCP", "Pick this if you need to choose a cloud provider or trim a bill.", "/services/cloud-data-devops/aws-azure-gcp/"],
      ["pipeline", "DevOps & CI/CD", "Pick this if releases are slow, manual or scary.", "/services/cloud-data-devops/devops-cicd/"],
      ["shield", "Cloud Security & Monitoring", "Pick this if your question is who can reach what.", "/services/cloud-data-devops/cloud-security/"],
      ["db", "Data Engineering & ETL", "Pick this if data from many places must arrive in one shape.", "/services/cloud-data-devops/data-engineering/"],
      ["chart", "Data Analytics & BI", "Pick this if the data exists but the reports are not trusted.", "/services/cloud-data-devops/analytics-bi/"],
      ["gauge", "MLOps & LLMOps", "Pick this if a model is live and needs watching and safe updates.", "/services/cloud-data-devops/mlops-llmops/"],
    ],
    dark: { h3: "Cloud, Data & DevOps", p: "The whole area, side by side.", href: "/services/cloud-data-devops/" },
    note: "Want this skill on your own staff? A Micro-Founder can join them. <a href=\"/hire-micro-founders/\">Hire Micro-Founders →</a>",
  },

  faq: {
    h2: "Questions before you <em>move to containers.</em>",
    items: [
      ["What is containerization?", "Containerization packages an application with the code, runtime, libraries and settings it needs into one image. The image starts the same way on any machine that can run containers, which removes most “it works on my machine” problems and makes releases repeatable."],
      ["What is the difference between Docker and Kubernetes?", "Docker builds and runs containers. Kubernetes runs many containers across many machines: it decides where each one runs, restarts the ones that fail and adds copies when traffic rises. Most products need containers well before they need Kubernetes."],
      ["Do we need Kubernetes?", "Often not yet. A product with one or two services and steady traffic usually runs well on a simpler managed service. Kubernetes earns its cost when one server is not enough, when many services must run together, or when a customer requires it. We will tell you which side you are on."],
      ["How much does Kubernetes consulting cost?", "It depends on how many services there are, whether a cluster is needed at all and what already exists. After the service map we price the first step, with our assumptions beside the figure. No hidden charges."],
      ["Should we use managed Kubernetes or run our own?", "Managed, in almost every case. AWS, Google Cloud and Azure each offer a managed service that looks after the control layer for you, which leaves less to upgrade and secure. Running your own makes sense only for unusual rules or very large scale."],
      ["What happens when a container fails?", "If health checks are written, Kubernetes notices and restarts it or sends traffic to a healthy copy. That is why we write the checks when we package each service, and why jobs are designed so a stop part-way through does not lose or repeat work."],
      ["Can you take over a cluster someone else set up?", "Yes. We start with a review: what runs, what it costs, who can change it, which versions are out of support and what would break first. You get the list in plain words, and can act on it yourself or ask us to."],
    ],
  },

  book: {
    h2: "Show us what runs. <em>Leave knowing if you need a cluster.</em>",
    p: "Ayesha Maryam, our Chief Revenue Officer, spends 30 minutes on what you run, how busy it gets and what has failed. You leave knowing whether containers alone will do, or a cluster is worth it.",
    steps: [
      ["Tell us what runs.", "Services, servers, traffic and what failed last."],
      ["We work through the five questions.", "Users, problem, success, what now, what can wait."],
      ["You get a free architecture design.", "A written plan that includes the first service map."],
    ],
  },
};
