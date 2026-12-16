// Cloud Security & Monitoring · no Drive doc for this page; copy written in the same format as its siblings
export default {
  slug: "cloud-security",
  name: "Cloud Security & Monitoring",
  parentName: "Cloud, Data & DevOps",
  title: "Cloud Security & Monitoring Services",
  desc: "Cloud security and monitoring services: a written list of who can reach what, access cut to what each person needs, and alerts that tell you when something changes.",
  image: "assets/img/pages/tech-circuit-board.jpg",
  heroTitle: "Cloud security services that start with <em>who can reach what</em>",
  lead: "We write down who and what can reach each part of your cloud, cut access to what each one needs, and set up monitoring that tells you when something changes. A Micro-Founder leads it and answers to you directly. For founders and product teams in the US, UK, Saudi Arabia and the UAE.",
  heroCta2: "See what we build",
  strip: ["An access list first", "Least access by default", "Alerts that reach a person", "No hidden charges"],
  formQ: "What do you run, and who has access today?",

  def: {
    h2: "You cannot protect <em>what you have not listed.</em>",
    p: [
      "Cloud security covers the part of the cloud that is yours to secure: accounts, access, data, settings and the alerts that tell you something is wrong. The provider secures the cloud itself; what you put in it is up to you. A Micro-Founder leads the work and you talk to them directly.",
      "Most cloud accounts grow one favour at a time: a key for a contractor, an admin role for a test, a bucket opened for a demo. So before changing anything we write <span class=\"hl\">a list of who and what can reach each part</span>, then cut every entry down to what it needs, and set alerts for the changes that matter.",
    ],
    fit: [
      "Nobody can say who has admin access to your cloud today.",
      "Former staff or contractors may still hold keys.",
      "A customer, partner or investor has asked how you protect their data.",
      "You would find out about a break-in from a customer, not an alert.",
    ],
    notFit: [
      "You need a formal certification audit. We can prepare for one, but we are not an auditor.",
      "The problem is how code reaches production. See <a href=\"/services/cloud-data-devops/devops-cicd/\">DevOps &amp; CI/CD</a>.",
      "You have not chosen where things run yet. See <a href=\"/services/cloud-data-devops/cloud-architecture/\">Cloud Architecture &amp; Deployment</a>.",
    ],
    stats: [
      ["$4.88 million", "The global average cost of a data breach in 2024, across the organizations studied. It is an average, not a figure for your company.", "IBM, Cost of a Data Breach Report 2024"],
      ["99%", "CISA says you are 99% less likely to be hacked when you use multi-factor authentication on your accounts.", "CISA, More than a Password"],
      ["Least privilege", "Give each user and process only the access it needs for its task, and nothing more.", "NIST SP 800-53, control AC-6"],
    ],
    note: "The IBM figure is a large-sample average and depends heavily on company size and country. The CISA line is a public guidance figure, not a measurement of your accounts. What the three share: most cloud risk is about access, and access is cheap to tidy before something goes wrong.",
  },

  build: {
    h2: "Six pieces of <em>security work.</em>",
    p: "Most teams need three or four. The widest-open access goes first.",
    items: [
      ["people", "An access list and clean-up", "Every person, key and service that can reach your cloud, with old and unused access removed.", null, "Access"],
      ["lock", "Sign-in and keys done properly", "Multi-factor sign-in for people, short-lived keys for services, and secrets kept out of code.", null, "Sign-in"],
      ["shield", "Settings checked against a baseline", "Storage, networks and databases checked for public exposure and risky defaults.", null, "Settings"],
      ["db", "Data protection and backups", "Encryption on, sensitive data located, and a backup that has been restored at least once.", null, "Data"],
      ["gauge", "Logs, alerts and dashboards", "A record of who did what, and alerts for the changes that matter, sent to a person who will act.", null, "Monitoring"],
      ["doc", "An incident plan", "Plain steps for the first hour after something goes wrong: who decides, what to shut, who to tell.", null, "Response"],
    ],
    note: "Where things run and how they recover is on the <a href=\"/services/cloud-data-devops/cloud-architecture/\">Cloud Architecture</a> page. Keys inside the release pipeline are on the <a href=\"/services/cloud-data-devops/devops-cicd/\">DevOps &amp; CI/CD</a> page.",
    cta: "Not sure who can reach what? Tell us what you run and <span>we will say what we would check first</span>.",
  },

  uses: {
    h2: "Where an open door <em>costs the most.</em>",
    p: "Healthcare and fintech first, where the data is sensitive and a breach must be reported.",
    items: [
      ["assets/img/work-emr.jpg", "Healthcare &amp; healthtech", "Who may open which record", "Access to patient and staff data written down, cut to need and logged, inside the rules your compliance team sets."],
      ["assets/img/out-accounting.jpg", "Fintech &amp; financial services", "A trail for every change", "Who changed what, and when, recorded and kept, so questions from a partner bank have an answer."],
      ["assets/img/industries/ecommerce.jpg", "Marketplaces &amp; e-commerce", "Customer details kept in", "Customer and order data checked for public exposure, with payment details left to the payment provider."],
      ["assets/img/industries/saas.jpg", "SaaS &amp; B2B tools", "An answer for the security questionnaire", "The access list, settings and monitoring written up, so enterprise buyers get clear answers quickly."],
    ],
  },

  how: {
    h2: "Five steps, <em>access first.</em>",
    p: "List who can reach what, close the widest gaps, set a baseline, watch for change, then rehearse the bad day.",
    lead: {
      h3: "The engineer who checks who still has the keys.",
      p: "A senior Micro-Founder leads this, someone who has found a forgotten admin key in a live account. Before changing anything, they ask you five questions.",
      qs: [
        ["Who are your users?", "Staff, contractors, services and customers: everyone and everything that can reach the cloud."],
        ["What problem are you solving?", "A questionnaire, a worry, a near miss or an incident that already happened."],
        ["How will success be measured?", "Admin accounts, unused keys, open settings and time to notice a change."],
        ["What should be built now?", "The fixes that close the widest access first."],
        ["What can wait?", "Tools and polish that add little until the basics are in place."],
      ],
    },
    steps: [
      ["List who can reach what", "Before any change", "Every person, key and service with access, and what each one can do. Gaps stay on the page as gaps.", "Access list"],
      ["Close the widest gaps", "First fixes", "Unused accounts removed, admin rights cut back, multi-factor sign-in turned on and public settings closed.", "Fix log"],
      ["Set the baseline", "First build", "The settings your cloud should always have, written down and checked automatically.", "Security baseline"],
      ["Watch for change", "Before handover", "Logs kept, and alerts set for the changes that matter, each sent to a named person.", "Alerts and dashboard"],
      ["Rehearse the bad day", "After handover", "We walk through a break-in on paper with your team, then restore a backup and time it.", "Incident plan and restore test"],
    ],
  },

  get: {
    h2: "What you can show <em>to anyone who asks.</em>",
    p: "Written so a new engineer, a customer or an auditor can follow it.",
    items: [
      ["The access list", "Who and what can reach each part of the cloud, and why."],
      ["A fix log", "What we changed, when, and what risk each change closed."],
      ["A security baseline", "The settings your cloud should always have, checked automatically."],
      ["Alerts and a dashboard", "The changes that matter, sent to a named person."],
      ["A restore test", "Proof that a backup can be brought back, with the time it took."],
      ["An incident plan", "Plain steps for the first hour, with names and phone numbers."],
    ],
  },

  tech: {
    h2: "Tools on the clouds <em>you already use.</em>",
    p: "We start with each provider’s own access and logging tools before adding anything new.",
    groups: [
      ["Cloud", ["AWS", "Google Cloud", "Azure"]],
      ["Packaging and running", ["Docker", "Kubernetes"]],
      ["Data", ["PostgreSQL", "MySQL", "MongoDB", "Redis", "Supabase"]],
      ["Code we secure", ["Python (FastAPI, Django)", "Node.js", "NestJS", "Express.js"]],
    ],
  },

  work: {
    h2: "Three products where <em>access mattered.</em>",
    p: "None is a security audit. Each shows a habit we would bring to one.",
    items: [
      ["Data kept apart", "Software for security consultancies", "InfosecAgent gives each security consultancy its own workspace, users and clients, and every production release came with a backup and a rollback.", "InfosecAgent"],
      ["Checks before action", "Requests handled, with checks first", "PuppyPad’s AI support system passes each refund, cancellation or return through safety checks first, with a dashboard where the team watches it.", "PuppyPad"],
      ["Sensitive by nature", "A privacy platform under load", "Cloaked protects people’s digital identity. We worked on its Python backend and AI infrastructure, with slow work kept off the main request path.", "Cloaked"],
    ],
  },

  banner: {
    img: "assets/img/pages/cta-phone-call.jpg",
    h2: "Tell us who has access today. <em>We will say what we would close first.</em>",
    p: "Share what you run and roughly who can reach it. You get the first lines of an access list, with the widest gaps marked.",
  },

  more: {
    label: "More from Cloud, Data & DevOps",
    h2: "If access is not the problem, <em>one of these may be.</em>",
    p: "Choose by what is hurting.",
    items: [
      ["compass", "Cloud Architecture & Deployment", "Pick this if the worry is what happens when a part fails.", "/services/cloud-data-devops/cloud-architecture/"],
      ["cloud", "AWS, Azure & GCP", "Pick this if you need to choose a cloud provider or trim a bill.", "/services/cloud-data-devops/aws-azure-gcp/"],
      ["pipeline", "DevOps & CI/CD", "Pick this if releases are slow, manual or scary.", "/services/cloud-data-devops/devops-cicd/"],
      ["box", "Kubernetes & Containerization", "Pick this if the product has outgrown one server.", "/services/cloud-data-devops/kubernetes/"],
      ["db", "Data Engineering & ETL", "Pick this if data from many places must arrive in one shape.", "/services/cloud-data-devops/data-engineering/"],
      ["chart", "Data Analytics & BI", "Pick this if the data exists but the reports are not trusted.", "/services/cloud-data-devops/analytics-bi/"],
      ["gauge", "MLOps & LLMOps", "Pick this if a model is live and needs watching and safe updates.", "/services/cloud-data-devops/mlops-llmops/"],
    ],
    dark: { h3: "Cloud, Data & DevOps", p: "The whole area, side by side.", href: "/services/cloud-data-devops/" },
    note: "Want this skill on your own staff? A Micro-Founder can join them. <a href=\"/hire-micro-founders/\">Hire Micro-Founders →</a>",
  },

  faq: {
    h2: "Questions before you <em>lock things down.</em>",
    items: [
      ["What do cloud security services include?", "Cloud security services cover the part of the cloud that is yours to secure: who can sign in, what each key can do, how data is stored and backed up, which settings are open, and how you would notice a problem. Here they start with a written access list, led by a Micro-Founder who answers to you directly."],
      ["Who is responsible for security in the cloud?", "Both sides. The provider secures the cloud itself, and you secure what you put in it: your data, access rules and settings. How much work that is depends on the services you choose."],
      ["How much do cloud security services cost?", "It depends on how many accounts, services and people are involved, and how much is already written down. After the access list we price the first fixes, with our assumptions beside the figure. No hidden charges."],
      ["Can you get us certified?", "We are not an auditor, and we do not claim certifications we have not confirmed. We can put the basics in place and write them down, which is most of the work a certification audit asks to see."],
      ["What should we fix first?", "Usually access. Turn on multi-factor sign-in, remove accounts and keys nobody uses, cut admin rights back, and close anything open to the internet that should not be. These are quick, cheap and close most of the obvious doors."],
      ["What does monitoring mean here?", "Keeping a record of who did what, and sending an alert to a named person when something important changes: a new admin, a setting opened to the public, a key used from somewhere unusual. An alert nobody reads is not monitoring."],
      ["What happens if something goes wrong?", "You follow the incident plan: who decides, what to shut, who to tell and how to restore. We write it with your team and rehearse it on paper, so the first hour is not spent working out who is in charge."],
    ],
  },

  book: {
    h2: "Tell us what you run. <em>Leave with the widest gaps marked.</em>",
    p: "Ayesha Maryam, our Chief Revenue Officer, spends 30 minutes on what you run, who has access and what worries you. You leave knowing what we would check and close first.",
    steps: [
      ["Tell us what you run.", "Cloud, accounts, and roughly who has access."],
      ["We work through the five questions.", "Users, problem, success, what now, what can wait."],
      ["You get a free architecture design.", "A written plan that includes the first access list."],
    ],
  },
};
