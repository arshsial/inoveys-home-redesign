// SaaS Product Development · copy from "SaaS Product Development Page" (Google Drive)
export default {
  slug: "saas-development",
  name: "SaaS Product Development",
  parentName: "Software Development",
  title: "SaaS Development Company",
  desc: "SaaS development company: team tools, self-serve products and platforms with plans and billing, with customer data, plans, billing states and load limits decided before any code.",
  image: "assets/img/svc-saas-products.jpg",
  heroTitle: "SaaS development company that draws the line <em>between your customers first</em>",
  lead: "We build software that many customers subscribe to: team tools, self-serve products and platforms with plans and billing. A Micro-Founder decides what customers share and what each one owns before any code is written, then tests those lines before launch. For founders and product teams in the US, UK, Saudi Arabia and the UAE.",
  heroCta2: "See what we build",
  strip: ["Customer data kept apart", "Every billing state decided", "Limits set per plan", "No hidden charges"],
  formQ: "Who will your customers be, and how will they pay?",

  def: {
    h2: "One product, many customers. <em>Draw the lines first.</em>",
    p: [
      "SaaS is software that customers subscribe to and use online, with one product serving many of them at once. We are a SaaS development company led by Micro-Founders: senior engineers who have shipped products to real users, and who you speak to directly.",
      "With three customers, everything works. By the tenth, one can see another’s records, a failed card still leaves the door open, and one heavy user slows everyone down. So before code we draw four lines: <span class=\"hl\">data, plans, bills and load</span>, meaning what each customer owns, what each plan allows, what each billing state means, and how much one customer may use.",
    ],
    fit: [
      "Many customers will each get their own logins to your product.",
      "Customers pay monthly or yearly, and may start with a trial.",
      "Plans differ in what they include or how much they allow.",
      "You expect to keep adding features after the first customers arrive.",
    ],
    notFit: [
      "Only your own team will use it (see <a href=\"/services/software-development/web-application-development/\">Web Application Development</a>).",
      "You are not yet sure anyone will pay for it (see <a href=\"/services/mvp-development/\">MVP Development</a>).",
      "It is one project for one client, with no subscriptions (see <a href=\"/services/custom-software-development/\">Custom Software Development</a>).",
    ],
    stats: [
      ["22%", "of all churn in SaaS comes from failed payments rather than a decision to leave, on average.", "Churnkey with Stripe data, 2025 (5.4 million failed payments, 25 million subscriptions)"],
      ["8 states", "a Stripe subscription can be in: trialing, active, incomplete, incomplete_expired, past_due, unpaid, canceled and paused. Your product has to decide what a customer may do in each.", "Stripe Billing documentation"],
      ["Day one", "AWS lists tenant isolation among the foundational topics every SaaS provider must address, and says crossing a tenant boundary could be an unrecoverable event for the business.", "AWS Well-Architected SaaS Lens"],
    ],
    note: "The 22% is an average from one billing-data study, so yours will differ. The Stripe list applies if you bill through Stripe; other providers have similar states under other names. The AWS page is guidance from a cloud provider, not a law, and its point holds on any cloud. What the three share: each line is cheap to draw before launch and costly to redraw after your tenth customer.",
  },

  build: {
    h2: "Six kinds of <em>SaaS product.</em>",
    p: "Most real products blend two or three. Start from the nearest and we add the rest.",
    items: [
      ["people", "Team and company products", "Software a business buys for its staff: workspaces, invitations, roles, and an admin who manages everyone else.", null, "For companies"],
      ["rocket", "Products people sign up for themselves", "Sign-up, trial, card payment and cancellation, with no call to sales needed.", null, "Self-serve"],
      ["refresh", "Plans, subscriptions and billing", "Monthly and yearly plans, trials, upgrades, failed-payment handling, invoices and receipts, connected to the payment provider you choose.", null, "Billing"],
      ["gauge", "Products with usage limits", "Plans with limits such as seats, projects or calls, and a clear rule for what happens when a customer reaches one.", null, "Limits"],
      ["shield", "Admin consoles for your own team", "The internal view: find any customer, help them, change a plan, pause a problem account, with a record of who did it.", null, "Your side"],
      ["plug", "Customer-facing APIs", "A way for customers’ own tools to connect: keys, limits for each customer, and a log of calls.", null, "Connecting"],
    ],
    note: "Still testing whether people want it? <a href=\"/services/mvp-development/\">MVP Development</a>. Only your own staff will log in? <a href=\"/services/software-development/web-application-development/\">Web Application Development</a>. Already have a product on old code? <a href=\"/services/software-development/software-modernization/\">Software Modernization</a>.",
    cta: "Not sure how many lines your product needs? Tell us <span>who your customers are and how they pay</span>.",
  },

  uses: {
    h2: "Where mixing up two customers <em>costs most.</em>",
    p: "Healthcare and fintech lead, because one customer seeing another’s records is the mistake nobody forgives.",
    items: [
      ["assets/img/work-emr.jpg", "Healthcare &amp; healthtech", "Each clinic’s records stay its own", "A product sold to many clinics or practices has to keep each one’s records fully apart. We settle that line first, and keep to whatever your compliance team requires."],
      ["assets/img/out-accounting.jpg", "Fintech &amp; financial services", "Many firms, one product, a clean record", "Software sold to financial firms is judged on who changed what, and when. We keep a record for each customer and write each plan’s limits down plainly."],
      ["assets/img/pages/tech-strategy-session.jpg", "Professional services &amp; agencies", "Customers inside customers", "Consultancies and agencies use a product for their own clients, so there are two levels of customer. We map both, so each client’s data reaches only the people meant to see it."],
      ["assets/img/industries/ecommerce.jpg", "Commerce &amp; retail", "Many shops, one product", "Each shop has its own catalogue, orders and staff, while the product underneath is shared. We decide which parts are shared and which belong to one shop."],
    ],
  },

  how: {
    h2: "Five steps, <em>four lines drawn.</em>",
    p: "The lines are drawn before the build and tried before launch. Otherwise your first large customer finds them for you.",
    lead: {
      h3: "The engineer who has had to email every customer at once.",
      p: "One senior engineer leads your product: a Micro-Founder who has shipped products to real users. Before any code, they put five questions to you.",
      qs: [
        ["Who are your users?", "Who counts as a customer, a company, a team or one person, and who sits inside it?"],
        ["What problem are you solving?", "What a customer pays to get done each week."],
        ["How will success be measured?", "Sign-ups, active accounts and paying accounts kept, read for each customer."],
        ["What should be built now?", "One customer type, one plan, one way to pay."],
        ["What can wait?", "More plans, usage-based billing, single sign-on and one-off requests, on a list so none are lost."],
      ],
    },
    steps: [
      ["Define who a customer is", "Before any code", "A customer may be a company, a team or one person. Who sits inside it, and who may invite them? Almost everything else hangs off this answer, so it is the costliest one to change later.", "Customer map"],
      ["Write the customer sheet", "Before any code", "One page. What every customer shares, what each one owns, what each plan allows, what a customer may do in each billing state, and how much one customer may use before others notice.", "Customer sheet"],
      ["Build one plan, sign-up to first payment", "First build", "One plan and one way to pay, working in test mode on real flows: sign up, use it, pay, change plan, cancel. Nothing else is started until this works.", "One working paid path"],
      ["Try to break the lines", "Before launch", "We create two test customers and try to read one’s data from the other, push one customer’s use up, and walk every billing state, including a failed card and an ended trial. Failures are fixed before launch.", "Line test report"],
      ["Watch it by customer", "After launch", "We follow usage, errors and speed for each customer, so one customer’s trouble is seen before the rest feel it. We leave written notes and stay available as plans change.", "Per-customer view of use and errors"],
    ],
  },

  get: {
    h2: "Six things you can <em>open and read.</em>",
    p: "Each item is a document or a working screen. You can check it without taking our word for it.",
    items: [
      ["A customer map", "Who counts as a customer, who sits inside one, and how people are invited."],
      ["A customer sheet", "The one page that sets out what is shared, what is owned, what each plan allows and what each billing state means."],
      ["One working paid path", "Sign-up to first payment, with trial, upgrade, failed card and cancel all handled."],
      ["A line test report", "What happened when two test customers tried to reach each other’s data, and when one pushed its use up."],
      ["A per-customer view", "An admin screen showing use, errors and plan for each customer."],
      ["A handover pack", "A written guide to how billing, plans and customer data work, and who can change each."],
    ],
  },

  tech: {
    h2: "Tools for the product, <em>and for the lines behind it.</em>",
    p: "The tools follow what the customer sheet says, not the other way round. Payments run on the provider you choose.",
    groups: [
      ["Screens", ["React", "Next.js", "TypeScript", "Tailwind CSS"]],
      ["Server side", ["Python (FastAPI, Django)", "Node.js", "NestJS", "Express.js"]],
      ["Data", ["PostgreSQL", "MySQL", "MongoDB", "Redis", "Supabase"]],
      ["Long-running jobs", ["Temporal"]],
      ["Hosting and delivery", ["AWS", "Google Cloud", "Azure", "Docker", "Kubernetes", "Vercel"]],
    ],
  },

  work: {
    h2: "Three products where <em>the lines mattered.</em>",
    p: "The list is short because we are a young company. Each case shows a different line.",
    items: [
      ["Data line · Customers inside customers", "Software for security consultancies", "InfosecAgent is a multi-tenant product for security consultancies. Each consultancy has its own workspaces, users and clients, and a library of controls it can edit.", "InfosecAgent"],
      ["Load line · Heavy work stays off the main path", "A privacy platform with long-running work", "Cloaked runs a privacy platform for consumers. Its Python backend and AI infrastructure keep long jobs off the main request path and cache what repeats, so one person’s heavy task does not hold up everyone else.", "Cloaked"],
      ["Admin line · See each customer", "One dashboard to manage and monitor", "PuppyPad needed one place to manage and monitor its support work. We built a central dashboard, so the team could see what was happening instead of piecing it together.", "PuppyPad"],
    ],
  },

  banner: {
    img: "assets/img/services/mf-workshop.jpg",
    h2: "Tell us who your customers are. <em>We will draw the first line.</em>",
    p: "Describe who buys, how they pay and what each of them gets. You receive a first customer sheet and a first view of the scope.",
  },

  more: {
    label: "More from Software Development",
    h2: "If it is not for sale to many customers, <em>one of these may fit better.</em>",
    p: "How to tell.",
    items: [
      ["blocks", "Custom Software Development", "Pick this if you are building for one business, and no one else will subscribe.", "/services/custom-software-development/"],
      ["rocket", "MVP Development", "Pick this if you have not yet checked that anyone will pay.", "/services/mvp-development/"],
      ["browser", "Web Application Development", "Pick this if the people logging in are your own team or one client’s.", "/services/software-development/web-application-development/"],
      ["screen", "Frontend Development", "Pick this if the product works but feels wrong to use.", "/services/software-development/frontend/"],
      ["server", "Backend & API Development", "Pick this if speed or data is the trouble and the screens are fine.", "/services/software-development/backend-api/"],
      ["plug", "Third-Party API Integrations", "Pick this if the product exists and needs to connect to a payment, CRM or other tool.", "/services/software-development/api-integrations/"],
      ["refresh", "Software Modernization", "Pick this if you have a product on old code and want to move it in steps.", "/services/software-development/software-modernization/"],
    ],
    dark: { h3: "Software Development", p: "All eight software services, side by side.", href: "/services/software-development/" },
    note: "Want this skill on your own staff? A Micro-Founder can join them. <a href=\"/hire-micro-founders/\">Hire Micro-Founders →</a>",
  },

  faq: {
    h2: "Questions before you build <em>a SaaS product.</em>",
    items: [
      ["What does a SaaS development company do?", "A SaaS development company designs, builds and runs software that many customers subscribe to and use online. Beyond the screens, that means keeping each customer’s data apart, setting what each plan allows, handling billing states, and making sure heavy use by one customer does not slow the rest. Our Micro-Founders lead this, beginning with a customer sheet."],
      ["How do I build a SaaS product from scratch?", "Start with one kind of customer, one plan and one job, and build that path from sign-up to payment before anything else. Before code, decide who counts as a customer and what the plan includes. If you are not sure people want it yet, <a href=\"/services/mvp-development/\">begin with an MVP</a>, then grow it. Already have a product that gets harder with every new customer? That is a rebuild-or-patch question; <a href=\"/services/software-development/software-modernization/\">Software Modernization</a> covers it."],
      ["What is multi-tenancy, and do I need it?", "Multi-tenancy means many customers, called tenants, use one running copy of the product while each one’s data stays apart. Most SaaS products work this way because it is cheaper to run and easier to update. Some customers, usually large ones, want more separation, which can be offered as a higher plan. We choose the level with you once the customer sheet is written."],
      ["How much does SaaS product development cost?", "Four things move the price: how many kinds of customers there are, how complex the plans and billing are, how many other tools it connects to, and how much separation customers need. We quote after the customer sheet exists, covering the first release, with every assumption written out. There are no hidden charges."],
      ["How do you handle billing and failed payments?", "We connect to the payment provider you choose, and write down what a customer may do in each state: trial, paid, late, unpaid and canceled. Failed payments are an average of 22% of SaaS churn in one Stripe-based study, so we treat a failed card as revenue to recover, not an error to log."],
      ["How do you stop one customer seeing another’s data?", "We decide how much separation each plan needs, then test it: with two test customers, we try to reach one’s data from the other before launch. AWS’s SaaS guidance treats this as a foundational topic. We do not claim any certification."],
      ["Can I hire SaaS developers, or outsource the build?", "Both. You can hand us the whole build, which is outsourcing SaaS development with direct access to the people doing it, or add a Micro-Founder to your own team through <a href=\"/hire-micro-founders/\">Hire Micro-Founders</a>. Either way, you are not left guessing what is being built."],
    ],
  },

  book: {
    h2: "Tell us how customers will buy. <em>Leave with a first customer sheet.</em>",
    p: "Ayesha Maryam, our Chief Revenue Officer, spends 30 minutes with you on who your customers are, what each plan includes and how they pay. You leave knowing how many lines your product needs and what to build first.",
    steps: [
      ["Tell us who buys.", "The kinds of customer, and how each one pays."],
      ["We work through the five questions.", "Users, problem, success, what now, what can wait."],
      ["You get a free architecture design.", "A written plan, with a first customer sheet."],
    ],
  },
};
