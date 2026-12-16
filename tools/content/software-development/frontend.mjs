// Frontend Development · copy from "Frontend Development Page" (Google Drive)
export default {
  slug: "frontend",
  name: "Frontend Development",
  parentName: "Software Development",
  title: "Frontend Development Services",
  desc: "Frontend development services: screens, forms, tables and flows in the browser, with loading, empty and error states designed before the happy path is polished.",
  image: "assets/img/pages/tech-laptop-code.jpg",
  heroTitle: "Frontend development services that design the screen <em>for when things go wrong</em>",
  lead: "We build the part of your product that people see and touch: screens, forms, tables and flows in the browser. A Micro-Founder designs every state of every screen, including loading, empty and error, before the happy path is polished. For founders and product teams in the US, UK, Saudi Arabia and the UAE.",
  heroCta2: "See what we build",
  strip: ["Loading, empty and error screens included", "One component kit, reused", "Errors in plain words", "No hidden charges"],
  formQ: "Which screens or flows need work?",

  def: {
    h2: "The finished screen <em>is the easy one.</em>",
    p: [
      "The front end is everything people see and touch in a product. Our frontend development services cover the screens, forms, tables and flows in the browser, built by Micro-Founders: senior engineers you speak to directly.",
      "Most designs show one picture, the screen with everything loaded and correct. Real users also meet the screen while it loads, when it is empty, when something fails, when there is too much on it, and when it only half works. So we design <span class=\"hl\">the six faces of every screen</span>: loading, empty, error, partial, crowded and done.",
    ],
    fit: [
      "The product works behind the screen but is hard to use.",
      "Users hit blank pages or errors they cannot make sense of.",
      "Screens look different from each other and cost time to change.",
      "You have designs, or a rough prototype, that need building properly.",
    ],
    notFit: [
      "You need the whole product, not just its screens (see <a href=\"/services/software-development/web-application-development/\">Web Application Development</a>).",
      "The real trouble is slow or wrong data behind the screens (see <a href=\"/services/software-development/backend-api/\">Backend &amp; API Development</a>).",
      "Your screens sit on a system too old to build on (see <a href=\"/services/software-development/software-modernization/\">Software Modernization</a>).",
    ],
    stats: [
      ["1 s and 10 s", "Under one second, a user’s flow of thought stays unbroken. Past ten, attention drifts to other things. A screen that takes longer than a second needs to say something.", "Nielsen Norman Group, Response Times: The 3 Important Limits"],
      ["50 to 60%", "of worldwide web use came from phones in the months of 2026 we checked. Your screens meet a thumb at least as often as a mouse.", "StatCounter Global Stats, May to October 2026"],
      ["3 parts", "A good error message says in plain language what went wrong, says it precisely, and suggests what to do next.", "Jakob Nielsen, Ten Usability Heuristics (number 9)"],
    ],
    note: "Nielsen Norman Group’s limits come from human perception research, not from one product, and are about response time, not any one screen. StatCounter measures page views worldwide and moves from month to month, so check your own analytics for your own split. The error-message rule is a long-standing guideline, not a law. The three together make one point: screens fail in small ways, and the small ways are where users give up.",
  },

  build: {
    h2: "Six kinds of <em>front-end work.</em>",
    p: "Projects usually mix two or three of these. Name the screens that hurt most and we begin with them.",
    items: [
      ["screen", "Screens built from your designs", "Working pages that match the design on real devices, with all six faces built in rather than left for later.", null, "Screens"],
      ["blocks", "A component kit", "Buttons, fields, tables and messages built once and reused everywhere, so the product looks and behaves the same on every screen.", null, "Components"],
      ["doc", "Forms and data entry", "Long forms that save progress, check as people type, and say exactly what is wrong and how to fix it.", null, "Forms"],
      ["chart", "Tables, filters and dashboards", "Big lists that sort, filter and export without freezing, and that explain themselves when a filter returns nothing.", null, "Tables"],
      ["refresh", "New screens on a working back end", "Keep the data and logic that work. Replace the screens that confuse people, one flow at a time.", null, "Rebuild"],
      ["translate", "Screens in more than one language", "Layouts that switch between languages, including right-to-left ones such as Arabic, where the layout mirrors and text can mix directions in a single line.", null, "Languages"],
    ],
    note: "Need the logic behind the screens too? <a href=\"/services/software-development/web-application-development/\">Web Application Development</a>. Only the data is wrong? <a href=\"/services/software-development/backend-api/\">Backend &amp; API Development</a>. Old screens on a system you cannot change? <a href=\"/services/software-development/software-modernization/\">Software Modernization</a>.",
    cta: "Which screen confuses people most? Send it, and <span>we will list its six faces</span>.",
  },

  uses: {
    h2: "Where a confusing screen <em>costs most.</em>",
    p: "Healthcare and fintech first, where a screen that confuses someone leads to a wrong action.",
    items: [
      ["assets/img/work-emr.jpg", "Healthcare &amp; healthtech", "Screens people read in a hurry", "Staff open these screens between other jobs. Status, errors and the next step must read at a glance, within whatever rules your compliance team sets."],
      ["assets/img/out-accounting.jpg", "Fintech &amp; financial services", "Numbers people trust at a glance", "Amounts, statuses and approvals must be right, and the screen must say so when data is late or a step cannot be undone. We design those moments first."],
      ["assets/img/industries/ecommerce.jpg", "Marketplaces &amp; e-commerce", "Forms people actually finish", "Sign-up and checkout flows with saved progress and errors in plain words, so a typo does not become a lost customer."],
      ["assets/img/pages/tech-team-office.jpg", "Internal tools &amp; operations", "Screens staff use all day", "Dense tables, quick filters and keyboard shortcuts for people who use the same screen hundreds of times a week and notice every extra click."],
    ],
  },

  how: {
    h2: "Five steps, <em>six faces.</em>",
    p: "Faces listed first, parts built once, each face broken on purpose before launch.",
    lead: {
      h3: "The engineer who reads the error message out loud.",
      p: "Your front end has one senior owner, a Micro-Founder who has put screens in front of real users. Before writing code, they ask you five things.",
      qs: [
        ["Who are your users?", "The people at these screens, and what they were doing a moment before."],
        ["What problem are you solving?", "The one job each screen must make easy."],
        ["How will success be measured?", "Tasks finished, errors hit, time taken, and support questions about screens."],
        ["What should be built now?", "The screens on the main path, with all six faces."],
        ["What can wait?", "Extra screens, animation and settings pages, written down so nothing drops out."],
      ],
    },
    steps: [
      ["List the screens and their faces", "Before any code", "For each screen on the main path, we write down what the user sees and can do while it loads, when it is empty, when it fails, when it is partial, when it is crowded and when it is done.", "State sheet"],
      ["Write the words", "Before any code", "We draft the messages for waiting, empty and error states in plain language, because the words are part of the screen. You edit them in your own voice.", "Message list"],
      ["Build the kit, then the screens", "First build", "We build buttons, fields, tables and messages once as a component kit, then assemble screens from it, so a change made once reaches every screen.", "Component kit"],
      ["Break each face on purpose", "Before launch", "We switch off the network, return no data, force an error, load a thousand rows and cut a request in half, then check each face does what the state sheet says.", "State test report"],
      ["Watch where people stall", "After launch", "We look at where forms are abandoned, which errors people hit and what support is asked about screens, then fix those and update the kit.", "Screen issues report"],
    ],
  },

  get: {
    h2: "Six things you can <em>click through.</em>",
    p: "Every item can be opened and read. You can judge the work yourself.",
    items: [
      ["A state sheet", "Every main screen with its six faces written out, so gaps are visible before anyone codes."],
      ["A message list", "The words for waiting, empty and error states, in one place for you to edit."],
      ["A component kit", "The shared buttons, fields, tables and messages, with notes on when to use each."],
      ["The built screens", "Working pages on real devices, built from the kit."],
      ["A state test report", "What happened when each face was forced: no network, no data, an error, too much."],
      ["A handover pack", "How the kit works, how to add a screen, and a named person to ask."],
    ],
  },

  tech: {
    h2: "Tools for screens <em>that are easy to change.</em>",
    p: "Most web fronts use the same common set, so a new developer can take over easily.",
    groups: [
      ["In the browser", ["React", "Next.js", "TypeScript", "Tailwind CSS"]],
      ["Phone apps, if the product needs one", ["React Native", "Flutter"]],
      ["Talks to", ["Python (FastAPI, Django)", "Node.js", "NestJS", "Express.js"]],
      ["Hosting", ["Vercel", "AWS", "Google Cloud", "Azure"]],
    ],
  },

  work: {
    h2: "Three screens <em>people rely on.</em>",
    p: "Three examples, each showing a different face.",
    items: [
      ["Crowded · Many things at once", "One app, many things going on", "Suuvo combines social posts, messaging, live streams and shopping in one app. A lot is happening on each screen, and the photo and video effects run in the app’s own backend to keep up.", "Suuvo"],
      ["Partial · See what it is doing", "A dashboard for a system that acts", "PuppyPad’s team needed to watch an AI support system and step in when needed. We built a central dashboard to manage it and see what it does in production.", "PuppyPad"],
      ["The words are the screen", "Ask in plain English", "Lemmata lets leaders ask questions in plain English and get answers from their company’s own figures. For a screen like that, the wording is most of the design.", "Lemmata"],
    ],
  },

  banner: {
    img: "assets/img/pages/cta-conversation.jpg",
    h2: "Send us the screen that confuses people. <em>We will list its six faces.</em>",
    p: "Share a screen, a flow or a design. You get a first state sheet showing which faces are missing and what each needs.",
  },

  more: {
    label: "More from Software Development",
    h2: "If the screens are not the problem, <em>it may be one of these.</em>",
    p: "One question decides it: what is actually wrong?",
    items: [
      ["blocks", "Custom Software Development", "Pick this if what is missing is the logic of your business, not its screens.", "/services/custom-software-development/"],
      ["rocket", "MVP Development", "Pick this if you want to test an idea before designing every screen.", "/services/mvp-development/"],
      ["layers", "SaaS Product Development", "Pick this if the question is plans, billing and keeping customers’ data apart.", "/services/saas-development/"],
      ["browser", "Web Application Development", "Pick this if you need the whole product, screens, logic and logins, built together.", "/services/software-development/web-application-development/"],
      ["server", "Backend & API Development", "Pick this if screens wait on slow or wrong data.", "/services/software-development/backend-api/"],
      ["plug", "Third-Party API Integrations", "Pick this if the screens need data from tools you already use.", "/services/software-development/api-integrations/"],
      ["refresh", "Software Modernization", "Pick this if the screens sit on an old system that must be replaced in steps.", "/services/software-development/software-modernization/"],
    ],
    dark: { h3: "Software Development", p: "All eight software services, side by side.", href: "/services/software-development/" },
    note: "Want this skill on your own staff? A Micro-Founder can join them. <a href=\"/hire-micro-founders/\">Hire Micro-Founders →</a>",
  },

  faq: {
    h2: "Questions before you <em>rebuild the screens.</em>",
    items: [
      ["What do frontend development services include?", "Frontend development services build the part of a product people see and use in the browser: screens, forms, tables, navigation, and how they react to clicks, waiting and errors. They also cover a shared kit of components, so the product looks and behaves the same everywhere, and the connection to the back end. Here, a senior Micro-Founder owns the front end and begins with a list of every screen and its six faces."],
      ["What is the difference between frontend and backend development?", "The front end is what people see and touch. The back end is the logic, data and servers behind it. A screen that looks right but waits a long time for data is usually a back-end problem, and a clear back end behind a confusing screen is a front-end problem. We will tell you which you have, and send you to <a href=\"/services/software-development/backend-api/\">Backend &amp; API Development</a> if it is the second kind."],
      ["Do you build from our designs, or design the screens too?", "We can build from your designs. Where there are none yet, we work out the screens with you, starting with the state sheet, so the hard moments are drawn before the pretty ones."],
      ["Which tools do you use to build a front end?", "For most web fronts we use React with Next.js and TypeScript, styled with Tailwind CSS. For apps in the phone stores, our stack includes React Native and Flutter, and whether mobile is the right first step is something we decide with you."],
      ["How much does frontend development cost?", "Price depends on the number of distinct screens, the states each must handle, how much the shared kit already covers, and the languages and devices in scope. We give a figure once the state sheet exists, for one release, with our assumptions written beside it. No hidden charges."],
      ["Can you build right-to-left and Arabic screens?", "Right-to-left screens take more than flipping the text. The layout mirrors, and Arabic often mixes with Latin letters and numbers in the same line, which has to be marked up so it reads correctly. The W3C sets the direction for the whole page and handles mixed text inside it. We settle the languages first, then test each one."],
      ["Can you fix our existing front end, or do you have to rebuild?", "Either. We read the code and write the state sheet first, then tell you whether to repair the screens that confuse people or replace them in steps. If the screens are fine and the problem is code too old to build on, <a href=\"/services/software-development/software-modernization/\">Software Modernization</a> is the better fit."],
    ],
  },

  book: {
    h2: "Show us the screen. <em>Leave with its six faces listed.</em>",
    p: "Ayesha Maryam, our Chief Revenue Officer, spends 30 minutes on the screens that hurt most and what users are trying to do there. You finish the call knowing which faces are missing and which to fix first.",
    steps: [
      ["Show us a screen or a flow.", "A link, a design or a screenshot."],
      ["We work through the five questions.", "Users, problem, success, what now, what can wait."],
      ["You get a free architecture design.", "A written plan, with a first state sheet."],
    ],
  },
};
