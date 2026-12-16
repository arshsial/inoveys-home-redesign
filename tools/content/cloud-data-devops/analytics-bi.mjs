// Data Analytics & BI · copy from "Data Analytics BI Page" (Google Drive)
export default {
  slug: "analytics-bi",
  name: "Data Analytics & BI",
  parentName: "Cloud, Data & DevOps",
  title: "Business Intelligence Consulting",
  desc: "Business intelligence consulting: dashboards and reports that each serve one decision and one named person, with one agreed meaning for every number on them.",
  image: "assets/img/pages/tech-dark-workstation.jpg",
  heroTitle: "Business intelligence consulting that starts with <em>the decision, not the dashboard</em>",
  lead: "We build dashboards and reports that each serve one decision and one named person, with one agreed meaning for every number on them. A Micro-Founder runs it, and you talk to them directly. For founders and product teams in the US, UK, Saudi Arabia and the UAE.",
  heroCta2: "See what we build",
  strip: ["One decision per dashboard", "One meaning per word", "Unused reports retired", "No hidden charges"],
  formQ: "Which report or dashboard do you not trust today?",

  def: {
    h2: "A dashboard is <em>for one decision.</em>",
    p: [
      "Our business intelligence consulting turns data you already have into dashboards and reports that people use to decide something. A Micro-Founder leads the work and you talk to them directly. We start by asking who will act on each screen, and what they will do.",
      "Most dashboards fail quietly: too many charts, no owner, and two screens that show different revenue. So every dashboard gets a decision, a named person and an action. Every number gets one agreed meaning. <span class=\"hl\">If nobody acts on a screen, we say so and remove it</span>. What is left is small, and people open it.",
    ],
    fit: [
      "You have many dashboards, and few people open them.",
      "Finance and product report different numbers for the same thing.",
      "Leaders ask for the same report by message every week.",
      "The data is in good shape, but nobody agrees with what it shows.",
    ],
    notFit: [
      "The data is not yet clean or in one place. See <a href=\"/services/cloud-data-devops/data-engineering/\">Data Engineering &amp; ETL</a>.",
      "You want to watch a live model. See <a href=\"/services/cloud-data-devops/mlops-llmops/\">MLOps &amp; LLMOps</a>.",
      "You want an analyst permanently on your own staff. See <a href=\"/hire-micro-founders/\">Hire Micro-Founders</a>.",
    ],
    stats: [
      ["One screen", "Stephen Few defines a dashboard as the most important information for one or more objectives, arranged on a single screen so it can be monitored at a glance.", "Stephen Few, Information Dashboard Design"],
      ["Three questions", "Before opening any BI tool: what decision does this support, who is accountable for acting on it, and what should they do after viewing it?", "Domo, dashboard design mistakes"],
      ["Most struggle", "Gartner says most organizations struggle with inconsistent metrics, and advises helping users tell similar metrics apart rather than chasing one version of the truth.", "Gartner Insights Abstract, 21 July 2026"],
    ],
    note: "These are design principles from books and analyst notes, not results we promise. We use them as the questions to ask of every screen.",
  },

  build: {
    h2: "Six things we build, <em>and only what gets used.</em>",
    p: "Start with the one that hurts. Most teams begin with the first and fourth.",
    items: [
      ["target", "A decision card for each dashboard", "One page naming the decision, the person who acts, the action, the three numbers and how often it is read.", null, "Decisions"],
      ["chart", "Dashboards for one decision each", "A single screen per decision, with a comparison or trend beside each number so it means something.", null, "Dashboards"],
      ["clock", "Reports that arrive on their own", "Weekly or daily summaries sent by email or chat to the people who act on them.", null, "Reports"],
      ["doc", "A word list", "One agreed meaning for each name, such as revenue or active customer, and a note on which one to use when.", null, "Words"],
      ["chat", "Questions in plain words", "People type a question and get a number, drawn from the agreed definitions rather than guessed.", null, "Ask"],
      ["search", "A review of what you already have", "Every existing dashboard checked for use and owner, with the unused ones retired.", null, "Clean-up"],
    ],
    note: "Getting data into one place is on the <a href=\"/services/cloud-data-devops/data-engineering/\">Data Engineering</a> page. Models that need watching are on the <a href=\"/services/cloud-data-devops/mlops-llmops/\">MLOps</a> page.",
    cta: "Name a dashboard nobody opens. <span>We will tell you what decision it was meant for.</span>",
  },

  uses: {
    h2: "Where a clear screen <em>changes the week.</em>",
    p: "Healthcare and fintech first, where leaders act on numbers under rules.",
    items: [
      ["assets/img/work-emr.jpg", "Healthcare &amp; healthtech", "Operations numbers, with patient detail kept out", "Dashboards that show leaders how the service is running, with private records restricted to those who need them."],
      ["assets/img/out-accounting.jpg", "Fintech &amp; financial services", "Numbers finance and product both accept", "Revenue, losses and volumes defined once, so the board pack and the product screen agree."],
      ["assets/img/industries/ecommerce.jpg", "Marketplaces &amp; e-commerce", "Supply, demand and orders on one screen", "A daily view of both sides of the market, so a gap is seen on the day it opens."],
      ["assets/img/industries/saas.jpg", "SaaS &amp; B2B tools", "Churn, usage and revenue read the same way", "Customer health and revenue numbers that sales, support and the founders all read alike."],
    ],
  },

  how: {
    h2: "Five steps, from a decision <em>to a retired report.</em>",
    p: "Name the decision, agree the words, build one screen, use it, then check who opened it.",
    lead: {
      h3: "The engineer who has deleted a dashboard nobody missed.",
      p: "A senior Micro-Founder leads this, someone who knows that the useful part of a reporting project is often what gets removed. They would rather build one screen that is used than ten that are not. Before any chart, they ask five questions.",
      qs: [
        ["Who are your users?", "Who reads the numbers, and who has to act on them?"],
        ["What problem are you solving?", "Reports that disagree, too many dashboards, or no answer when a leader asks."],
        ["How will success be measured?", "Dashboards opened weekly, fewer requests by message, one number for revenue."],
        ["What should be built now?", "The one screen behind the decision that costs the most when it is wrong."],
        ["What can wait?", "Every other dashboard, and the fancy chart types."],
      ],
    },
    steps: [
      ["Name the decision and who acts", "Before any chart", "For each screen: the decision, the person accountable, the action they take and how often they look.", "Decision card"],
      ["Agree the words", "Before any chart", "We settle one meaning for each name on the screen, and note which version to use when two exist.", "Word list"],
      ["Build one screen, with context", "First build", "One screen, with a comparison or trend beside each number so a figure is never alone.", "First dashboard"],
      ["Use it in a real meeting", "Before wider launch", "The owner uses the screen in a real weekly meeting. What they ask for, or ignore, shapes the next version.", "Meeting notes"],
      ["Check who opened it, then retire", "After 30 days", "We look at who opens each screen. Anything nobody uses is removed or merged, and the owner is told.", "Usage review"],
    ],
  },

  get: {
    h2: "What keeps the reporting <em>honest after we leave.</em>",
    p: "Short, plain and kept with the work, so a new hire can pick it up.",
    items: [
      ["Decision cards", "One page per dashboard: decision, owner, action, numbers, rhythm."],
      ["The word list", "One meaning per name, with a note on which version to use when."],
      ["Dashboards and reports", "Built on your own data, with each number shown beside a comparison."],
      ["A usage review", "Who opened what in the first 30 days, and what was retired."],
      ["A change rule", "Who may add a number to a screen, and what they must write down first."],
      ["Hand-over notes", "How each screen is refreshed, what feeds it and who to ask."],
    ],
  },

  tech: {
    h2: "Built on data stores <em>and code you control.</em>",
    p: "Custom screens are possible when a ready-made tool will not do.",
    groups: [
      ["Data stores", ["PostgreSQL", "MySQL", "MongoDB", "Redis", "Supabase"]],
      ["Screens", ["React", "Next.js", "TypeScript", "Tailwind CSS"]],
      ["Code behind them", ["Python (FastAPI, Django)", "Node.js", "NestJS", "Express.js"]],
      ["Cloud", ["AWS", "Google Cloud", "Azure", "Vercel"]],
    ],
  },

  work: {
    h2: "Three screens <em>people actually use.</em>",
    p: "None is a BI engagement. Each shows how a screen earns its place.",
    items: [
      ["Ask, get the number", "Leaders ask. Company data answers.", "Lemmata built assistants that answer a leader’s question straight from company data, set up around each client’s own rules and data model.", "Lemmata"],
      ["One screen to watch", "A single place to manage and monitor", "PuppyPad’s team manages and monitors its support system from one dashboard, and actions pass safety checks first.", "PuppyPad"],
      ["Clean input, useful output", "Donor history in one view", "For Gratefully AI, donor history from the CRM was synced and retrieved reliably first, so the team could act on one view.", "Gratefully AI"],
    ],
  },

  banner: {
    img: "assets/img/pages/cta-whiteboard.jpg",
    h2: "Name the decision. <em>We will tell you what screen it needs.</em>",
    p: "Tell us what leaders decide each week and which reports they use now. Expect a short list back: what to keep, what to merge and what to retire.",
  },

  more: {
    label: "More from Cloud, Data & DevOps",
    h2: "When the screens are fine, <em>look next door.</em>",
    p: "Choose by what is hurting.",
    items: [
      ["db", "Data Engineering & ETL", "Pick this if the numbers are wrong before they reach a screen.", "/services/cloud-data-devops/data-engineering/"],
      ["compass", "Cloud Architecture & Deployment", "Pick this if the system holding the data needs designing.", "/services/cloud-data-devops/cloud-architecture/"],
      ["cloud", "AWS, Azure & GCP", "Pick this if the open question is where the data should live.", "/services/cloud-data-devops/aws-azure-gcp/"],
      ["pipeline", "DevOps & CI/CD", "Pick this if changes to reports break things.", "/services/cloud-data-devops/devops-cicd/"],
      ["box", "Kubernetes & Containerization", "Pick this if the workload has outgrown one machine.", "/services/cloud-data-devops/kubernetes/"],
      ["shield", "Cloud Security & Monitoring", "Pick this if the worry is who can see which numbers.", "/services/cloud-data-devops/cloud-security/"],
      ["gauge", "MLOps & LLMOps", "Pick this if a model feeds the numbers and needs watching.", "/services/cloud-data-devops/mlops-llmops/"],
    ],
    dark: { h3: "Cloud, Data & DevOps", p: "The whole area, side by side.", href: "/services/cloud-data-devops/" },
    note: "Want this skill on your own staff? A Micro-Founder can join them. <a href=\"/hire-micro-founders/\">Hire Micro-Founders →</a>",
  },

  faq: {
    h2: "Questions before you <em>commission a dashboard.</em>",
    items: [
      ["What does a business intelligence consultant do?", "A business intelligence consultant works out which decisions need data, then builds the dashboards and reports that serve them. Ours also removes what nobody uses. We agree one meaning for each key number, build a single screen per decision, and check after 30 days who opens it. A Micro-Founder leads and you talk to them directly."],
      ["What is the difference between BI and data analytics?", "Business intelligence shows what is happening and has happened, in dashboards and reports that people check regularly. Data analytics digs into why it happened and what may come next, usually as a one-off question. Many teams need BI first, because a trusted view of the basics makes deeper questions easier to ask."],
      ["How much does business intelligence consulting cost?", "Cost follows the number of decisions, sources and people involved, so we ask first. After the decision cards we price the first dashboard and list our assumptions. No hidden charges."],
      ["Why do two dashboards show different numbers?", "Usually because each calculates the same word differently, or reads from a different copy of the data. Gartner says most organizations struggle with inconsistent metrics. We write down one meaning for each key name, say which version to use when, and make every screen read from it."],
      ["How many numbers should a dashboard show?", "Few. A good test is whether someone can name the decision each number supports; if not, it comes off. Stephen Few’s definition of a dashboard puts the most important information on one screen, readable at a glance. We pair each number with a comparison or trend, so it is never shown alone."],
      ["Which BI tool should we use?", "The one your readers will open, on data you can trust. The choice depends on who reads it, how often it changes and what your team already runs. We tell you what we would pick and why, and we will not pick a tool before the decision cards."],
      ["Can people ask questions of our data in plain words?", "Yes, once the definitions are agreed. Without them, a tool that answers in plain words will give confident answers from conflicting definitions. We settle the word list first, then connect the question box to it. Our <a href=\"/services/ai-development/\">AI Development pages</a> cover how those assistants are built and tested."],
    ],
  },

  book: {
    h2: "Bring the dashboard you ignore. <em>Leave with the decision it should serve.</em>",
    p: "Ayesha Maryam, our Chief Revenue Officer, spends 30 minutes on which decisions your leaders make, and which reports they use now. You walk away with a first list of what to keep, merge or retire.",
    steps: [
      ["Tell us what you decide.", "The weekly choices, and who makes them."],
      ["We work through the five questions.", "Users, problem, success, what now, what can wait."],
      ["You get a free architecture design.", "A written plan that includes the decision cards."],
    ],
  },
};
