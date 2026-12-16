// DevOps & CI/CD · copy from "DevOps CICD Page" (Google Drive)
export default {
  slug: "devops-cicd",
  name: "DevOps & CI/CD",
  parentName: "Cloud, Data & DevOps",
  title: "DevOps Consulting Services",
  desc: "DevOps consulting services: small changes, tested every time, with the way back built before the way forward, so a release becomes routine.",
  image: "assets/img/pages/tech-code-screen.jpg",
  heroTitle: "DevOps consulting services that <em>make a release boring</em>",
  lead: "We make shipping software routine: small changes, tested every time, with the way back built before the way forward. A Micro-Founder runs it, and you talk to them directly. For founders and product teams in the US, UK, Saudi Arabia and the UAE.",
  heroCta2: "See what we build",
  strip: ["The undo built first", "Small releases", "Every change tested", "No hidden charges"],
  formQ: "How do you release today, and what goes wrong?",

  def: {
    h2: "A release should be <em>the least exciting thing you do.</em>",
    p: [
      "Our DevOps consulting services set up how your code gets from a developer’s laptop to your customers: the build, the tests, the release and the way to undo it. A Micro-Founder owns the work from the first look to the last handover, and you can talk to them any day.",
      "Teams that fear releases ship rarely, so each release is bigger and scarier. We turn that round. <span class=\"hl\">The way back is built before the way forward</span>, changes stay small, and every one is tested the same way. Then releasing becomes routine, and you ship more often because it is safe.",
    ],
    fit: [
      "Releases are manual, and one person knows the steps.",
      "You avoid releasing on Fridays, or before a big day.",
      "A release has broken production, and fixing it took hours.",
      "Tests exist but nobody trusts them, or they run by hand.",
    ],
    notFit: [
      "You need to decide where things run first. See <a href=\"/services/cloud-data-devops/cloud-architecture/\">Cloud Architecture &amp; Deployment</a>.",
      "You only want containers for a product that has outgrown one server. See <a href=\"/services/cloud-data-devops/kubernetes/\">Kubernetes</a>.",
      "You want a permanent operations hire on your own staff. See <a href=\"/hire-micro-founders/\">Hire Micro-Founders</a>.",
    ],
    stats: [
      ["At least daily", "Continuous integration means each person merges their work into the shared code at least once a day, with an automated build checking every merge.", "Martin Fowler, Continuous Integration"],
      ["A few minutes", "If a broken build cannot be fixed within minutes, the change that broke it should be found and reverted.", "DORA, Continuous integration capability"],
      ["Recovery time", "DORA measures how long a team takes to recover from a failed deployment, next to how often deployments fail, separating speed from instability.", "DORA, Software delivery performance metrics"],
    ],
    note: "These are practices from long-running research and writing, not guarantees. DORA studies many teams and finds patterns, not promises for yours. We use them as the first questions to ask of a release process.",
  },

  build: {
    h2: "Six parts of a release <em>you can trust.</em>",
    p: "Most teams need three or four. Tell us which step hurts most and we start there.",
    items: [
      ["check", "Automated build and tests", "Every change built and tested the same way, on every merge, with results the team can see.", null, "Build &amp; test"],
      ["pipeline", "A release pipeline", "One path from merged code to live, with the same steps each time and no hand-typed commands.", null, "Release"],
      ["refresh", "Safe rollout and rollback", "Staged releases, switches to turn a feature off, and a tested way to go back, including for database changes.", null, "Undo"],
      ["layers", "Preview and staging", "A place to try a change that looks like production, before it reaches a customer.", null, "Environments"],
      ["lock", "Keys and access in the pipeline", "Passwords and keys kept out of code, with only the pipeline allowed to use them.", null, "Secrets"],
      ["gauge", "Release measures", "How long a change takes to go live, how often a release fails and how fast you recover.", null, "Scorecard"],
    ],
    note: "Deciding where everything runs is on the <a href=\"/services/cloud-data-devops/cloud-architecture/\">Cloud Architecture</a> page. Running it in containers is on the <a href=\"/services/cloud-data-devops/kubernetes/\">Kubernetes</a> page.",
    cta: "Tell us about your last bad release. <span>We will say what we would have built first.</span>",
  },

  uses: {
    h2: "Where a bad release is <em>most expensive.</em>",
    p: "Healthcare and fintech first, where a faulty change affects records or money.",
    items: [
      ["assets/img/work-emr.jpg", "Healthcare &amp; healthtech", "A record of every change", "Releases that record who approved what and when, kept to the rules your compliance team sets."],
      ["assets/img/out-accounting.jpg", "Fintech &amp; financial services", "No half-finished release", "Changes that either go live whole or not at all, with an approval step and a quick way back."],
      ["assets/img/industries/ecommerce.jpg", "Marketplaces &amp; e-commerce", "Ship on quiet days, fix on busy ones", "Release timing and staged rollouts that keep risky changes away from your busiest hours."],
      ["assets/img/industries/saas.jpg", "SaaS &amp; B2B tools", "Small changes, many times a week", "A pipeline that lets a small team ship often without breaking what customers rely on."],
    ],
  },

  how: {
    h2: "Five steps, <em>undo first.</em>",
    p: "Watch a real release, write the undo, automate, release in small steps, then measure.",
    lead: {
      h3: "The engineer who has rolled back at the worst moment.",
      p: "A senior Micro-Founder runs this work, someone who has had to undo a release under pressure. That is why the undo comes first. Before touching a pipeline, they ask you five questions.",
      qs: [
        ["Who are your users?", "When can you least afford a bad release?"],
        ["What problem are you solving?", "Fear of releasing, slow delivery, a broken release or a lost weekend."],
        ["How will success be measured?", "Time from merge to live, failed releases, recovery time."],
        ["What should be built now?", "The one step that removes the most manual risk."],
        ["What can wait?", "Automation that saves minutes, not risk."],
      ],
    },
    steps: [
      ["Watch one real release", "Before any change", "We sit through a release and write down each manual step, who does it, how long it takes and what people dread.", "Release map"],
      ["Write the undo first", "Before any change", "For each kind of change, including database changes, we write and test how to go back. A release without a tested undo does not ship.", "Undo plan"],
      ["Automate the build and tests", "First build", "Every merge is built and tested automatically. When a build breaks, the team fixes or reverts it in minutes.", "Pipeline"],
      ["Release in small steps", "Before cutover", "Changes go out in small pieces, to a few users first, with switches to turn a feature off without a new release.", "Rollout plan"],
      ["Measure, then hand over", "After launch", "We track how long changes take, how often they fail and how fast you recover, and write the runbook for whoever releases next.", "Release scorecard"],
    ],
  },

  get: {
    h2: "What lets anyone <em>on the team release.</em>",
    p: "Each item is written so a new engineer can use it in their first week.",
    items: [
      ["The release map", "Every step of today’s release, with who does it and where it can go wrong."],
      ["The undo plan", "How to go back from each kind of change, tested and written down."],
      ["A pipeline in your own code", "Build, test and release steps stored with your code, which you own and can change."],
      ["A staging environment", "A copy of production for trying changes first."],
      ["A release scorecard", "Lead time, failed releases and recovery time, shown plainly."],
      ["A release runbook", "Plain steps for releasing, checking and undoing, for whoever is on duty."],
    ],
  },

  tech: {
    h2: "Tools your team <em>can keep using.</em>",
    p: "We build the pipeline in tools your engineers can read and change without us.",
    groups: [
      ["Cloud", ["AWS", "Google Cloud", "Azure", "Vercel"]],
      ["Packaging", ["Docker", "Kubernetes"]],
      ["Code it releases", ["Python (FastAPI, Django)", "Node.js", "NestJS", "Express.js", "React", "Next.js", "TypeScript"]],
      ["Data", ["PostgreSQL", "MySQL", "MongoDB", "Redis", "Supabase"]],
    ],
  },

  work: {
    h2: "Three habits that make <em>releases safer.</em>",
    p: "None is a DevOps engagement. Each shows a release habit we would bring to one.",
    items: [
      ["Undo ready", "Backup taken, rollback ready", "For InfosecAgent, every release to production came with a fresh database backup and a rollback ready, so a faulty one could be reversed.", "InfosecAgent"],
      ["Review before launch", "Changes checked before customers see them", "The Micro-Founder on PuppyPad’s support system reviews changes before launch and monitors production, so the team watching the dashboard sees problems early.", "PuppyPad"],
      ["Watch after release", "Running in production, with someone watching", "For Lemmata, the assistants were put live on Google Cloud and monitored there, across more than one client.", "Lemmata"],
    ],
  },

  banner: {
    img: "assets/img/pages/tech-team-collab.jpg",
    h2: "Tell us about your last bad release. <em>We will start with the undo.</em>",
    p: "Describe how a release goes today and what went wrong last time. You get a release map to start from, and the first step we would automate.",
  },

  more: {
    label: "More from Cloud, Data & DevOps",
    h2: "If releases are not the problem, <em>one of these may be.</em>",
    p: "Check what is hurting most.",
    items: [
      ["compass", "Cloud Architecture & Deployment", "Pick this if you have not yet decided where it runs or what must survive a failure.", "/services/cloud-data-devops/cloud-architecture/"],
      ["cloud", "AWS, Azure & GCP", "Pick this if you need to choose a cloud provider or trim a bill.", "/services/cloud-data-devops/aws-azure-gcp/"],
      ["box", "Kubernetes & Containerization", "Pick this if the product needs to run in containers across several machines.", "/services/cloud-data-devops/kubernetes/"],
      ["shield", "Cloud Security & Monitoring", "Pick this if your concern is who can reach what.", "/services/cloud-data-devops/cloud-security/"],
      ["db", "Data Engineering & ETL", "Pick this if data from many places must arrive in one shape.", "/services/cloud-data-devops/data-engineering/"],
      ["chart", "Data Analytics & BI", "Pick this if the data exists but the reports are not trusted.", "/services/cloud-data-devops/analytics-bi/"],
      ["gauge", "MLOps & LLMOps", "Pick this if a model is live and needs watching and safe updates.", "/services/cloud-data-devops/mlops-llmops/"],
    ],
    dark: { h3: "Cloud, Data & DevOps", p: "The whole area, side by side.", href: "/services/cloud-data-devops/" },
    note: "Want this skill on your own staff? A Micro-Founder can join them. <a href=\"/hire-micro-founders/\">Hire Micro-Founders →</a>",
  },

  faq: {
    h2: "Questions before you <em>change how you release.</em>",
    items: [
      ["What do DevOps consulting services include?", "DevOps consulting services set up how code is built, tested, released and watched, so shipping is routine and safe. Here that means a release map, a tested undo, an automated pipeline, a staging environment and a scorecard, led by a Micro-Founder who answers to you directly."],
      ["What is CI/CD?", "CI/CD stands for continuous integration and continuous delivery. Continuous integration means changes are merged often and checked by an automated build and tests. Continuous delivery means every passing change can be released by a routine step. Together they replace manual, risky releases with a repeatable path."],
      ["How much do DevOps consulting services cost?", "It depends on how your releases work today and how many systems are involved, so we do not quote before seeing them. After the release map we price the first improvement, with assumptions beside the figure. No hidden charges."],
      ["Can we outsource DevOps?", "Yes, and for many small teams it makes sense. The risk is that the pipeline lives only in the outsourcer’s head. We keep everything in your own accounts and code, write it down, and make sure your engineers can run it without us. DevOps outsourcing services work when you can leave."],
      ["How often should we release?", "As often as you can do it safely. For many web products that means several times a week, with small changes. Frequency is a result, not a target: it rises when releases are tested, reversible and small. We measure it alongside how often releases fail."],
      ["What happens when a release breaks production?", "You use the undo. The release is rolled back or the new feature switched off, then the cause is found calmly. This is why we write and test the undo first. After each incident we add a test so the same fault cannot slip through again."],
      ["Do we need Kubernetes to do DevOps well?", "No. Many products release safely on simpler setups. Kubernetes helps when a product has outgrown one server or needs many containers working together. We tell you if it is not worth its running cost yet. The <a href=\"/services/cloud-data-devops/kubernetes/\">Kubernetes page</a> covers it."],
    ],
  },

  book: {
    h2: "Walk us through a release. <em>Leave with the first step to automate.</em>",
    p: "Ayesha Maryam, our Chief Revenue Officer, spends 30 minutes on how you release today and what went wrong last time. You leave knowing which step we would build first.",
    steps: [
      ["Tell us how you release.", "Who does what, and what you dread."],
      ["We work through the five questions.", "Users, problem, success, what now, what can wait."],
      ["You get a free architecture design.", "A written plan that includes the release map."],
    ],
  },
};
