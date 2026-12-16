// Web Application Development · copy from "Web Application Development Page" (Google Drive)
export default {
  slug: "web-application-development",
  name: "Web Application Development",
  parentName: "Software Development",
  title: "Web Application Development Company",
  desc: "Web application development company: dashboards, portals, platforms and internal tools, with permissions mapped first and tests on a slow device before launch.",
  image: "assets/img/pages/work-product-dashboard.jpg",
  heroTitle: "Web application development company that tests for <em>the user you did not plan for</em>",
  lead: "We build web applications that people log into every day: dashboards, portals, platforms and internal tools. A Micro-Founder maps who may see what before any screen is drawn, and tests on a slow device before launch. For founders and product teams in the US, UK, Saudi Arabia and the UAE.",
  heroCta2: "See what we build",
  strip: ["Tested on a slow device", "Permissions mapped first", "Works without a mouse", "No hidden charges"],
  formQ: "What should people be able to do in the browser?",

  def: {
    h2: "A web app has to work for <em>the user you did not plan for.</em>",
    p: [
      "A web application is software people use in a browser: log in, do a job, leave. We are a web application development company run by Micro-Founders, senior engineers who have built products with real users, and who are yours to talk to directly.",
      "Plans assume a fast laptop, a mouse and a well-behaved user. Real users bring a slow phone, a keyboard or a screen reader, and now and then bad intent. So we run three tests before launch: <span class=\"hl\">the slowest device, the wrong user, and the person who cannot use a mouse</span>.",
    ],
    fit: [
      "People log in and do the same job again and again.",
      "Different kinds of user must see and do different things.",
      "It has to work on a phone as well as a desk.",
      "You want to keep changing it after launch.",
    ],
    notFit: [
      "It is a content site with no logins. A site builder may do.",
      "You will sell accounts to many customers (see <a href=\"/services/saas-development/\">SaaS Product Development</a>), or are still testing the idea (see <a href=\"/services/mvp-development/\">MVP Development</a>).",
      "You need an app in the phone app stores first. We would decide that with you.",
    ],
    stats: [
      ["94.8%", "of the top one million home pages had detectable accessibility failures against the WCAG 2 standard in 2025.", "WebAIM Million, 2025"],
      ["#1", "Broken access control, where a user can reach what they should not, tops the OWASP list of web application risks. It has led since the 2021 list.", "OWASP Top 10:2025"],
      ["3 in 4", "Google counts a page as fast only if three in four real visits load the main content within 2.5 seconds, answer a tap within 200 ms and shift by 0.1 or less.", "Google, web.dev Core Web Vitals"],
    ],
    note: "The WebAIM figure covers home pages and what automated tools can detect, so the true rate is higher, and it does not measure logged-in apps. The Google targets are for sites in general; we use them as the bar for app screens too. The point of the three is the same: the user at the edge is the one who finds the flaw.",
  },

  build: {
    h2: "Six kinds of <em>web application.</em>",
    p: "Most real projects mix two of these. Pick the nearest, and we will fit the rest.",
    items: [
      ["chart", "Dashboards and admin panels", "The screen a team opens each morning: live numbers, lists to work through, and controls that only the right people can see.", null, "Dashboards"],
      ["people", "Customer-facing web apps", "A place where customers sign up, manage their own details and get things done without contacting you.", null, "Self-service"],
      ["handshake", "Marketplaces and platforms", "Two or more kinds of user, such as buyers and sellers, each with their own view of the same system.", null, "Platforms"],
      ["bolt", "Real-time web apps", "Chat, live updates, shared editing and tracking, where a screen must change the moment the data does.", null, "Live"],
      ["phone", "Web apps that work like phone apps", "A web app that can be added to a phone and keeps working on a poor connection, without going through an app store.", null, "Installable"],
      ["refresh", "Desktop tools moved to the browser", "An older desktop program or spreadsheet system rebuilt so people can use it anywhere, one part at a time.", null, "Moving across"],
    ],
    note: "Need custom logic more than screens? That is <a href=\"/services/custom-software-development/\">Custom Software Development</a>. Selling it to many customers? <a href=\"/services/saas-development/\">SaaS Product Development</a>. Only the screens are the problem? <a href=\"/services/software-development/frontend/\">Frontend Development</a>.",
    cta: "Not sure what kind of web app you need? Tell us <span>who will log in and what they do</span>.",
  },

  uses: {
    h2: "Where the login <em>matters most.</em>",
    p: "Healthcare and fintech first, where showing the wrong person the wrong thing is the costliest mistake.",
    items: [
      ["assets/img/work-emr.jpg", "Healthcare &amp; healthtech", "One system, and each person sees their part", "Staff, clinicians and patients use the same system but must not see the same things. We write the permission table first, then draw the screens, and work within your compliance team’s limits."],
      ["assets/img/out-accounting.jpg", "Fintech &amp; financial services", "A screen someone trusts before they act", "Balances, statuses and approvals shown in a web app must be right and current. We show where each number comes from and keep a record of who changed what."],
      ["assets/img/industries/ecommerce.jpg", "Marketplaces &amp; e-commerce", "Two sides, one system", "Buyers, sellers and your own team each need a different view. We design the views together, so one side never sees the other’s private data."],
      ["assets/img/industries/nonprofit.jpg", "Nonprofits &amp; membership groups", "Staff screens for donors, members and events", "Small teams with many records. Search, lists and follow-ups must be quick to use, because people use them between other jobs."],
    ],
  },

  how: {
    h2: "Five steps, <em>three tests built in.</em>",
    p: "Each step finishes something the next one needs. The tests are not a phase at the end; they are part of every step.",
    lead: {
      h3: "The engineer who has tried to break their own app.",
      p: "One senior engineer leads your project: a Micro-Founder chosen because they have shipped web apps to real users. Before any code, they ask five questions.",
      qs: [
        ["Who are your users?", "Every kind, and the device each one really uses."],
        ["What problem are you solving?", "The job someone does in the app every day."],
        ["How will success be measured?", "Tasks finished, time per task, errors; settled before the build."],
        ["What should be built now?", "The one path through the app that must work first."],
        ["What can wait?", "Extra roles, reports and settings, on a parking list so nobody forgets them."],
      ],
    },
    steps: [
      ["List users and their devices", "Before any screen", "We list every kind of user and the real device and connection each one has: an office laptop, a phone on mobile data, a shared computer. These set the speed target.", "Users and devices list"],
      ["Write the permission table", "Before any screen", "One table: who may see, create, change or delete what. Checking it is the first security test, and the screens are drawn from it.", "Permission table"],
      ["Finish one path end to end", "First build", "We build the single path that matters most, from login to the finished job, on real data, before anything else is started.", "One finished path"],
      ["Run the three tests", "Before launch", "We load it on the slowest device you named, use it by keyboard alone, and try to reach another user’s data. Failures are fixed before anyone else sees it.", "Test report"],
      ["Measure real visits, then tune", "After launch", "After launch we look at real speed and error numbers from real visits, and fix what they show. We leave you written notes on how it runs and stay available.", "Live speed and error report"],
    ],
  },

  get: {
    h2: "What you can <em>check yourself.</em>",
    p: "Each item below can be read, clicked or run. You do not have to take our word for any of it.",
    items: [
      ["A users and devices list", "Who uses it, on what, over what connection. The target for speed comes from here."],
      ["A permission table", "One page showing who can see and do what, written before the screens."],
      ["One finished path", "The main job, working from login to done, on real data."],
      ["A test report", "Results for the slow device, keyboard-only use and the access checks."],
      ["Live speed and error numbers", "What real visits are experiencing, so problems show up as numbers, not complaints."],
      ["A handover pack", "Notes on how it runs, who may edit it, and a named person to ask."],
    ],
  },

  tech: {
    h2: "Tools for the browser, <em>and for what sits behind it.</em>",
    p: "Hosting and speed settings are decided with the design, not added after launch.",
    groups: [
      ["In the browser", ["React", "Next.js", "TypeScript", "Tailwind CSS"]],
      ["Behind the screens", ["Python (FastAPI, Django)", "Node.js", "NestJS", "Express.js"]],
      ["Data", ["PostgreSQL", "MySQL", "MongoDB", "Redis", "Supabase"]],
      ["Live features", ["LiveKit", "Temporal"]],
      ["Hosting and delivery", ["Vercel", "AWS", "Google Cloud", "Azure", "Docker", "Kubernetes"]],
      ["Phone apps, when a store app is needed", ["React Native", "Flutter"]],
    ],
  },

  work: {
    h2: "Three platforms where <em>the user could not be guessed.</em>",
    p: "We are young, so this is a short list. Each one shows one of the three tests.",
    items: [
      ["Many at once · Speed", "A live platform with many people on it", "Suuvo runs messaging, live streaming, live commerce and creator tools on one platform. We built photo and video effects into its own backend so they run fast enough for live use.", "Suuvo"],
      ["Many roles · Access", "Many teams in one business system", "Bloomstack’s ERP software handles sales, buying, stock, manufacturing, accounts and compliance, so many kinds of user share one system. We worked on its design, with testing and monitoring built in from the beginning.", "Bloomstack"],
      ["A screen the team trusts", "A daily screen with data you can rely on", "Gratefully AI gives fundraising teams a view of each donor. The data underneath was fixed first, so what the screen shows is right, and a person approves every draft before it reaches a donor.", "Gratefully AI"],
    ],
  },

  banner: {
    img: "assets/img/pages/tech-team-collab.jpg",
    h2: "Tell us who logs in. <em>We will tell you what each should see.</em>",
    p: "Describe your users and what they do. You leave with a first permission table and a first sense of what release one would cover.",
  },

  more: {
    label: "More from Software Development",
    h2: "If it is not mainly a web app, <em>it may be one of these.</em>",
    p: "A quick way to tell.",
    items: [
      ["blocks", "Custom Software Development", "Pick this if the heart of the job is your own business logic, and the browser is only one way in.", "/services/custom-software-development/"],
      ["rocket", "MVP Development", "Pick this if you are not yet sure people want it.", "/services/mvp-development/"],
      ["layers", "SaaS Product Development", "Pick this if you will sell access to many customers, each with their own account.", "/services/saas-development/"],
      ["screen", "Frontend Development", "Pick this if only the screens are wrong.", "/services/software-development/frontend/"],
      ["server", "Backend & API Development", "Pick this if the screens are fine and the data or logic behind them is not.", "/services/software-development/backend-api/"],
      ["plug", "Third-Party API Integrations", "Pick this if the app exists and the gap is a link to other tools.", "/services/software-development/api-integrations/"],
      ["refresh", "Software Modernization", "Pick this if an older system must be replaced in steps, with the browser as one result.", "/services/software-development/software-modernization/"],
    ],
    dark: { h3: "Software Development", p: "All eight software services, side by side.", href: "/services/software-development/" },
    note: "Want this skill on your own staff? A Micro-Founder can join them. <a href=\"/hire-micro-founders/\">Hire Micro-Founders →</a>",
  },

  faq: {
    h2: "Questions about <em>building for the browser.</em>",
    items: [
      ["What does a web application development company do?", "A web application development company designs, builds and looks after software that people use through a browser, such as dashboards, portals and platforms. That covers the screens, the logic and data behind them, the logins and permissions, and how it is hosted. At Inoveys a Micro-Founder leads the work, and starts by mapping who may see and do what."],
      ["What is the difference between a web application and a website?", "A website mostly shows information to anyone who visits. A web application lets signed-in people do things: place orders, approve requests, edit records. Once users log in and see different things, you need permissions, security and speed checks that a plain website does not. A website with a login and a few forms is often a small web app."],
      ["When does custom web application development beat a ready-made tool?", "Choose custom web application development when your way of working is your edge, when a ready-made tool needs heavy workarounds, or when you need to control who sees what in a way off-the-shelf products do not allow. We will tell you if a ready-made tool will do, because it saves you the build."],
      ["How much does web application development cost?", "Price follows four things: how many types of user there are, how many systems it must connect to, whether screens must update live, and how strict the access and accessibility needs are. We give a figure only after the first permission table and path are written, and then for release one only, with the assumptions written out. There are no hidden charges."],
      ["Should it be a web app, a phone app or both?", "Start with a web app when people can work in a browser, because one build runs on any device. Choose a store app when you need things only a phone app can do, or your users expect to find you in an app store. Our stack includes React Native and Flutter for mobile, and whether mobile is the right first step is something we decide with you."],
      ["How do you keep a web application secure?", "We start with access control: who may see and do what, written as a table, then checked by trying to reach other people’s data. Broken access control tops the OWASP list of web application risks. We also follow the OWASP list for the other common flaws. We make no certification claims."],
      ["How do you test a web app before launch?", "We run three tests. A slow-device test, using the slowest device and connection your users really have. An access test, trying to reach what a user should not. And a keyboard test, using the app without a mouse. Failures are fixed before launch, and after launch we watch real speed and error numbers."],
    ],
  },

  book: {
    h2: "Tell us who will log in. <em>Leave with a list of what each can do.</em>",
    p: "Ayesha, our Chief Revenue Officer, gives you 30 minutes to cover who your users are and what they must get done. You leave knowing which kind of web app fits and what release one would cover.",
    steps: [
      ["Tell us who logs in.", "The kinds of user, and the device each one has."],
      ["We work through the five questions.", "Users, problem, success, what now, what can wait."],
      ["You get a free architecture design.", "A written plan, with a first permission table."],
    ],
  },
};
