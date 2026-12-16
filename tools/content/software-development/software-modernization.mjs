// Software Modernization · copy from "Software Modernization Page" (Google Drive)
export default {
  slug: "software-modernization",
  name: "Software Modernization",
  parentName: "Software Development",
  title: "Software Modernization Services",
  desc: "Software modernization services: old software updated or replaced without stopping the business, starting with a written list of what the system really does, then moved one slice at a time.",
  image: "assets/img/svc-product-modernization.jpg",
  heroTitle: "Software modernization services that learn what the old system does <em>before changing it</em>",
  lead: "We update or replace old software without stopping the business that runs on it. A Micro-Founder first writes down what the system really does, including the odd parts nobody documented, then moves it one slice at a time. For founders and product teams in the US, UK, Saudi Arabia and the UAE.",
  heroCta2: "See what we build",
  strip: ["What it really does, written down", "One slice at a time", "A way back at every step", "No hidden charges"],
  formQ: "Which system is old, and what depends on it?",

  def: {
    h2: "The old system is <em>the only complete spec.</em>",
    p: [
      "Software modernization means updating or replacing old software so it can be changed safely again: a newer language, a supported platform, a cleaner design, or all three. Our software modernization services are led by a Micro-Founder, a senior engineer you speak to directly.",
      "Legacy application modernization starts from one awkward fact: nobody holds the full list of what an old system does. Some rules live only in the code, some in one person’s head, and some are quirks that customers now rely on. So before we change anything we write <span class=\"hl\">a list of what it really does</span>, and then we move it one slice at a time.",
    ],
    fit: [
      "The system works, but nobody dares to touch it.",
      "Its language or platform is out of support.",
      "Every new feature takes longer than the last one.",
      "One person, or one contractor, is the only one who understands it.",
    ],
    notFit: [
      "Only the screens look old and the logic behind them is sound (see <a href=\"/services/software-development/frontend/\">Frontend Development</a>).",
      "You need something new, not a new version of something old (see <a href=\"/services/custom-software-development/\">Custom Software Development</a>).",
      "The old system can stay and only needs to talk to other tools (see <a href=\"/services/software-development/api-integrations/\">Third-Party API Integrations</a>).",
    ],
    stats: [
      ["2005 to 2012", "An unused function was left in a trading router for years, then switched on by an unrelated release in 2012. Old systems hold behaviour nobody has listed.", "US SEC, press release 2013-222 on Knight Capital"],
      ["1 Jan 2020", "Python 2 programs kept running after support ended, but the maintainers made no more fixes, security problems included. Old does not mean broken; it means nobody is looking after it.", "Python Software Foundation, Sunsetting Python 2"],
      ["Slice by slice", "The strangler fig pattern replaces pieces of an old system one at a time, while customers keep using the same interface and are unaware that a migration is in progress.", "Microsoft Azure Architecture Center, Strangler Fig pattern"],
    ],
    note: "Knight Capital is an extreme case, chosen because the regulator’s account is public; it is not a typical failure rate. The Python 2 date is one product’s support decision, an example of what end of support looks like. The strangler fig pattern is a widely used approach, not the only one. Together they make one point: learn what the old system does first, then change it in small steps that can be undone.",
  },

  build: {
    h2: "Six kinds of <em>modernization work.</em>",
    p: "Most systems need two or three of these. Show us the one that worries you most and we start there.",
    items: [
      ["doc", "Write down and test what exists", "A list of what the system does and a set of checks that capture today’s results, so any change can be compared with them.", null, "Document"],
      ["layers", "Replace the system in steps", "One part of the old system moved to new code at a time, with the old and new running together until the new one is proven.", null, "Slice by slice"],
      ["refresh", "Move to a supported language or framework", "The same behaviour on a platform that still gets security fixes and that new developers can read.", null, "Platform"],
      ["db", "Move the data with checks", "Records copied to a new database, counted and compared at each step, with the old copy kept until you are sure.", null, "Data"],
      ["cloud", "Move to supported hosting", "Servers and deployment brought up to date, with a repeatable release instead of a manual one.", null, "Hosting"],
      ["check", "Switch off what nobody uses", "Reports, jobs and features checked for real use, so you stop paying to move things nobody needs.", null, "Retire"],
    ],
    note: "Starting something new? <a href=\"/services/custom-software-development/\">Custom Software Development</a>. Only need links to other tools? <a href=\"/services/software-development/api-integrations/\">Third-Party API Integrations</a>. Only the screens look old? <a href=\"/services/software-development/frontend/\">Frontend Development</a>.",
    cta: "Tell us which system worries you. <span>We will list what we would need to learn about it first.</span>",
  },

  uses: {
    h2: "Where an old system <em>cannot just stop.</em>",
    p: "Healthcare and fintech first, where an old system holds records and money and must keep running while it changes.",
    items: [
      ["assets/img/work-emr.jpg", "Healthcare &amp; healthtech", "Records that must survive the move", "Booking, patient or staff systems moved in slices, with record counts compared at each step and everything done within whatever rules your compliance team sets."],
      ["assets/img/out-accounting.jpg", "Fintech &amp; financial services", "Old and new, side by side", "Ledgers, payments and reports where we run the new slice next to the old one and compare results before any money depends on it."],
      ["assets/img/svc-saas-products.jpg", "Marketplaces &amp; e-commerce", "A shop that keeps selling", "Order, stock and customer systems replaced in parts, so the shop stays open and nobody is asked to wait for a big switchover weekend."],
      ["assets/img/industries/manufacturing.jpg", "Operations &amp; internal tools", "The tool one person understands", "In-house systems and spreadsheets-turned-software, written down and rebuilt so they no longer depend on whoever built them."],
    ],
  },

  how: {
    h2: "Five steps, <em>one slice at a time.</em>",
    p: "Learn what exists, sort it, protect it with checks, move one slice, then switch over with a way back.",
    lead: {
      h3: "The engineer who respects the code that paid for everything.",
      p: "A senior Micro-Founder owns the modernization. They read what exists with respect, because it has been running a business, and they know where undocumented rules hide. Before any work, they put five questions to you.",
      qs: [
        ["Who are your users?", "The people and systems that depend on it today, including ones nobody remembers."],
        ["What problem are you solving?", "Why now: support ending, cost of change, risk or a person who might leave."],
        ["How will success be measured?", "Fewer incidents, faster changes, support questions, cost to run."],
        ["What should be built now?", "The first slice, chosen for low risk and real value."],
        ["What can wait?", "Slices that work fine, and parts that can be retired instead of moved."],
      ],
    },
    steps: [
      ["Write down what it really does", "Before any code", "We read the code and the data, watch how people use it and ask who relies on it. Everything it does goes on a list, odd rules and quirks included.", "Behaviour list"],
      ["Sort it into slices", "Before any code", "Each part is marked keep, move or retire, then ordered by risk and value. The first slice is small, so the first result arrives early.", "Slice map"],
      ["Capture today’s results as checks", "First build", "We write checks that record what the old system does now, so the new one can be compared with it. Where the old system is wrong, we flag it for your decision rather than copy the error without saying.", "Safety checks"],
      ["Move one slice and run both", "Before cutover", "The new slice runs beside the old one on the same inputs and the results are compared. Differences are explained or fixed before any user sees the new one.", "Side-by-side report"],
      ["Switch, then switch off", "After cutover", "We route users to the new slice in stages, with a written way back. The old slice is switched off only when nothing is using it.", "Cutover and rollback plan"],
    ],
  },

  get: {
    h2: "Six things that make <em>the next change safe.</em>",
    p: "Most of these remain useful long after the project ends.",
    items: [
      ["A behaviour list", "What the old system does, in plain words, including the quirks and who depends on each."],
      ["A slice map", "Every part marked keep, move or retire, in the order we propose to work."],
      ["Safety checks", "Tests that record today’s results, which become your protection for every later change."],
      ["The new slices, live", "Running in your own accounts, replacing the old ones step by step."],
      ["A side-by-side report", "Where old and new agreed, where they differed and what we decided."],
      ["A cutover and rollback plan", "How each switch happened, how to go back, and a list of what has been switched off."],
    ],
  },

  tech: {
    h2: "Tools the next developer <em>will recognise.</em>",
    p: "The new parts use common, supported tools, so the system stops depending on one person.",
    groups: [
      ["Server side", ["Python (FastAPI, Django)", "Node.js", "NestJS", "Express.js", "TypeScript"]],
      ["Screens", ["React", "Next.js", "Tailwind CSS"]],
      ["Data", ["PostgreSQL", "MySQL", "MongoDB", "Redis", "Supabase"]],
      ["Hosting", ["AWS", "Google Cloud", "Azure", "Docker", "Kubernetes"]],
      ["Phone apps, only if needed", ["React Native", "Flutter"]],
    ],
  },

  work: {
    h2: "Three times we changed <em>what was underneath.</em>",
    p: "None is a classic legacy project. Each shows one habit we bring to modernization.",
    items: [
      ["Rebuild the layer underneath", "A product’s foundation, reworked", "Revora is a conversational commerce product for online shops. We rebuilt the layer beneath it: bursts of messages are grouped, duplicates blocked, progress saved and memory carried over when a person takes the chat.", "Revora"],
      ["A way back", "Releases with a backup and a rollback", "InfosecAgent is software for security consultancies, each with its own workspace and clients. Each release to production was prepared with a database backup and a rollback.", "InfosecAgent"],
      ["Checks before change", "Testing planned before the build", "Bloomstack is an ERP covering sales, purchasing, inventory, manufacturing and accounting. Evaluation, testing, deployment and monitoring were planned before building, the same order we use for modernization.", "Bloomstack"],
    ],
  },

  banner: {
    img: "assets/img/pages/process-board.jpg",
    h2: "Tell us which system worries you. <em>We will list what we would need to learn first.</em>",
    p: "Share what the system does, who uses it and what scares you about changing it. You get a first behaviour list, with the unknowns marked.",
  },

  more: {
    label: "More from Software Development",
    h2: "Not sure the old system is the real issue? <em>Compare.</em>",
    p: "Seven other ways we can help.",
    items: [
      ["blocks", "Custom Software Development", "Pick this if you need something new, not a new version of something old.", "/services/custom-software-development/"],
      ["rocket", "MVP Development", "Pick this if you would rather test a new idea first than replace anything.", "/services/mvp-development/"],
      ["layers", "SaaS Product Development", "Pick this if you are turning an in-house system into a product for many customers.", "/services/saas-development/"],
      ["browser", "Web Application Development", "Pick this if a desktop tool or spreadsheet should become a web application.", "/services/software-development/web-application-development/"],
      ["screen", "Frontend Development", "Pick this if the logic is sound and only the look of the screens is dated.", "/services/software-development/frontend/"],
      ["server", "Backend & API Development", "Pick this if you want a fresh, documented back end rather than a staged replacement.", "/services/software-development/backend-api/"],
      ["plug", "Third-Party API Integrations", "Pick this if the old system can stay and only needs to talk to other tools.", "/services/software-development/api-integrations/"],
    ],
    dark: { h3: "Software Development", p: "All eight software services, side by side.", href: "/services/software-development/" },
    note: "Want this skill on your own staff? A Micro-Founder can join them. <a href=\"/hire-micro-founders/\">Hire Micro-Founders →</a>",
  },

  faq: {
    h2: "Questions before you <em>touch the old system.</em>",
    items: [
      ["What are software modernization services?", "Software modernization services update or replace old software so it can be changed safely again. That can mean moving to a supported language or platform, rebuilding parts of it, moving its data, or retiring what is no longer used. Here, a senior Micro-Founder owns the work and begins by writing down what the system really does."],
      ["How do you modernize a legacy application?", "In small steps, with the old system still running. We write down what it does, sort its parts into keep, move and retire, capture today’s results as checks, then move one slice at a time while comparing old and new side by side. Legacy application modernization done this way means no big switchover day, and each step has a way back."],
      ["What are the 7 Rs of modernization?", "The 7 Rs are a checklist from cloud migration, set out by AWS: retire, retain, rehost, relocate, repurchase, replatform and refactor or re-architect. They answer the question of what to do with each application, from switching it off to rebuilding it. We use them as a starting list, then decide by what the system actually does."],
      ["Should we rewrite the whole thing, or modernize in steps?", "In steps, in most cases. A full rewrite has to match everything the old system does, including the parts nobody has written down, and it delivers nothing until the end. Stepwise replacement, often called the strangler fig pattern, delivers value earlier and lets you stop if priorities change. A full rewrite can make sense for a small system that is simple to understand."],
      ["How much does software modernization cost, and how long does it take?", "It depends on the size of the system, how much is documented, how risky each slice is, and how much data must move. We give a figure after the behaviour list and slice map exist, for the first slice, with assumptions beside it. No hidden charges."],
      ["Can our business keep running during the work?", "Yes, that is the aim. Users keep working in the old system while the new slice is built and compared beside it. We move users in stages, with a written way back at every switch, and we switch the old slice off only when nothing uses it."],
      ["What if nobody understands the old code, or the original developers have left?", "That is common, and it is why the first step is a list of what the system does. We read the code and the data, watch how people use it and ask the people who rely on it. The list will have gaps, and we mark them, so the unknowns are visible before we change anything."],
    ],
  },

  book: {
    h2: "Show us the old system. <em>Leave with the unknowns marked.</em>",
    p: "Ayesha Maryam, our Chief Revenue Officer, spends 30 minutes on the system that worries you: what it does, who depends on it and what scares you about changing it. You leave knowing what we would need to learn first and where a small first step could start.",
    steps: [
      ["Tell us about the system.", "What it does, who uses it and what is at risk."],
      ["We work through the five questions.", "Users, problem, success, what now, what can wait."],
      ["You get a free architecture design.", "A written plan, with a first behaviour list."],
    ],
  },
};
