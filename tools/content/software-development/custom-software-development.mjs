// Custom Software Development · copy from "Custom Software Development" (Google Drive)
export default {
  slug: "custom-software-development",
  name: "Custom Software Development",
  parentName: "Software Development",
  title: "Custom Software Development Company",
  desc: "Custom software development company: internal systems, portals, workflow tools and first products, with the scope written in plain words before any code. Led by a Micro-Founder.",
  image: "assets/img/pages/tech-code-editor.jpg",
  heroTitle: "Custom software development company that writes <em>the scope before the code</em>",
  lead: "We build software around how your business runs: internal systems, portals, workflow tools and first products. A Micro-Founder writes the scope with you in plain words before any code is built. For founders and product teams in the US, UK, Saudi Arabia and the UAE.",
  heroCta2: "See what we build",
  strip: ["Scope in plain words first", "A price for the first release", "Changes by a written rule", "No hidden charges"],
  formQ: "What should the software do, and for whom?",

  def: {
    h2: "A price is only as honest <em>as its scope.</em>",
    p: [
      "Custom software is software built for one business and the way it works, not a product made for everyone. We are a custom software development company run by Micro-Founders: senior engineers chosen because they have built this kind of thing before, and you can talk to them directly.",
      "Most custom projects go wrong on the first page, with a scope nobody wrote down. So before any code we write a scope sheet in plain words that says <span class=\"hl\">what is in, what is out, and what changes the price</span>. You read it, correct it, and then we build against it.",
    ],
    fit: [
      "The way you work is unusual enough that ready-made tools need heavy workarounds.",
      "You can describe what people need to do, even if you cannot yet describe screens.",
      "You want to run and change the software yourself, not rent it forever.",
      "You would rather read a plain scope now than discover the gaps in the third month.",
    ],
    notFit: [
      "A ready-made tool already does the job. We will tell you before you pay for a build.",
      "You are building a product to sell to many customers (see <a href=\"/services/saas-development/\">SaaS Product Development</a>), or testing an idea first (see <a href=\"/services/mvp-development/\">MVP Development</a>).",
      "You need extra hands on tasks you have already scoped. See <a href=\"/hire-micro-founders/\">Hire Micro-Founders</a>.",
    ],
    stats: [
      ["1 in 6", "In a study of 1,471 IT projects, the average cost overrun was 27%, but one project in six overran by about 200% and ran about 70% late.", "Flyvbjerg and Budzier, Oxford, Harvard Business Review, 2011"],
      ["29 to 1,500+ times", "NASA found that a requirements error costs 29 to more than 1,500 times more to fix in operation than when it is caught while requirements are written.", "Stecklein et al., NASA, Error Cost Escalation Through the Project Life Cycle, 2004"],
      ["In the contract", "In the UK, a contractor who writes your code usually keeps the copyright unless the contract says otherwise. In the US, commissioned work counts as “made for hire” only with a signed written agreement.", "UK government copyright guidance; US Copyright Office, Circular 30"],
    ],
    note: "Averages hide the bad projects, and mistakes get dearer with every stage. That is why we spend the first days on the scope sheet and put ownership in writing, and why we price the first release rather than a guess about the whole. NASA’s figures come from space systems, so treat the multiples as the direction, not a forecast for your software. This is general information, not legal advice.",
  },

  build: {
    h2: "The custom software <em>we are asked for most.</em>",
    p: "If yours is not on the list, describe it. Most custom jobs are a mix of two or three of these.",
    items: [
      ["blocks", "Internal operations systems", "A system for the process held together by a spreadsheet or a chat thread: with users, roles and a record of who did what.", null, "Operations"],
      ["people", "Customer and client portals", "One login where customers or clients see their orders, documents, status or invoices, without emailing you to ask.", null, "Portals"],
      ["check", "Workflow and approval tools", "Requests, reviews and sign-offs that move through the right people in the right order, with a trail you can read.", null, "Workflows"],
      ["clock", "Booking, ordering and scheduling", "Software that takes appointments, orders or jobs and keeps availability, prices and confirmations in step.", null, "Bookings"],
      ["chart", "Reporting and data tools", "Dashboards and exports built on your own data, so the number in the meeting is the same number everywhere.", null, "Reports"],
      ["rocket", "A first product for a startup", "For a founder with an idea and no product yet. Startup software development begins with one true version of it; the <a href=\"/services/mvp-development/\">MVP page</a> covers that in full.", null, "Startup software development"],
    ],
    note: "Selling it to many customers? That is <a href=\"/services/saas-development/\">SaaS Product Development</a>. Moving off old software? <a href=\"/services/software-development/software-modernization/\">Software Modernization</a>. The <a href=\"/services/software-development/\">hub page</a> lists all eight Software Development services.",
    cta: "Only a rough idea of what it should do? Send it as it is and <span>we will turn it into a scope sheet</span>.",
  },

  uses: {
    h2: "Where a tool built for you <em>beats one built for everyone.</em>",
    p: "Healthcare and fintech lead the list: a wrong guess in the scope is dearest there.",
    items: [
      ["assets/img/work-emr.jpg", "Healthcare &amp; healthtech", "A tool that fits the clinic, not the other way round", "Intake, scheduling and follow-up tools shaped to how a practice already works. We scope who sees which record first, and design within the limits your compliance team sets."],
      ["assets/img/out-accounting.jpg", "Fintech &amp; financial services", "Back-office work that deserves real software", "Review queues, onboarding steps and reconciliations often live in spreadsheets. We turn them into systems with roles, approvals and a log of every change."],
      ["assets/img/industries/logistics.jpg", "Operations &amp; logistics", "Jobs, stock and routes in one place", "Dispatch, tracking and inventory tools for teams that outgrew a shared sheet and a group chat."],
      ["assets/img/pages/tech-team-office.jpg", "Professional services &amp; agencies", "Client work you can see end to end", "Project tracking, client approvals and billing steps in one system, so no one rebuilds the picture from email each Friday."],
    ],
  },

  how: {
    h2: "Five steps that make <em>the first page less vague.</em>",
    p: "Overruns start with what nobody wrote down. Each step below takes one vague thing and writes it down.",
    lead: {
      h3: "The engineer who can tell you what is out.",
      p: "Your project has one lead: a Micro-Founder. It is their job to say no, kindly, to what does not belong in release one, and to say it before the build, not during it. They ask the five questions before any code is written.",
      qs: [
        ["Who are your users?", "Each type, and what each one needs to finish."],
        ["What problem are you solving?", "In the words of the person who has it."],
        ["How will success be measured?", "A number or an observable change, agreed before the build."],
        ["What should be built now?", "The first release the people above would use."],
        ["What can wait?", "Written on the “later” list so it is decided, not forgotten."],
      ],
    },
    steps: [
      ["Write the scope sheet", "Before any code", "We write down who will use it, what problem it solves and how you will tell it is working, in plain words. You read it and correct it, so a misunderstanding costs an edit, not a rebuild.", "Scope sheet"],
      ["Draw the edge", "Before any code", "Every feature goes on one of three lists: in release one, out for good, or later. The out list matters as much as the in list: it is where overruns are stopped.", "In, out and later list"],
      ["Choose the design, and say why", "Before any code", "We pick the structure and tools, and write one page on why, in words a non-engineer can follow, including what it would take to change course later.", "Architecture note"],
      ["Price the first release", "First build", "We price the first release, not the whole idea, and list the assumptions behind the price. If an assumption turns out wrong, we tell you before the cost moves, not after.", "Priced first release"],
      ["Build, change by rule, hand over", "After launch", "We build in releases you can try. A new request goes through a written change rule: what it adds, what it pushes out, what it costs. At the end you get a handover pack, and we stay available.", "Working software and handover pack"],
    ],
  },

  get: {
    h2: "What you can hold at the end of week one, <em>and at launch.</em>",
    p: "Paper first, software second, so you can disagree while it is cheap.",
    items: [
      ["A scope sheet you can read", "Users, problem, success measure and constraints, in plain words, with your corrections in it."],
      ["An in, out and later list", "Every feature placed, with a line on why it landed there."],
      ["An architecture note", "One page on the design we chose and what changing it later would take."],
      ["A priced first release", "A figure for release one, with the assumptions written under it."],
      ["Software on real data", "Each release tried by your own team on real cases, not demo data."],
      ["A handover pack", "How it runs, who can change what, and a named person for questions after launch."],
    ],
  },

  tech: {
    h2: "Common tools, so the next engineer <em>can read it.</em>",
    p: "We lean on widely used tools. The code should outlast us being involved, and another engineer should be able to pick it up.",
    groups: [
      ["Frontend", ["React", "Next.js", "TypeScript", "Tailwind CSS"]],
      ["Backend", ["Python (FastAPI, Django)", "Node.js", "NestJS", "Express.js"]],
      ["Data", ["PostgreSQL", "MySQL", "MongoDB", "Redis", "Supabase"]],
      ["Cloud and delivery", ["AWS", "Google Cloud", "Azure", "Docker", "Kubernetes", "Vercel"]],
      ["Mobile, when it fits", ["React Native", "Flutter"]],
    ],
  },

  work: {
    h2: "Three systems built around <em>how a business runs.</em>",
    p: "The list is short because we are a young company. These are the jobs closest to custom software, described plainly.",
    items: [
      ["Operations · ERP", "The business run inside one system", "Bloomstack is ERP software. We worked on a design in which specialist parts handle separate jobs under one coordinator, with evaluation, testing and monitoring in place from the start.", "Bloomstack"],
      ["Built to each client", "Software that follows each client’s own rules", "Lemmata gives leaders answers from their own company data, in plain English. Each deployment is set up around how that client works, its own rules and its own data, and refined after the client has tried it.", "Lemmata"],
      ["A screen the team uses", "A dashboard the team opens every day", "PuppyPad is a pet-care e-commerce brand. Its support system is managed and monitored from one central dashboard, built with the owner and the support team who use it.", "PuppyPad"],
    ],
  },

  banner: {
    img: "assets/img/pages/cta-team-table.jpg",
    h2: "Send the rough version. <em>Get back a scope you can read.</em>",
    p: "Tell us what the software should do and who will use it. You leave with a view of what is in, what is out, and what a first release would cover.",
  },

  more: {
    label: "More from Software Development",
    h2: "If custom is not the right shape, <em>one of these is.</em>",
    p: "A short guide to the others.",
    items: [
      ["rocket", "MVP Development", "Pick this if the idea is unproven and needs real users before a full build.", "/services/mvp-development/"],
      ["layers", "SaaS Product Development", "Pick this if many companies will use it, each with their own account and data.", "/services/saas-development/"],
      ["browser", "Web Application Development", "Pick this if what you need is a platform, portal or dashboard that lives in the browser.", "/services/software-development/web-application-development/"],
      ["screen", "Frontend Development", "Pick this if the backend exists and the screens are the problem.", "/services/software-development/frontend/"],
      ["server", "Backend & API Development", "Pick this if the screens exist and the logic, data or APIs behind them are the problem.", "/services/software-development/backend-api/"],
      ["plug", "Third-Party API Integrations", "Pick this if the tools you have just need to talk to each other.", "/services/software-development/api-integrations/"],
      ["refresh", "Software Modernization", "Pick this if older software is slowing the business and has to be replaced in steps.", "/services/software-development/software-modernization/"],
    ],
    dark: { h3: "Software Development", p: "All eight software services, side by side.", href: "/services/software-development/" },
    note: "Want this skill on your own staff? A Micro-Founder can join them. <a href=\"/hire-micro-founders/\">Hire Micro-Founders →</a>",
  },

  faq: {
    h2: "What to ask before you hire anyone, <em>us included.</em>",
    items: [
      ["What is a custom software development company?", "A custom software development company designs and builds software around one organisation and how it works, rather than selling a ready-made product to everyone. At Inoveys, a Micro-Founder leads each project and writes the scope with you in plain words before any code is built. You then run, change and extend the software on terms agreed in writing."],
      ["How much does custom software cost?", "The honest answer starts with scope. We name a figure once the scope is written, and then only for the first release, with the assumptions listed. Cost climbs with how many types of user there are, how many systems must connect, how much data must move and how strict the checks are. A price given before that is a guess, and large studies show how far guesses can miss: in one of 1,471 IT projects, one in six overran by about 200%. There are no hidden charges."],
      ["Should we build custom software or buy a ready-made tool?", "Buy first if a ready-made tool does the job with few workarounds. Build when your process is what sets you apart, when the workarounds cost more than the tool saves, or when nothing on the market fits. We will tell you when a ready-made tool is the better choice, because that saves you the build."],
      ["How do I choose a custom software development company?", "Ask five questions and judge the answers. Who will actually build it, and can I speak to them? Can I read the scope in plain words before I pay for a build? What happens, in writing, when the scope changes? Who owns the code? What happens after launch? Ask us the same five. Ours are: you talk to the Micro-Founder building it; you get a scope sheet first; changes go through a written change rule; ownership is a clause you can read before you sign; and we stay on after launch."],
      ["Is software development outsourcing a good idea for a startup?", "Software development outsourcing works when the team owns outcomes and you can speak to the people building, and fails when a layer of managers sits between you and the engineers. A freelancer can suit a small, well-defined job, but you depend on one person. Hiring in-house builds knowledge, but it is slow when you need to start now. We work two ways: Build My Product, where we take the project from discovery to launch and support, or Embed a Micro-Founder inside your team."],
      ["Who owns the code?", "Whatever the contract says. In the UK, a contractor who writes code usually keeps the copyright unless the contract says otherwise. In the US, commissioned work counts as “made for hire” only with a signed written agreement. So paying for software does not, by itself, transfer it. Ask any vendor, us included, to show you the clause before you sign."],
      ["What are the stages of custom software development?", "The usual stages are requirements, design, build, test, release and maintenance. Our five steps cover the same ground: write the scope sheet, draw the edge, choose the design, price and build the first release, then change by rule and hand over. The difference is how much happens before code starts, because mistakes are cheapest to fix there."],
    ],
  },

  book: {
    h2: "Walk us through the work. <em>Leave with the first page of a scope.</em>",
    p: "Ayesha, our Chief Revenue Officer, spends 30 minutes on your work: what it must do, for whom, and what exists today. You leave knowing whether custom is the right call and what a first release would include.",
    steps: [
      ["Walk us through the work.", "Who does what today, and where it hurts."],
      ["We work through the five questions.", "Users, problem, success, what now, what can wait."],
      ["You get a free architecture design.", "A written plan, with a first in, out and later list."],
    ],
  },
};
