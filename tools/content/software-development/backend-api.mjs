// Backend & API Development · copy from "Backend API Development Page" (Google Drive)
export default {
  slug: "backend-api",
  name: "Backend & API Development",
  parentName: "Software Development",
  title: "Backend & API Development Services",
  desc: "Backend development services: servers, databases and APIs behind your screens, with a written contract for every call before any code, so the apps that call it keep working.",
  image: "assets/img/pages/tech-server-room.jpg",
  heroTitle: "Backend development services that write <em>the contract before the code</em>",
  lead: "We build the part of the product nobody sees: the servers, databases and APIs behind the screens. A Micro-Founder writes the contract for every API before any code, so the apps that call it keep working as it changes. For founders and product teams in the US, UK, Saudi Arabia and the UAE.",
  heroCta2: "See what we build",
  strip: ["An API contract before code", "One senior owner", "Bad-caller tests before launch", "No hidden charges"],
  formQ: "What calls what today?",

  def: {
    h2: "An API is a promise <em>to other people’s code.</em>",
    p: [
      "The back end is everything behind the screen: the servers, databases, background jobs and APIs that store your data and answer your app. Our backend development services build it, led by a Micro-Founder: a senior engineer you speak to directly.",
      "Your web app, your phone app, a partner and a script will all depend on every call you publish. So before we build, we write <span class=\"hl\">the contract for every call</span>: what it accepts, what it returns, what it says when it fails, who may use it and how it will change.",
    ],
    fit: [
      "More than one app, partner or script needs to call your system.",
      "Screens wait on data, or fail in ways nobody can explain.",
      "Every new feature is harder than the last because of how the data is stored.",
      "You want to open an API to customers or partners without losing control of it.",
    ],
    notFit: [
      "The data is right and only the screens confuse people (see <a href=\"/services/software-development/frontend/\">Frontend Development</a>).",
      "You need to connect to other companies’ APIs, not build your own (see <a href=\"/services/software-development/api-integrations/\">Third-Party API Integrations</a>).",
      "An old system must be replaced in steps (see <a href=\"/services/software-development/software-modernization/\">Software Modernization</a>).",
    ],
    stats: [
      ["Overload", "The most common cause of cascading failures, says Google’s SRE book, and retries can amplify a small error rate into a flood. An API has to say no, and slow down callers, before it falls over.", "Google, Site Reliability Engineering, chapter 22 and Appendix B"],
      ["#1", "The top risk on OWASP’s 2023 API list is broken object-level authorization: an API that checks who you are, but not whether this record is yours.", "OWASP API Security Top 10, 2023"],
      ["2 a year", "Stripe ships breaking API changes only in major releases, about twice a year. Monthly releases carry only changes that cannot break existing code.", "Stripe API documentation, versioning"],
    ],
    note: "These are published guidance from three sources, not measurements of any one company. The SRE book is about large systems; the same habits apply to small ones, at lower cost. The OWASP list is a ranking of risk, not a count of breaches. Stripe’s policy is one company’s choice, shown as an example of what a change rule can look like. Together they make one point: an API is judged by how it behaves when callers misbehave and when it must change.",
  },

  build: {
    h2: "Six kinds of <em>back-end work.</em>",
    p: "Most projects need two or three. Tell us which calls matter most and we begin there.",
    items: [
      ["server", "APIs for your own apps", "The calls your web and phone apps make, written down first, built to match, and tested against the written version.", null, "Product APIs"],
      ["handshake", "APIs for customers and partners", "Keys, limits, documentation and versions, so outsiders can build on your product without being able to break it.", null, "Partner APIs"],
      ["db", "Databases and data models", "How your records are stored and linked, designed so the next feature does not mean a rewrite.", null, "Databases"],
      ["clock", "Background jobs and queues", "Slow work such as imports, reports and emails, moved off the request so callers are not left waiting.", null, "Background work"],
      ["lock", "Sign-in, roles and record-level access", "Who may call what, and which records each caller may touch, checked on every request.", null, "Access"],
      ["gauge", "Logs, alerts and dashboards", "Calls, errors and slow endpoints on one screen, so a problem is seen before a customer reports it.", null, "Watching"],
    ],
    note: "Only the screens hurt? <a href=\"/services/software-development/frontend/\">Frontend Development</a>. Connecting to someone else’s API? <a href=\"/services/software-development/api-integrations/\">Third-Party API Integrations</a>. An old back end that cannot be changed? <a href=\"/services/software-development/software-modernization/\">Software Modernization</a>.",
    cta: "List what calls what in your product. <span>We will draft the first contract.</span>",
  },

  uses: {
    h2: "Where the back end <em>carries the risk.</em>",
    p: "Healthcare and fintech first, where a record seen by the wrong caller, or a payment made twice, is a serious problem.",
    items: [
      ["assets/img/work-emr.jpg", "Healthcare &amp; healthtech", "Records behind a clear access rule", "Who may read or change a patient or staff record is written into the contract and checked on every call, within whatever rules your compliance team sets."],
      ["assets/img/out-accounting.jpg", "Fintech &amp; financial services", "Money that moves once", "Payments, balances and ledgers where a repeated request must not repeat the payment, and every change leaves a trail you can read."],
      ["assets/img/svc-saas-products.jpg", "Marketplaces &amp; e-commerce", "Orders from many callers at once", "Shops, apps, partners and support tools all touching the same orders and stock, without one overwriting another."],
      ["assets/img/services/ai-team-screen.jpg", "AI &amp; data products", "Slow work behind a quick answer", "Model runs, file processing and data jobs that take minutes, queued and tracked so the caller gets an answer straight away and a result later."],
    ],
  },

  how: {
    h2: "Five steps, <em>one contract.</em>",
    p: "Callers named first, the contract written second, the code built to match, then tested by callers that misbehave.",
    lead: {
      h3: "The engineer who has kept an old caller working.",
      p: "Your back end gets one senior owner, a Micro-Founder who has changed an API while apps depended on it and knows the cost. Before building, they ask you five questions.",
      qs: [
        ["Who are your users?", "Every caller behind them: your apps, partners and scripts."],
        ["What problem are you solving?", "What each call is for, and what it must never do."],
        ["How will success be measured?", "Error rate, speed, uptime and support questions about data."],
        ["What should be built now?", "The calls on the main path, with their limits."],
        ["What can wait?", "Extra endpoints, reports and old formats, kept on a list for later."],
      ],
    },
    steps: [
      ["Name every caller", "Before any code", "We list who and what will call your system: each app, partner, script and other service, and what each needs from it.", "Caller list"],
      ["Write the contract", "Before any code", "For each call we write what it accepts, what it returns, which errors it gives, who may use it, how often, and how it will change. You read it before we build.", "API contract"],
      ["Build to match the contract", "First build", "We build the service and its database to match the contract, and write tests from the contract so the two cannot drift apart without someone noticing.", "Working service"],
      ["Send it bad callers", "Before launch", "We call it twice, call it late, ask for someone else’s record, send nonsense and send a flood. Each result is checked against the contract.", "Bad-caller test report"],
      ["Change by version", "After launch", "New needs become new versions, so existing callers keep working. We watch calls, errors and slow endpoints, and tell you what to fix first.", "Change log and dashboard"],
    ],
  },

  get: {
    h2: "Six things you can <em>open and read.</em>",
    p: "Every item is a document or a live system you can inspect for yourself.",
    items: [
      ["A caller list", "Everything that will call your system, with what each needs, so nothing is built for a caller nobody has."],
      ["An API contract", "Every call, its inputs, outputs, errors, limits and access rules, in one readable document."],
      ["A data model", "A diagram and notes on how your records are stored and linked, and why."],
      ["The running service", "Deployed, with sign-in, access rules and background jobs working."],
      ["A bad-caller test report", "What happened when calls were repeated, late, wrong, unauthorised or too many."],
      ["A handover pack and dashboard", "How to run it, how to change it by version, and one screen showing calls and errors."],
    ],
  },

  tech: {
    h2: "Tools for a back end <em>others can build on.</em>",
    p: "A common set of tools, so a developer who joins later can read what we leave.",
    groups: [
      ["Server side", ["Python (FastAPI, Django)", "Node.js", "NestJS", "Express.js"]],
      ["Data", ["PostgreSQL", "MySQL", "MongoDB", "Redis", "Supabase"]],
      ["Long-running work", ["Temporal"]],
      ["Hosting", ["AWS", "Google Cloud", "Azure", "Docker", "Kubernetes"]],
      ["Mobile apps, only if needed", ["React Native", "Flutter"]],
    ],
  },

  work: {
    h2: "Three back ends <em>other things lean on.</em>",
    p: "Three examples, each with a different kind of caller.",
    items: [
      ["The same request, twice", "Messages that arrive in bursts", "Revora connects shops and customers across WhatsApp, Instagram, email and web chat. We rebuilt the layer beneath it so bursts of messages are grouped, duplicates are blocked and progress is saved.", "Revora"],
      ["Other parts depend on it", "A backend and the AI behind it", "Cloaked is a consumer privacy platform. We built its Python and FastAPI backend and the AI and machine learning infrastructure that the rest of the product calls on.", "Cloaked"],
      ["Many callers at once", "One backend, many features", "Suuvo mixes messaging, live streams, creator payments, live shopping and competitions in one app. Photo and video effects live inside the app’s backend and media pipeline.", "Suuvo"],
    ],
  },

  banner: {
    img: "assets/img/pages/tech-dark-workstation.jpg",
    h2: "Send us what calls what. <em>We will write the first contract.</em>",
    p: "Share a diagram, a list of screens or an existing API. You get a first draft of the contract, with the gaps marked.",
  },

  more: {
    label: "More from Software Development",
    h2: "If the back end is not the issue, <em>it may be one of these.</em>",
    p: "Look at where the pain is.",
    items: [
      ["blocks", "Custom Software Development", "Pick this if you need a whole system built to your business, not one part of it.", "/services/custom-software-development/"],
      ["rocket", "MVP Development", "Pick this if you want a first version before you design the whole back end.", "/services/mvp-development/"],
      ["layers", "SaaS Product Development", "Pick this if you are building one product that many customers share, each with their own plan and data.", "/services/saas-development/"],
      ["browser", "Web Application Development", "Pick this if you need the screens and the logic behind them built together.", "/services/software-development/web-application-development/"],
      ["screen", "Frontend Development", "Pick this if the data is right but the screens confuse people.", "/services/software-development/frontend/"],
      ["plug", "Third-Party API Integrations", "Pick this if you need to connect to other companies’ APIs, not build your own.", "/services/software-development/api-integrations/"],
      ["refresh", "Software Modernization", "Pick this if the back end is old and must be replaced in steps.", "/services/software-development/software-modernization/"],
    ],
    dark: { h3: "Software Development", p: "All eight software services, side by side.", href: "/services/software-development/" },
    note: "Want this skill on your own staff? A Micro-Founder can join them. <a href=\"/hire-micro-founders/\">Hire Micro-Founders →</a>",
  },

  faq: {
    h2: "Questions before you <em>build the back end.</em>",
    items: [
      ["What do backend development services include?", "Backend development services build what sits behind your screens: the servers, databases, APIs, sign-in, background jobs and monitoring. They also cover the written contract for each API, so apps and partners know what to expect. Here, a senior Micro-Founder owns the back end and begins with a list of everyone and everything that will call it."],
      ["What is the difference between backend development and API development?", "The API is the doorway; the back end is the building behind it. API development designs and builds the calls other code can make. Backend development also covers the database, the background work and the rules behind those calls. Most projects need both, and we start with the doorway, because it is the part other people will depend on."],
      ["How much does it cost to hire a backend developer?", "It depends on the number of calls, the complexity of the data, how many callers there are and how much must happen in the background. We give a figure once the contract draft exists, for one release, with our assumptions beside it. You work with a senior engineer who is the one answering for the result, and there are no hidden charges."],
      ["Should the back end be Python or Node.js?", "Either can work well, and the choice should follow your team and your product. We use Python (FastAPI and Django) and Node.js (NestJS and Express.js) and will say which fits your case and why. If you already have developers, we lean towards what they can maintain."],
      ["How do you keep an API secure?", "We check access on every record, not just at sign-in, because the top API risk on OWASP’s 2023 list is an authenticated caller reaching someone else’s data. Each call in the contract states who may use it, and the bad-caller tests ask for records that are not theirs. We make no compliance claims beyond what Inoveys can document."],
      ["Can you build on our existing back end, or do we have to start again?", "Either. We read what exists and write the contract of what it does today, then say whether to extend it, fix its weak parts or replace it in steps. If it is too old to extend safely, <a href=\"/services/software-development/software-modernization/\">Software Modernization</a> is the better fit."],
      ["How do you change an API without breaking the apps that use it?", "By version. New needs go into a new version, and old callers keep the old one until they move. Adding something optional is safe; adding a required field or changing a type breaks callers, so it waits for a new version. Stripe, for example, ships breaking changes only twice a year and keeps its monthly releases free of them."],
    ],
  },

  book: {
    h2: "Show us what calls what. <em>Leave with the first draft of its contract.</em>",
    p: "Ayesha Maryam, our Chief Revenue Officer, gives 30 minutes to your system: who calls it, what hurts and what must not break. You end the call knowing what the contract must cover and where to begin.",
    steps: [
      ["Show us what calls what.", "A diagram, a list of screens or an existing API."],
      ["We work through the five questions.", "Users, problems, success, what now, what can wait."],
      ["You get a free architecture design.", "A written plan, with a first draft of the contract."],
    ],
  },
};
