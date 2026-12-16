// Software Development hub · copy from "Software Development Page" (Google Drive)
export default {
  name: "Software Development",
  title: "Custom Software Development Services",
  desc: "Custom software development services across eight kinds of work, from MVPs and SaaS products to integrations and modernization, each led by a Micro-Founder.",
  image: "assets/img/services/sw-team-coding.jpg",
  heroTitle: "Custom software development services that start with <em>what you can keep</em>",
  lead: "Eight software services, each led by a Micro-Founder who has built this kind before. For founders and product teams in the US, UK, Saudi Arabia and the UAE who want software they can keep running, not only launch.",
  heroCta2: "See the eight services",
  strip: ["8 software services", "Keep, connect, replace or build", "Small releases you can use", "No hidden charges"],
  formQ: "What does the software need to do?",

  def: {
    h2: "Before you build anything, <em>decide what to keep.</em>",
    p: [
      "Our custom software development services cover eight kinds of work, from a first version to a SaaS product to moving off old software. Each project is led by a Micro-Founder: a senior engineer picked because they have built something like it before, and who you can reach directly.",
      "What we add is a sort at the start. For each part of the problem we ask whether to <span class=\"hl\">keep it, connect it, replace it or build it new</span>. Only the last two need new code, and every line of new code is something you must maintain for years.",
    ],
    fit: [
      "Your business runs on a spreadsheet, a stack of tools or older software that no longer fits.",
      "No ready-made product does the job without heavy workarounds.",
      "You can say who will use it, even if you cannot yet say what it should do.",
      "You want the people who build it to still be around after launch.",
    ],
    notFit: [
      "A ready-made tool already covers it. We will tell you.",
      "You need a fixed price before the scope exists. An early figure is only a guess.",
      "You want extra hands on a ticket queue, not judgement. See <a href=\"/hire-micro-founders/\">Hire Micro-Founders</a>.",
    ],
    stats: [
      ["15%", "Every extra year a large IT project is scheduled to run adds about 15% to its cost overrun.", "McKinsey and the University of Oxford, 5,400 projects"],
      ["About 80%", "US federal agencies have typically reported spending about 80% of their IT money on running and maintaining systems that already exist.", "US Government Accountability Office, GAO-25-107795, 2025"],
      ["$1.52 trillion", "The accumulated cost of reworking poor-quality software in the US was estimated at about $1.52 trillion in 2022.", "CISQ, The Cost of Poor Software Quality in the US, 2022"],
    ],
    note: "These are large organisations, but the pattern holds lower down: long builds overrun, old systems eat budgets, and shortcuts are paid for later. So we weigh the cost of keeping software alive before we choose what to build.",
  },

  build: {
    h2: "Eight services, sorted by <em>what you need to do.</em>",
    p: "Start from your situation, not from a technology. The detail is on each service page.",
    items: [
      ["rocket", "MVP Development", "For an idea that needs real users before it needs a full build. The smallest true version, with what waits written down.", "/services/mvp-development/", "New idea"],
      ["layers", "SaaS Product Development", "For a product many companies will use, where accounts, billing, roles and separate customer data are settled early.", "/services/saas-development/", "Product for many customers"],
      ["blocks", "Custom Software Development", "For the system your business runs on, when no ready-made tool fits without workarounds.", "/services/custom-software-development/", "Your own operations"],
      ["browser", "Web Application Development", "For portals, dashboards and platforms that people open every day, from a small tool to a full platform.", "/services/software-development/web-application-development/", "In the browser"],
      ["screen", "Frontend Development", "For the screens your users see: clear, quick and usable on the devices they actually have.", "/services/software-development/frontend/", "What people touch"],
      ["server", "Backend & API Development", "For the logic, data and APIs behind the screens, built to keep working as use grows.", "/services/software-development/backend-api/", "The engine"],
      ["plug", "Third-Party API Integrations", "For payments, CRMs and other tools that should behave as one system, not five tabs.", "/services/software-development/api-integrations/", "Connect"],
      ["refresh", "Software Modernization", "For older software that slows the business down, moved to a current stack in steps, not in one risky jump.", "/services/software-development/software-modernization/", "Replace"],
    ],
    note: "Most projects use more than one. A SaaS product needs a frontend, a backend and integrations, and a modernization often starts with an API. Your Micro-Founder sets the order in the free architecture design.",
    cta: "Which of the eight is closest? Describe your situation and <span>we will point you to it</span>.",
  },

  uses: {
    h2: "Where software decisions <em>cost the most.</em>",
    p: "Healthcare and fintech first, because their systems hold sensitive records and cannot simply go down.",
    items: [
      ["assets/img/work-emr.jpg", "Healthcare &amp; healthtech", "Records that have to connect", "Patient and clinic data often sits in several systems that do not talk. We map what exists first, then connect or replace in that order, inside the rules your compliance team sets."],
      ["assets/img/out-accounting.jpg", "Fintech &amp; financial services", "Money moves through code that must be right", "Payments, ledgers and checks usually depend on older code and many outside services. We favour small changes that can be undone, and a clear record of what changed and when."],
      ["assets/img/svc-saas-products.jpg", "E-commerce &amp; retail", "Many tools, one customer", "A store runs on a platform, a CRM, a warehouse tool and more. The job is usually to connect them reliably and build only the piece that is missing."],
      ["assets/img/industries/saas.jpg", "SaaS &amp; enterprise", "One product, many customers", "Separate accounts, roles and billing are easy to postpone and hard to add later. We settle them while the product is still small."],
    ],
  },

  how: {
    h2: "From a map of what exists <em>to a release people use.</em>",
    p: "Software projects go wrong quietly: scope grows, old parts hide, and nobody owns the middle. Every step below exists to catch one of them.",
    lead: {
      h3: "The engineer who is still answering for it a year later.",
      p: "A Micro-Founder leads your project, chosen for the job because they have built and run something like it. In software that shows in choices nobody sees at launch: how the data is shaped, what is tested, and how easy the next change will be. You can reach them directly. Before any code, they ask five questions.",
      qs: [
        ["Who are your users?", "Who will use it daily, and how do they cope without it?"],
        ["What problem are you solving?", "What does the current way cost you in time, errors or lost sales?"],
        ["How will success be measured?", "Agreed before the build, not invented after launch."],
        ["What should be built now?", "A first release small enough to be used for real."],
        ["What can wait?", "Extra roles, extra screens, a second integration: written down, on purpose."],
      ],
    },
    steps: [
      ["Map what exists", "Before any code", "We list your systems, data, spreadsheets and the workarounds your team relies on, and who depends on each. Old software often carries rules nobody wrote down.", "Map of what exists"],
      ["Sort it: keep, connect, replace, build", "Before any code", "Each part gets one of four labels, with a reason. Only replace and build need new code, and each of those has to earn it.", "Sorted list with reasons"],
      ["Scope release one", "First build", "The first release covers the smallest group of people and tasks that can use it for real. Everything else goes on a written wait list.", "Scope for release one"],
      ["Build in slices people use", "Before launch", "We ship small pieces that real users can try, so mistakes show up while they are cheap. Your team tries each slice before the next one starts.", "Working releases"],
      ["Hand over, then stay", "After launch", "We write down how it works, who can change what, and how to run it. Then we stay on, because most of the cost of software comes after launch.", "Documentation and support plan"],
    ],
  },

  get: {
    h2: "What lands <em>in your hands.</em>",
    p: "Things you can run, read and pass to the next engineer. Nothing that only exists as a presentation.",
    items: [
      ["A map of what exists", "Your systems, data and workarounds, written down once in plain words."],
      ["The sorted list", "Every part labelled keep, connect, replace or build, with the reason beside it."],
      ["Working releases", "Software your team uses, in small steps, on real data."],
      ["Tests and a release routine", "Checks that run before a change goes live, and a way to roll it back."],
      ["A direct line", "You can reach the engineer who is building it, without going through a manager."],
      ["Documentation and support", "How it works, who can change what, and the support arrangement Ayesha explains."],
    ],
  },

  tech: {
    h2: "What we build <em>software with.</em>",
    p: "Chosen for the product, not for the trend.",
    groups: [
      ["Frontend", ["React", "Next.js", "TypeScript", "Tailwind CSS"]],
      ["Mobile", ["React Native", "Flutter"]],
      ["Backend", ["Python (FastAPI, Django)", "Node.js", "NestJS", "Express.js", "Temporal"]],
      ["Data", ["PostgreSQL", "MySQL", "MongoDB", "Redis", "Supabase"]],
      ["Cloud and delivery", ["AWS", "Google Cloud", "Azure", "Docker", "Kubernetes", "Vercel"]],
    ],
  },

  work: {
    h2: "Three software problems <em>we have already worked on.</em>",
    p: "We are young, so the list is short. Here is software work we can already show: one job each for connect, fix and build.",
    items: [
      ["Connect · Donor data", "Connect the data first. Build on top second.", "Gratefully AI is a donor intelligence platform. Donor history lived in a CRM and had to be copied across reliably before anything else could use it. We rebuilt the sync first, so each feature after it starts from data the team can trust.", "Gratefully AI"],
      ["Fix · Commerce platform", "Mend the layer under the product", "Revora lets online stores talk to shoppers on WhatsApp, Instagram, email and more. Beneath the product we rebuilt how messages are handled: bursts are grouped, duplicates are blocked, and the thread carries over when a person takes the chat.", "Revora"],
      ["Build · Multi-tenant SaaS", "One product, many separate workspaces", "InfosecAgent is a SaaS product for security consultancies. Each firm has its own workspace, users, clients and editable control library, so one customer never sees another’s material. The Micro-Founder on it also ran releases, with a database backup and a way back if one went wrong.", "InfosecAgent"],
    ],
  },

  banner: {
    img: "assets/img/services/sw-developers.jpg",
    h2: "Bring the problem. <em>We will sort what to keep, connect, replace and build.</em>",
    p: "Tell us what the software has to do, and what you run on today. You leave with the service that fits, and a list of what we would leave alone.",
  },

  more: {
    label: "Beyond software",
    h2: "Software rarely <em>stands alone.</em>",
    p: "Most software also needs somewhere to run and, often, some intelligence inside it. One Micro-Founder can lead those too, so you do not coordinate three vendors.",
    items: [
      ["ai", "AI Development", "Agents, search, chatbots and document reading added to software you already run.", "/services/ai-development/"],
      ["cloud", "Cloud, Data & DevOps", "Hosting, pipelines, deployment and monitoring for what we build.", "/services/cloud-data-devops/"],
      ["people", "Hire Micro-Founders", "Put a senior engineer inside your own team.", "/hire-micro-founders/"],
    ],
    dark: { h3: "All services", href: "/services/" },
  },

  faq: {
    h2: "Questions <em>before you start.</em>",
    items: [
      ["What are custom software development services?", "Custom software development services mean designing and building software for one business, not adopting a product made for everyone. At Inoveys they cover eight kinds of work: MVPs, SaaS products, systems for your own operations, web applications, frontends, backends and APIs, third-party integrations, and modernization of older software. What we add is a sort before the build: keep, connect, replace or build new."],
      ["Which of the eight services do I need?", "Start with your situation. An unproven idea needs an MVP. A product many companies will pay for is SaaS. A system for your own operations is custom software. Screens in the browser are a web application, and tools that do not talk need integrations. Older software that slows you down needs modernization. Frontend and backend are the two halves of most of the others. Mobile apps are also possible: our stack includes React Native and Flutter, and whether mobile is the right first step is something we decide with you. If two seem to fit, we sort it out in the free architecture design."],
      ["How much does custom software cost, and how long does it take?", "It depends on the scope, so we give neither a price nor a date before the scope exists. Cost rises with the number of user types, the systems to connect, the data to move across, and the strictness of the checks. We ship in small releases, so you see working software early and can change course. There are no hidden charges."],
      ["Do you build a project for us, or put a Micro-Founder inside our team?", "Both. Build My Product covers the whole path, from discovery and architecture through launch and support, and suits founders with an MVP, a new product or an old one to modernize. Embedding a Micro-Founder puts a senior engineer into your team and workflows, and suits product leads who need more judgement without a slow hire. The <a href=\"/hire-micro-founders/\">Hire Micro-Founders</a> page explains the second."],
      ["Do we own the code, and who looks after it after launch?", "Ownership terms are written into the contract before work starts, and you should see them before you sign. After launch we stay involved. We hand over notes on how it works and who can change what, and Ayesha explains the support arrangement."],
      ["Can you work with the software we already have?", "Yes, and it is often where we start. We map which parts carry weight and which are only old, then keep, connect or replace in that order. Tools that need joining go to <a href=\"/services/software-development/api-integrations/\">Third-Party API Integrations</a>. A system that holds the business back goes to <a href=\"/services/software-development/software-modernization/\">Software Modernization</a>. We do not rebuild what works."],
      ["Can you build software for healthcare or financial services?", "Yes. We start by finding which rules cover your data, then design with your compliance team inside them. We favour small changes that can be undone, and a clear record of what changed and when."],
    ],
  },

  book: {
    h2: "Describe what you run on today. <em>Leave with a sorted list.</em>",
    p: "On a 30-minute call, Ayesha, our Chief Revenue Officer, asks what the software has to do and what you use now. You leave with the service that fits and a view of what a first release would cover.",
    steps: [
      ["Describe the situation.", "What you run on today, and what is not working."],
      ["We work through the five questions.", "Users, problem, success, what now, what can wait."],
      ["You get a free architecture design.", "A written plan, with a first sort into keep, connect, replace and build."],
    ],
  },
};
