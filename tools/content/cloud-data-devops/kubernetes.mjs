// Kubernetes & Containerization · copy from "Kubernetes Containerization Page" (Google Drive)
export default {
  slug: "kubernetes",
  name: "Kubernetes & Containerization",
  parentName: "Cloud, Data & DevOps",
  title: "Kubernetes Consulting Services",
  desc: "Kubernetes consulting services: we package your software in containers, and tell you honestly whether you need Kubernetes yet.",
  image: "assets/img/services/cloud-datacenter.jpg",
  heroTitle: "Kubernetes consulting services that make you <em>earn the cluster first</em>",
  lead: "We package your software in containers, and tell you honestly whether you need Kubernetes yet. If you do, we set it up with measured sizes and a way back. A Micro-Founder runs it, and you talk to them directly. For founders and product teams in the US, UK, Saudi Arabia and the UAE.",
  heroCta2: "See what we build",
  strip: ["Containers first", "Measured sizes", "Cluster only when needed", "No hidden charges"],
  formQ: "What do you run today, and what is hurting?",

  def: {
    h2: "A cluster is a cost. <em>Name what it buys you.</em>",
    p: [
      "Our Kubernetes consulting services start with a plain question: what problem would a cluster solve for you that a simpler setup would not? A Micro-Founder leads the work and you talk to them directly. Sometimes the answer is to package the app in containers and stop there.",
      "Kubernetes runs containers across many machines, and someone has to run Kubernetes itself. <span class=\"hl\">Count the reasons before you build the cluster</span>. If two or three are real, we build it and size every container from measurement. If none are, we say so, and you keep the money and the time.",
    ],
    fit: [
      "You run several services that need to grow and shrink on their own.",
      "Traffic comes in bursts, and one machine cannot take the peak.",
      "Different teams ship to the same platform and need clear limits.",
      "You already run containers, and they restart or run out of memory.",
    ],
    notFit: [
      "You have one app, one database and steady traffic.",
      "Nobody on the team has run a cluster before.",
      "You want to choose a cloud first. See <a href=\"/services/cloud-data-devops/aws-azure-gcp/\">AWS, Azure &amp; GCP</a>.",
    ],
    stats: [
      ["Mostly managed", "Datadog is reported to find that 90% of Kubernetes deployments use a managed Kubernetes service from a cloud provider.", "Cloud Native Now, citing Datadog"],
      ["Two different settings", "A request reserves capacity so the scheduler can place the container; a limit caps use while it runs. A memory limit that is hit can get the container killed.", "Kubernetes documentation; Cast AI"],
      ["Memory cannot be taken back", "Memory cannot be reclaimed from a running container without killing it, which is why a memory limit that is too low shows up as a restart.", "Robusta, attributing the advice to a Kubernetes maintainer"],
    ],
    note: "The 90% figure comes from a news article and not from Datadog’s own report, and the other two are vendor and practitioner guidance. We use them as questions to ask, not as promises.",
  },

  build: {
    h2: "Six things we set up, <em>in the order you need them.</em>",
    p: "The first two are often the whole job.",
    items: [
      ["box", "Your app in containers", "Each part of your software packaged with what it needs, so it runs the same on a laptop and on a server.", null, "Package"],
      ["check", "A cluster-need check", "A short written test of whether you need a cluster yet, with the reasons counted and the simpler options named.", null, "Decide"],
      ["gauge", "A sizing sheet for every container", "What each container needs, measured under load, and the requests and limits set from those numbers.", null, "Size"],
      ["cloud", "A cluster, managed or your own", "Set up on the cloud you already use, with a managed service unless there is a reason not to.", null, "Run"],
      ["chart", "Scaling rules", "When to add more copies of a container, and when to stop, tested with a burst.", null, "Grow"],
      ["refresh", "Safe rollouts and a way back", "New versions go out in small steps, and the last good version stays ready.", null, "Release"],
    ],
    note: "How code reaches production is on the <a href=\"/services/cloud-data-devops/devops-cicd/\">DevOps</a> page. Protecting the cluster is on the <a href=\"/services/cloud-data-devops/cloud-security/\">Cloud Security</a> page.",
    cta: "Tell us what you run today. <span>We will count the reasons for a cluster, out loud.</span>",
  },

  uses: {
    h2: "Where more than one machine <em>starts to matter.</em>",
    p: "Healthcare and fintech first, where a restart at the wrong moment has a cost.",
    items: [
      ["assets/img/work-emr.jpg", "Healthcare &amp; healthtech", "Services that stay up for the people on shift", "Containers sized and restarted safely, so a busy morning does not take a scheduling or records service down."],
      ["assets/img/out-accounting.jpg", "Fintech &amp; financial services", "Peaks without a missed payment step", "Scaling rules tested against a burst, with the same job never run twice if a container restarts."],
      ["assets/img/industries/logistics.jpg", "Marketplaces &amp; e-commerce", "A sale day that is only a bigger Tuesday", "Capacity added in advance and by rule, then released when the rush has passed."],
      ["assets/img/industries/saas.jpg", "SaaS &amp; B2B tools", "One platform, many customers", "Limits per service so one customer’s heavy job does not slow everyone else down."],
    ],
  },

  how: {
    h2: "Five steps, from a container <em>to a cluster you chose.</em>",
    p: "Package it, count the reasons, measure it, run it, then rehearse the bad day.",
    lead: {
      h3: "The engineer who talked a team out of a cluster.",
      p: "A senior Micro-Founder owns this work, and has told a team that one well-set-up server was enough. They are just as ready to build a cluster when the reasons add up. Before any setup, they ask five questions.",
      qs: [
        ["Who are your users?", "Who feels it when a service restarts, and when?"],
        ["What problem are you solving?", "Peaks, restarts, slow releases, or a cluster someone wants for its own sake."],
        ["How will success be measured?", "Fewer restarts, a peak survived, a release that needs no one up late."],
        ["What should be built now?", "Containers for the main services, and a measured size for each."],
        ["What can wait?", "A cluster, autoscaling and every service that is not under strain."],
      ],
    },
    steps: [
      ["Put one service in a container", "Before any setup", "We package the main service and run it the way it will run live, with its settings kept outside the code.", "Container, tested"],
      ["Count the reasons", "Before any setup", "We score your need against a short list: growth by service, bursts, many teams, restarts. We write down the simpler options too.", "Cluster-need check"],
      ["Measure, then size", "First build", "We run the container under realistic load and set requests and limits from what we see, not from guesses.", "Sizing sheet"],
      ["Run it, and break it", "Before wider launch", "If a cluster is justified, we build it, then kill containers and a machine on purpose and watch what happens.", "Failure rehearsal"],
      ["Review the settings after a month", "After launch", "We compare the sizing sheet with real use, and trim what is reserved but never used.", "Month-one review"],
    ],
  },

  get: {
    h2: "What your team keeps, <em>and can read.</em>",
    p: "Plain files and notes, so the next engineer is not starting from nothing.",
    items: [
      ["Container definitions", "The files that build each service, kept in your repository."],
      ["The cluster-need check", "Reasons counted and options named, with our recommendation."],
      ["The sizing sheet", "What each container needs, measured, and the settings chosen."],
      ["Scaling and rollout rules", "When copies are added, how new versions go out and how to go back."],
      ["A failure rehearsal report", "What we broke on purpose and what happened."],
      ["Hand-over notes", "How to deploy, what to watch and who to ask."],
    ],
  },

  tech: {
    h2: "Containers first, <em>on the cloud you already use.</em>",
    p: "Your accounts, not ours, wherever that is possible.",
    groups: [
      ["Containers and clusters", ["Docker", "Kubernetes"]],
      ["Cloud", ["AWS", "Google Cloud", "Azure"]],
      ["Code that runs in them", ["Python (FastAPI, Django)", "Node.js", "NestJS", "Express.js"]],
      ["Supporting services", ["PostgreSQL", "MySQL", "MongoDB", "Redis", "Supabase", "Temporal"]],
    ],
  },

  work: {
    h2: "Three systems that <em>had to take a crowd.</em>",
    p: "None is a Kubernetes engagement. Each is a load problem we have met.",
    items: [
      ["Many at once", "Effects that keep up with a crowd", "Suuvo’s effects run inside the app’s own backend and media pipeline, which many people use at once.", "Suuvo"],
      ["Bursts", "A flood of messages handled once each", "Revora groups bursts of messages, blocks duplicates and saves progress, so a restart does not repeat or lose work.", "Revora"],
      ["Many customers", "Each customer in its own space", "InfosecAgent keeps each consultancy in its own workspace, and ships to production with a backup taken and a rollback ready.", "InfosecAgent"],
    ],
  },

  banner: {
    img: "assets/img/pages/tech-team-office.jpg",
    h2: "Tell us what you run. <em>We will say if it needs a cluster.</em>",
    p: "Send us the services you run, how often they restart and when traffic peaks. We reply with a short answer: containers only, a managed cluster, or not yet.",
  },

  more: {
    label: "More from Cloud, Data & DevOps",
    h2: "If a cluster is not the answer, <em>look at these.</em>",
    p: "Choose by what is hurting.",
    items: [
      ["pipeline", "DevOps & CI/CD", "Pick this if the pain is getting code live, not where it runs.", "/services/cloud-data-devops/devops-cicd/"],
      ["compass", "Cloud Architecture & Deployment", "Pick this if the whole design needs a second look.", "/services/cloud-data-devops/cloud-architecture/"],
      ["cloud", "AWS, Azure & GCP", "Pick this if you have not yet chosen where to run.", "/services/cloud-data-devops/aws-azure-gcp/"],
      ["shield", "Cloud Security & Monitoring", "Pick this if you worry about who can reach the cluster.", "/services/cloud-data-devops/cloud-security/"],
      ["db", "Data Engineering & ETL", "Pick this if the load is data moving, not users arriving.", "/services/cloud-data-devops/data-engineering/"],
      ["chart", "Data Analytics & BI", "Pick this if you need to see numbers, not run services.", "/services/cloud-data-devops/analytics-bi/"],
      ["gauge", "MLOps & LLMOps", "Pick this if the workload is a live model.", "/services/cloud-data-devops/mlops-llmops/"],
    ],
    dark: { h3: "Cloud, Data & DevOps", p: "The whole area, side by side.", href: "/services/cloud-data-devops/" },
    note: "Want this skill on your own staff? A Micro-Founder can join them. <a href=\"/hire-micro-founders/\">Hire Micro-Founders →</a>",
  },

  faq: {
    h2: "Questions before you <em>build a cluster.</em>",
    items: [
      ["What do Kubernetes consulting services include?", "Kubernetes consulting services cover deciding whether you need a cluster, packaging your software in containers, sizing each container, setting up the cluster, and planning rollouts and a way back. Ours starts with a written check of whether a cluster is justified. A Micro-Founder leads and you talk to them directly."],
      ["What is the difference between Docker and Kubernetes?", "Docker packages software and its needs into a container. Kubernetes runs many containers across many machines, restarts them if they fail, and adds copies when load rises. You can use Docker without Kubernetes, and many teams should start there."],
      ["How much do Kubernetes consulting services cost?", "Cost follows the number of services, how much traffic peaks and whether you need a cluster at all, so we ask first. After the cluster-need check we price the first piece of work and list our assumptions. No hidden charges."],
      ["Do we need Kubernetes?", "Often not yet. Guides for small teams tend to agree that one app, steady traffic and nobody who has run a cluster are signs to wait. Reasons to build one include several services that scale on their own, bursts and many teams. We count them with you and write the answer down."],
      ["Should we use a managed Kubernetes service or run our own?", "Managed, unless you have a reason not to. Your cloud provider runs the control part, and you run your containers. Cloud Native Now reports Datadog finding that about 90% of deployments use a managed service. Running your own adds work that few product teams need."],
      ["Why do our containers keep restarting?", "A common cause is a memory limit set lower than what the app needs. Kubernetes can kill a container that goes past its memory limit, and it shows as a restart. We measure real use under load and set the numbers from that. Other causes are failed health checks and crashes in the code."],
      ["Can you move our existing containers or cluster to something simpler, or fix it?", "Yes. We start by reading what runs today, then recommend one of three: keep it, fix the settings, or move to something simpler. We write down what we found, including what we could not tell."],
    ],
  },

  book: {
    h2: "Bring what you run. <em>Leave knowing whether it needs a cluster.</em>",
    p: "In 30 minutes, Ayesha Maryam, our Chief Revenue Officer, goes through what you run, how it behaves under load and what hurts. You leave with a first answer: containers only, a managed cluster, or not yet.",
    steps: [
      ["Tell us what you run.", "Services, traffic, restarts."],
      ["We work through the five questions.", "Users, problem, success, what now, what can wait."],
      ["You get a free architecture design.", "A written plan that includes the cluster-need check."],
    ],
  },
};
