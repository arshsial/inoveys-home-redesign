// Cloud Security & Monitoring · copy from "Cloud Security Monitoring Page" (Google Drive)
export default {
  slug: "cloud-security",
  name: "Cloud Security & Monitoring",
  parentName: "Cloud, Data & DevOps",
  title: "Cloud Security Services",
  desc: "Cloud security services: we work out who and what can reach your data, shrink it, and practise taking access away, so a leaked key is an inconvenience and not a breach.",
  image: "assets/img/pages/tech-circuit-board.jpg",
  heroTitle: "Cloud security services that plan for <em>the day a key leaks</em>",
  lead: "We work out who and what can reach your data, shrink it, and practise taking access away, so a leaked key is an inconvenience and not a breach. A Micro-Founder runs it, and you talk to them directly. For founders and product teams in the US, UK, Saudi Arabia and the UAE.",
  heroCta2: "See what we build",
  strip: ["An access map", "A leak drill", "Alerts that matter", "No hidden charges"],
  formQ: "What are you most worried about someone reaching?",

  def: {
    h2: "Assume one key leaks. <em>Then limit what it opens.</em>",
    p: [
      "Our cloud security services start from an uncomfortable assumption: one password, key or laptop will get out. A Micro-Founder leads the work and you talk to them directly. We map who and what can reach your data, cut that down, and set a few alerts for things that should never happen.",
      "Most cloud problems are settings and permissions, not clever attacks. <span class=\"hl\">A leaked key should open one door, not the whole building</span>. So we shrink access first, then practise taking it away, and only then add the watching.",
    ],
    fit: [
      "Many people and services share a few powerful accounts.",
      "You are not sure who can reach customer data today.",
      "A customer or investor has started asking security questions.",
      "Nobody would notice if something odd happened tonight.",
    ],
    notFit: [
      "You want a certificate or audit report. We do not claim one.",
      "You have no cloud account yet. See <a href=\"/services/cloud-data-devops/aws-azure-gcp/\">AWS, Azure &amp; GCP</a>.",
      "You want a security team on your own staff. See <a href=\"/hire-micro-founders/\">Hire Micro-Founders</a>.",
    ],
    stats: [
      ["Customer settings", "Gartner predicted that through 2025, 99% of cloud security failures would be the customer’s fault, mostly from misconfiguration.", "Gartner, quoted by IBM"],
      ["$4.44 million", "IBM’s 2025 study put the global average cost of a data breach at USD 4.44 million, down 9% from the year before.", "IBM, Cost of a Data Breach Report 2025"],
      ["Too much access", "Cloud security guidance from the Cloud Security Alliance says almost all cloud users, roles and identities are overly permissive, and that unused permissions widen the attack surface.", "Cloud Security Alliance, from Rapid7"],
    ],
    note: "The Gartner line is a prediction from before 2025, and the IBM figure is an average across all breaches, not only cloud ones. We use them as reasons to ask questions, not as a forecast for your company.",
  },

  build: {
    h2: "Six things we do, <em>in the order that lowers risk fastest.</em>",
    p: "The first two cost the least and remove the most risk.",
    items: [
      ["people", "An access map", "A one-page picture of every person and service, what each can reach, and why.", null, "Map"],
      ["shield", "Access cut down to what is used", "Broad permissions replaced with narrow ones, starting with the accounts that can reach customer data.", null, "Cut"],
      ["lock", "Keys and passwords kept safe", "Secrets moved out of code and chat, with a plan to change them when someone leaves.", null, "Secrets"],
      ["eye", "A short alert sheet", "A few alerts for things that should never happen, with a named person to read each one.", null, "Watch"],
      ["refresh", "A leak drill", "We pretend a key has leaked, take its access away, and time how long it takes.", null, "Drill"],
      ["doc", "A first-hour plan", "What to do, in order, in the first hour after something looks wrong.", null, "First hour"],
    ],
    note: "Code and release safety is on the <a href=\"/services/cloud-data-devops/devops-cicd/\">DevOps</a> page. Who can reach a cluster is on the <a href=\"/services/cloud-data-devops/kubernetes/\">Kubernetes</a> page.",
    cta: "Tell us the one thing that would hurt most to lose. <span>We will show who can reach it.</span>",
  },

  uses: {
    h2: "Where a wrong door <em>costs the most.</em>",
    p: "Healthcare and fintech first, where the data belongs to someone else and rules apply.",
    items: [
      ["assets/img/work-emr.jpg", "Healthcare &amp; healthtech", "Patient data reached only by those who need it", "Access cut to roles, with a record of who looked at what, so a question can be answered afterwards."],
      ["assets/img/out-accounting.jpg", "Fintech &amp; financial services", "Money paths with few hands on them", "Payment and account services separated, with alerts on unusual access and a practised way to cut it off."],
      ["assets/img/industries/ecommerce.jpg", "Marketplaces &amp; e-commerce", "Two sides of a market, kept apart", "Buyer, seller and staff access separated, so one leaked login does not open everything."],
      ["assets/img/industries/saas.jpg", "SaaS &amp; B2B tools", "Each customer’s data behind its own door", "Customer separation checked on purpose, so one customer cannot see another’s records."],
    ],
  },

  how: {
    h2: "Five steps, from a map <em>to a practised answer.</em>",
    p: "Map it, cut it, hide the keys, watch the few things that matter, then rehearse.",
    lead: {
      h3: "The engineer who has had to revoke a key at midnight.",
      p: "A senior Micro-Founder owns this work, and has had to take access away fast, with the whole team waiting. They prefer a plan made on a calm day. Before any setting changes, they ask five questions.",
      qs: [
        ["Who are your users?", "Who and what can reach the data, and who would be told if it went wrong?"],
        ["What problem are you solving?", "Too many people with too much access, an upcoming security review, or a worry nobody can answer."],
        ["How will success be measured?", "Fewer broad accounts, a leak drill that takes minutes, an alert someone reads."],
        ["What should be built now?", "The access map, and the cuts for whatever touches customer data."],
        ["What can wait?", "Heavy tooling, long reports and every alert that would only add noise."],
      ],
    },
    steps: [
      ["Draw who can reach what", "Before any change", "We list people, services and keys, and what each can reach. Anything nobody can explain goes on a short list.", "Access map"],
      ["Cut to what is used", "Before any change", "We narrow access, starting with what touches customer data, and check what breaks before and after each cut.", "Access cuts"],
      ["Move the keys out of sight", "First build", "Passwords and keys leave code and chat for a safer place, and each gets an owner and a change date.", "Secrets register"],
      ["Set the few alerts that matter", "Before wider launch", "We choose a handful of things that should never happen, and name who reads each alert and what they do.", "Alert sheet"],
      ["Run the leak drill", "After launch", "We act as if a key has leaked, take its access away and time it. We repeat it after big changes.", "Drill report"],
    ],
  },

  get: {
    h2: "What you can show a customer, <em>and use yourself.</em>",
    p: "Plain pages a customer’s security team can read, and your own team can follow.",
    items: [
      ["The access map", "Who and what can reach which data, and why."],
      ["Cuts made and reasons", "What we narrowed, what broke, and what we left alone on purpose."],
      ["The secrets register", "Where each key lives, who owns it and when it changes."],
      ["The alert sheet", "What is watched, who reads it, and what they do first."],
      ["A drill report", "What we practised, how long it took and what we fixed after."],
      ["The first-hour plan", "The order of steps when something looks wrong, with names and numbers."],
    ],
  },

  tech: {
    h2: "Your cloud’s own <em>controls first.</em>",
    p: "We start with what your provider already gives you, before adding anything new.",
    groups: [
      ["Clouds", ["AWS", "Google Cloud", "Azure"]],
      ["Platform", ["Docker", "Kubernetes"]],
      ["Code and data", ["Python (FastAPI, Django)", "Node.js", "NestJS", "PostgreSQL", "MySQL", "MongoDB", "Redis", "Supabase"]],
    ],
  },

  work: {
    h2: "Three systems where <em>the wrong access mattered.</em>",
    p: "None is a security engagement. Each shows a kind of care we would bring.",
    items: [
      ["Separate spaces", "Each consultancy behind its own door", "InfosecAgent gives each security consultancy its own workspace, with its own users, clients and control library.", "InfosecAgent"],
      ["Checks before action", "Safety checks before anything happens", "At PuppyPad, the AI’s actions pass safety checks first, and the team watches everything from one dashboard.", "PuppyPad"],
      ["Deployed and watched", "Running on the cloud, and monitored", "Lemmata’s assistants are deployed and monitored on Google Cloud, and set up around each client’s own rules and data.", "Lemmata"],
    ],
  },

  banner: {
    img: "assets/img/pages/cta-phone-call.jpg",
    h2: "Tell us what you cannot afford to lose. <em>We will show who can reach it.</em>",
    p: "Send us the data you worry about and the accounts that touch it. Our answer is brief: who can reach it now, what to cut first and what to practise.",
  },

  more: {
    label: "More from Cloud, Data & DevOps",
    h2: "If access is not the worry, <em>try these.</em>",
    p: "Choose by what is hurting.",
    items: [
      ["compass", "Cloud Architecture & Deployment", "Pick this if the design itself is the open question.", "/services/cloud-data-devops/cloud-architecture/"],
      ["cloud", "AWS, Azure & GCP", "Pick this if the cloud itself is still undecided.", "/services/cloud-data-devops/aws-azure-gcp/"],
      ["pipeline", "DevOps & CI/CD", "Pick this if releases are what keep going wrong.", "/services/cloud-data-devops/devops-cicd/"],
      ["box", "Kubernetes & Containerization", "Pick this if you are deciding whether you need a cluster.", "/services/cloud-data-devops/kubernetes/"],
      ["db", "Data Engineering & ETL", "Pick this if data arrives late or wrong.", "/services/cloud-data-devops/data-engineering/"],
      ["chart", "Data Analytics & BI", "Pick this if the problem is reading numbers.", "/services/cloud-data-devops/analytics-bi/"],
      ["gauge", "MLOps & LLMOps", "Pick this if the risk sits in a live model.", "/services/cloud-data-devops/mlops-llmops/"],
    ],
    dark: { h3: "Cloud, Data & DevOps", p: "The whole area, side by side.", href: "/services/cloud-data-devops/" },
    note: "Want this skill on your own staff? A Micro-Founder can join them. <a href=\"/hire-micro-founders/\">Hire Micro-Founders →</a>",
  },

  faq: {
    h2: "Questions before you <em>review your cloud security.</em>",
    items: [
      ["What are cloud security services?", "Cloud security services help you control who and what can reach your cloud data, and notice when something unusual happens. Ours covers an access map, cutting access to what is used, keeping keys safe, a few alerts and a leak drill. A Micro-Founder leads and you talk to them directly."],
      ["Who secures the cloud, me or my provider?", "Both, for different parts. The provider secures the underlying systems; you secure your settings, accounts and data. Gartner predicted that through 2025 almost all cloud security failures would be the customer’s fault. In practice that means your permissions and configuration."],
      ["How much do cloud security services cost?", "Cost follows how many accounts, services and people are involved, so we ask first. After the access map we price the first set of cuts and list our assumptions. No hidden charges."],
      ["What is the most common cloud security mistake?", "Giving accounts more access than they use. The Cloud Security Alliance says almost all cloud users, roles and identities are overly permissive. Another is leaving storage or settings open by mistake. Both are cheap to find and fix, which is why we start there."],
      ["What should we monitor, and who reads the alerts?", "A handful of things that should never happen, such as a new admin account, a key used from somewhere unusual or data leaving in bulk. Each alert needs a named reader and a first step. An alert nobody reads is worse than none."],
      ["Are you SOC 2, ISO 27001 or HIPAA certified?", "We do not claim any certificate here. We can make your cloud easier to defend and easier to explain to a customer’s security team. If you need a certificate or an audit, we say so and point to who issues it."],
      ["What happens if a key or account is already leaked?", "Take its access away first, then work out what it opened. We help you do both, in that order, and write down what was reached. If you think it is happening now, contact your provider’s support and your own security lead straight away."],
    ],
  },

  book: {
    h2: "Bring the data you worry about. <em>Leave knowing who can reach it.</em>",
    p: "In 30 minutes, Ayesha Maryam, our Chief Revenue Officer, goes through what you hold, where it lives and who touches it. You go home with a first draft: what to cut, what to hide and what to practise.",
    steps: [
      ["Tell us what matters most.", "The data, the accounts and the worry."],
      ["We work through the five questions.", "Users, problem, success, what now, what can wait."],
      ["You get a free architecture design.", "A written plan that includes the access map."],
    ],
  },
};
