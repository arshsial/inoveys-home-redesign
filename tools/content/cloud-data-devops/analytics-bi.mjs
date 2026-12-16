// Data Analytics & BI · no Drive doc for this page; copy written in the same format as its siblings
export default {
  slug: "analytics-bi",
  name: "Data Analytics & BI",
  parentName: "Cloud, Data & DevOps",
  title: "Data Analytics & BI Services",
  desc: "Data analytics and BI services: dashboards and reports people trust enough to act on, built on metrics defined once and written down.",
  image: "assets/img/pages/tech-dark-workstation.jpg",
  heroTitle: "Data analytics services that define <em>every metric before the chart</em>",
  lead: "We build dashboards and reports people trust enough to act on. A Micro-Founder writes down what each metric means, where it comes from and who owns it before any chart is drawn. For founders and product teams in the US, UK, Saudi Arabia and the UAE.",
  heroCta2: "See what we build",
  strip: ["One definition per metric", "Each chart tied to a decision", "Numbers checked against the source", "No hidden charges"],
  formQ: "Which decisions do your reports need to support?",

  def: {
    h2: "A dashboard nobody trusts <em>is a dashboard nobody uses.</em>",
    p: [
      "Data analytics and business intelligence turn your data into reports and dashboards that help people decide. Our analytics and BI services build them, led by a Micro-Founder: a senior engineer you speak to directly.",
      "Most reporting trouble is not the chart. It is that “active customer” means one thing to sales and another to finance. So we write <span class=\"hl\">one definition for every metric</span>, with its source, its owner and the decision it supports, before any dashboard is drawn. Then every report uses the same number.",
    ],
    fit: [
      "Two teams bring two different numbers to the same meeting.",
      "Someone builds the same report by hand every week.",
      "Dashboards exist, but people still ask for a spreadsheet.",
      "You want to see revenue, usage or cost by customer, and cannot.",
    ],
    notFit: [
      "The data is scattered or broken underneath. See <a href=\"/services/cloud-data-devops/data-engineering/\">Data Engineering &amp; ETL</a> first.",
      "You need a model to predict something, not a report. See <a href=\"/services/ai-development/\">AI Development</a>.",
      "You want an analyst permanently on your own staff. See <a href=\"/hire-micro-founders/\">Hire Micro-Founders</a>.",
    ],
    stats: [
      ["Once", "A semantic layer defines each metric once, in code, so every tool and report that asks for it gets the same answer.", "dbt documentation, Semantic Layer"],
      ["Targets bend", "When a measure becomes a target, it ceases to be a good measure. Metrics need an owner who watches how they are used.", "Marilyn Strathern, 1997, on Goodhart’s law"],
      ["Averages hide", "A trend that appears in every group can reverse when the groups are combined. Totals need to be read with the breakdown beside them.", "Simpson’s paradox, Stanford Encyclopedia of Philosophy"],
    ],
    note: "These are well-known principles, not measurements of any company. We use them as the first checks on a reporting setup: one definition, an owner for each metric, and totals that can be broken down.",
  },

  build: {
    h2: "Six pieces of <em>reporting work.</em>",
    p: "Most teams need two or three. The report that causes the most arguments goes first.",
    items: [
      ["doc", "A metric dictionary", "Each metric defined once in plain words, with its formula, source, owner and the decision it supports.", null, "Define"],
      ["chart", "Dashboards for each team", "A small number of screens, each built around the questions one team asks every week.", null, "Dashboards"],
      ["refresh", "Reports that run themselves", "The weekly or monthly report that someone builds by hand, scheduled and sent automatically.", null, "Automate"],
      ["people", "Views by customer and product", "Revenue, usage and cost broken down per customer, plan or feature, so pricing rests on facts.", null, "Break down"],
      ["check", "Checks against the source", "Totals compared with the system they came from, so a dashboard that drifts is caught early.", null, "Verify"],
      ["search", "A review of existing reports", "Which reports are used, which disagree, and which can be retired.", null, "Review"],
    ],
    note: "If the data underneath is scattered or wrong, start with <a href=\"/services/cloud-data-devops/data-engineering/\">Data Engineering &amp; ETL</a>. For models built on the same data, see <a href=\"/services/cloud-data-devops/mlops-llmops/\">MLOps &amp; LLMOps</a>.",
    cta: "Which report causes the most arguments? Send it, and <span>we will write its first definitions</span>.",
  },

  uses: {
    h2: "Where a wrong chart <em>costs the most.</em>",
    p: "Healthcare and fintech first, where a number on a screen may be acted on or audited.",
    items: [
      ["assets/img/work-emr.jpg", "Healthcare &amp; healthtech", "Numbers that leave private data out", "Reports on bookings, capacity and outcomes, with private fields kept out, inside the rules your compliance team sets."],
      ["assets/img/out-accounting.jpg", "Fintech &amp; financial services", "Figures that match the books", "Revenue, balances and volumes that reconcile with the finance system, with the definition beside each one."],
      ["assets/img/industries/ecommerce.jpg", "Marketplaces &amp; e-commerce", "What sold, and what it earned", "Orders, returns and margin by product and channel, so a busy month is also a profitable one."],
      ["assets/img/industries/nonprofit.jpg", "Nonprofits &amp; membership groups", "One view of each supporter", "Gifts, events and contact history together, so a small team sees who needs a follow-up."],
    ],
  },

  how: {
    h2: "Five steps, <em>decisions first.</em>",
    p: "Name the decisions, define the metrics, check them, build the screens, then retire what nobody uses.",
    lead: {
      h3: "The engineer who asks what you will do differently.",
      p: "A senior Micro-Founder leads this and asks of every chart: what decision does it change? Before drawing anything, they put five questions to you.",
      qs: [
        ["Who are your users?", "Who reads each report, and how often?"],
        ["What problem are you solving?", "Numbers that disagree, reports built by hand, or decisions made without data."],
        ["How will success be measured?", "Reports in use, hours saved, meetings that start from one number."],
        ["What should be built now?", "The ten metrics behind the decisions that matter most."],
        ["What can wait?", "Extra screens and nice-to-have breakdowns, kept on a list."],
      ],
    },
    steps: [
      ["Name the decisions", "Before any chart", "The weekly and monthly decisions each team makes, and the numbers they need to make them.", "Decision list"],
      ["Define each metric once", "Before any chart", "Formula, source, owner and refresh time for each metric, written in plain words and agreed by the people who use it.", "Metric dictionary"],
      ["Check against the source", "First build", "Each metric calculated and compared with the system it came from. Differences are explained before any screen is drawn.", "Reconciliation report"],
      ["Build the screens", "Before launch", "A few dashboards, each around one team’s questions, with each metric linked to its definition.", "Dashboards"],
      ["Watch use, then tidy", "After launch", "We see which reports are opened and which are not, fix what confuses people and retire what nobody uses.", "Usage review"],
    ],
  },

  get: {
    h2: "What lets your team <em>read the numbers alone.</em>",
    p: "Written so a new analyst or manager can follow it in their first week.",
    items: [
      ["A decision list", "The decisions each team makes, and the numbers behind them."],
      ["A metric dictionary", "Every metric defined once, with formula, source and owner."],
      ["A reconciliation report", "Each metric compared with its source system, differences explained."],
      ["The dashboards", "A few screens, each built around one team’s questions."],
      ["Scheduled reports", "The weekly and monthly reports, sent automatically."],
      ["A handover note", "How to add a metric, change a definition and who to ask."],
    ],
  },

  tech: {
    h2: "Tools your team <em>can keep using.</em>",
    p: "We build on the databases you already have before adding new tools.",
    groups: [
      ["Data", ["PostgreSQL", "MySQL", "MongoDB", "Supabase"]],
      ["Code behind the reports", ["Python (FastAPI, Django)", "Node.js", "TypeScript"]],
      ["Screens", ["React", "Next.js", "Tailwind CSS"]],
      ["Cloud", ["AWS", "Google Cloud", "Azure"]],
    ],
  },

  work: {
    h2: "Three products built on <em>numbers people trust.</em>",
    p: "None is a BI engagement. Each shows a habit we would bring to one.",
    items: [
      ["Answers from the company’s own figures", "Ask in plain English", "Lemmata lets leaders ask questions in plain English and get answers from their company’s own figures, set up around each client’s rules.", "Lemmata"],
      ["Data fixed first", "A daily screen with data you can rely on", "Gratefully AI gives fundraising teams a view of each donor. The data underneath was fixed first, so what the screen shows is right.", "Gratefully AI"],
      ["See what is happening", "One dashboard to manage and monitor", "PuppyPad needed one place to see its support work. We built a central dashboard, so the team could see what was happening instead of piecing it together.", "PuppyPad"],
    ],
  },

  banner: {
    img: "assets/img/pages/cta-whiteboard.jpg",
    h2: "Send us the report people argue about. <em>We will define its numbers.</em>",
    p: "Share a report, a dashboard or a spreadsheet. You get a first metric dictionary, with the disagreements marked.",
  },

  more: {
    label: "More from Cloud, Data & DevOps",
    h2: "If reporting is not the problem, <em>one of these may be.</em>",
    p: "Choose by what is hurting.",
    items: [
      ["compass", "Cloud Architecture & Deployment", "Pick this if you have not decided where things run or what must survive a failure.", "/services/cloud-data-devops/cloud-architecture/"],
      ["cloud", "AWS, Azure & GCP", "Pick this if you need to choose a cloud provider or trim a bill.", "/services/cloud-data-devops/aws-azure-gcp/"],
      ["pipeline", "DevOps & CI/CD", "Pick this if releases are slow, manual or scary.", "/services/cloud-data-devops/devops-cicd/"],
      ["box", "Kubernetes & Containerization", "Pick this if the product has outgrown one server.", "/services/cloud-data-devops/kubernetes/"],
      ["shield", "Cloud Security & Monitoring", "Pick this if your question is who can see the data.", "/services/cloud-data-devops/cloud-security/"],
      ["db", "Data Engineering & ETL", "Pick this if the data underneath is scattered or wrong.", "/services/cloud-data-devops/data-engineering/"],
      ["gauge", "MLOps & LLMOps", "Pick this if a model is live and needs watching and safe updates.", "/services/cloud-data-devops/mlops-llmops/"],
    ],
    dark: { h3: "Cloud, Data & DevOps", p: "The whole area, side by side.", href: "/services/cloud-data-devops/" },
    note: "Want this skill on your own staff? A Micro-Founder can join them. <a href=\"/hire-micro-founders/\">Hire Micro-Founders →</a>",
  },

  faq: {
    h2: "Questions before you <em>build the dashboards.</em>",
    items: [
      ["What do data analytics and BI services include?", "They cover defining the metrics a business runs on, checking them against their sources, and building the dashboards and reports people use to decide. Here they start with a metric dictionary, led by a Micro-Founder who answers to you directly."],
      ["Why do our reports disagree?", "Usually because the same word is calculated two ways, the data is pulled at different times, or one report filters something the other does not. Writing one definition per metric, with its source and refresh time, removes most disagreements."],
      ["How much do analytics and BI services cost?", "It depends on how many sources, metrics and teams are involved, and how clean the data underneath is. After the metric dictionary we price the first dashboards, with our assumptions beside the figure. No hidden charges."],
      ["Which BI tool should we use?", "Often the one you already pay for. Most tools can draw the same charts; what matters more is that metrics are defined once and the data underneath is right. We will recommend a tool only if the one you have is getting in the way."],
      ["Do we need a data warehouse first?", "Not always. A small team with a few sources can often report straight from a well-organised database. If the data is scattered or messy, <a href=\"/services/cloud-data-devops/data-engineering/\">Data Engineering &amp; ETL</a> comes first."],
      ["How do you know the numbers are right?", "We compare each metric with the system it came from and explain every difference before a dashboard goes live. After launch, scheduled checks catch numbers that drift."],
      ["Can people ask questions in plain English?", "It can be done, and works best on top of well-defined metrics. A plain-English question still needs one agreed answer underneath, which is why the metric dictionary comes first. Our <a href=\"/services/ai-development/\">AI Development</a> pages cover the assistant side."],
    ],
  },

  book: {
    h2: "Bring the report you doubt. <em>Leave with its numbers defined.</em>",
    p: "Ayesha Maryam, our Chief Revenue Officer, spends 30 minutes on the decisions your teams make and the numbers they argue about. You leave with the first lines of a metric dictionary.",
    steps: [
      ["Tell us what you report on.", "The reports, who reads them and which numbers clash."],
      ["We work through the five questions.", "Users, problem, success, what now, what can wait."],
      ["You get a free architecture design.", "A written plan that includes the first metric dictionary."],
    ],
  },
};
