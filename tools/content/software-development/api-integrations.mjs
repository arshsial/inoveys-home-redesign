// Third-Party API Integrations · copy from "Third Party API Integrations Page" (Google Drive)
export default {
  slug: "api-integrations",
  name: "Third-Party API Integrations",
  parentName: "Software Development",
  title: "API Integration Services",
  desc: "API integration services: your product connected to payments, CRMs, messaging and store platforms, with a plan for the day the other side is slow, down, limiting you or changing.",
  image: "assets/img/pages/tech-circuit-board.jpg",
  heroTitle: "API integration services that plan for <em>the day the other side changes</em>",
  lead: "We connect your product to the tools it depends on: payments, CRMs, messaging, stores and more. A Micro-Founder plans every connection for the day the other side is slow, down, limiting you or changing, before the first call is made. For founders and product teams in the US, UK, Saudi Arabia and the UAE.",
  heroCta2: "See what we build",
  strip: ["A plan for every bad day", "One senior owner", "Your accounts, your keys", "No hidden charges"],
  formQ: "Which tools need to connect?",

  def: {
    h2: "You do not control <em>the other side.</em>",
    p: [
      "A third-party API integration connects your product to a service run by someone else: a payment provider, a CRM, a messaging channel, a store platform. Our API integration services build those links, led by a Micro-Founder: a senior engineer you speak to directly.",
      "The call that works on the first day is the easy part. The other company can be slow, go down, limit how often you ask, send the same event twice or change a field. So for every link we write <span class=\"hl\">a plan for the other side’s bad day</span> before the first call is made.",
    ],
    fit: [
      "Your product relies on tools it does not own.",
      "Data has to match across two or more systems.",
      "Staff copy information between tools by hand.",
      "A past integration broke without warning and nobody noticed for days.",
    ],
    notFit: [
      "You are the one publishing an API for others to call (see <a href=\"/services/software-development/backend-api/\">Backend &amp; API Development</a>).",
      "A ready-made connector already does the job and you will not need more (see the no-code answer below).",
      "The system you must connect to is so old it has no way in (see <a href=\"/services/software-development/software-modernization/\">Software Modernization</a>).",
    ],
    stats: [
      ["10 s", "GitHub counts a webhook as failed if your server is down or takes longer than 10 seconds, and it does not redeliver failed ones automatically. Missed events stay missed unless you plan to fetch them.", "GitHub Docs, handling failed webhook deliveries"],
      ["Optional", "The standard 429 “Too Many Requests” response may include a Retry-After header, so the other side is not obliged to tell you how long to wait.", "RFC 6585, section 4"],
      ["A hint", "A Sunset date says when an API is expected to stop answering, but clients should treat it as a hint, not a promise. A Deprecation header became a standard in 2025.", "IETF RFC 8594 and RFC 9745"],
    ],
    note: "These are published standards and one platform’s documentation, shown as examples. Each provider has its own rules, and reading them is the second step of our process. None of the three is a measurement of how often integrations fail. Together they make one point: the other side sets the rules, so the plan has to be yours.",
  },

  build: {
    h2: "Six kinds of <em>connection.</em>",
    p: "Most products need a few of these. Say which tools cause trouble and we start there.",
    items: [
      ["tag", "Payment and billing connections", "Your product connected to the payment or billing service you already use, with failed, repeated and late payment events handled.", null, "Payments"],
      ["handshake", "CRM and sales tools", "Contacts, deals and activity moving both ways between your product and the CRM, with one side clearly the source of truth.", null, "CRM &amp; sales"],
      ["chat", "WhatsApp, email and chat channels", "Messages in and out of your product through the channels your customers use, within each channel’s own rules.", null, "Messaging"],
      ["box", "Store and marketplace platforms", "Orders, stock and customers synced with the platforms you sell on, so two systems never disagree about what is in stock.", null, "Stores"],
      ["refresh", "Webhooks and two-way sync", "Events received safely, in any order and more than once, and data kept in step in both directions.", null, "Sync"],
      ["chart", "Accounting and operations links", "Finance, delivery and reporting tools connected, so staff stop copying information from one screen to another.", null, "Back office"],
    ],
    note: "Publishing your own API? <a href=\"/services/software-development/backend-api/\">Backend &amp; API Development</a>. Systems with no way in? <a href=\"/services/software-development/software-modernization/\">Software Modernization</a>. Screens for the data once it arrives? <a href=\"/services/software-development/frontend/\">Frontend Development</a>.",
    cta: "List the tools your product depends on. <span>We will mark where each could fail.</span>",
  },

  uses: {
    h2: "Where a broken link <em>costs most.</em>",
    p: "Healthcare and fintech first, where two systems that disagree can mean a wrong record or a wrong balance.",
    items: [
      ["assets/img/work-emr.jpg", "Healthcare &amp; healthtech", "Records that must match", "Booking, records and messaging tools that need to agree about the same person. We decide which system is the source of truth, within whatever rules your compliance team sets."],
      ["assets/img/out-accounting.jpg", "Fintech &amp; financial services", "Both sides agree on the money", "Payment, banking and verification services where your records and the provider’s must reconcile, and a missed event is caught the same day, not at month end."],
      ["assets/img/industries/logistics.jpg", "Marketplaces &amp; e-commerce", "Stock, orders and messages in step", "Store platforms, couriers and customer channels that all hold part of the truth about an order, linked so a change in one reaches the others."],
      ["assets/img/industries/saas.jpg", "SaaS &amp; B2B tools", "Fewer copy-and-paste jobs", "CRM, billing, support and reporting tools tied to your product, so a customer’s status is the same wherever your team looks."],
    ],
  },

  how: {
    h2: "Five steps, <em>one bad day each.</em>",
    p: "Connections listed, the other side’s rules read, the plan written, the bad day rehearsed and the change watched.",
    lead: {
      h3: "The engineer who plans for the other side’s outage.",
      p: "A senior Micro-Founder owns every connection. They read the provider’s documentation like a contract, because for your product it is one. Before work starts, they ask you five questions.",
      qs: [
        ["Who are your users?", "Staff and customers who see the data that arrives, and what they do with it."],
        ["What problem are you solving?", "The manual job or the mismatch each connection removes."],
        ["How will success be measured?", "Records that match, hours of copying saved, time to notice a failure."],
        ["What should be built now?", "The two or three connections on the main path."],
        ["What can wait?", "Extra tools, rare cases and nice-to-have fields, held on a list."],
      ],
    },
    steps: [
      ["List every connection", "Before any code", "We list each tool you rely on, which way data moves, which side holds the truth and whose account and keys are used.", "Connection list"],
      ["Read the other side’s rules", "Before any code", "We read each provider’s limits, retry behaviour, webhook rules, version policy and any announced end dates, and write down what each will and will not promise.", "Provider rules summary"],
      ["Write the connection sheet", "First build", "For each link: what we send, what we expect back, and what we do when the other side is slow, down, limiting us, repeating itself or has changed a field.", "Connection sheet"],
      ["Build it, then rehearse the bad day", "Before launch", "We build with a queue between you and them, then switch the other side off, slow it down, send repeated and late events, and change a field. We compare each outcome with the sheet.", "Bad-day test report"],
      ["Watch for change", "After launch", "We alert you when calls fail, when data stops arriving and when a provider announces a change. Then we say what needs updating, and by when.", "Change alerts and log"],
    ],
  },

  get: {
    h2: "Six things that <em>outlast the project.</em>",
    p: "Each item helps whoever maintains the connections next, whether that is us or you.",
    items: [
      ["A connection list", "Every tool linked, the direction of data, the source of truth and the owner of each account."],
      ["A provider rules summary", "What each provider allows, limits and has announced, with links to the sources."],
      ["A connection sheet", "For each link, what we send, what we expect and what happens on the bad days."],
      ["The working connections", "Built with a queue and a log, and running in your own accounts."],
      ["A bad-day test report", "What happened when each provider was switched off, slowed down, repeated or changed."],
      ["Alerts and a change log", "A message when a link fails or a provider announces a change, and a record of what we did about it."],
    ],
  },

  tech: {
    h2: "Tools that keep <em>a connection running.</em>",
    p: "Ordinary, well-known tools, so a new developer can read what we leave behind.",
    groups: [
      ["Server side", ["Python (FastAPI, Django)", "Node.js", "NestJS", "Express.js"]],
      ["Data", ["PostgreSQL", "MySQL", "MongoDB", "Redis", "Supabase"]],
      ["Long-running work", ["Temporal"]],
      ["Hosting", ["AWS", "Google Cloud", "Azure", "Docker", "Kubernetes"]],
    ],
  },

  work: {
    h2: "Three products built on <em>other people’s systems.</em>",
    p: "Each depends on tools its team does not run.",
    items: [
      ["Many channels, one conversation", "Chats from several apps, one thread", "Revora brings WhatsApp, Instagram, email and web chat together for online shops, linked to store platforms such as Shopify, Salla and Zid. We rebuilt the layer under it so bursts are grouped and duplicates are blocked.", "Revora"],
      ["The CRM is the source", "Donor history, kept in step", "Gratefully AI works from a nonprofit’s donor history held in its CRM. We fixed the sync and data layer first, then built drafting that a person approves.", "Gratefully AI"],
      ["Actions that pass a check", "Requests handled, with checks first", "PuppyPad’s customers email about refunds, cancellations and returns. AI handles them, and each action passes safety checks first, with a dashboard where the team can monitor it.", "PuppyPad"],
    ],
  },

  banner: {
    img: "assets/img/pages/cta-handshake.jpg",
    h2: "Send us your list of tools. <em>We will mark where each could fail.</em>",
    p: "Share the tools your product relies on, or the ones you wish it talked to. You get a first connection list, with the risky links marked.",
  },

  more: {
    label: "More from Software Development",
    h2: "If the connections are not the issue, <em>it may be one of these.</em>",
    p: "Check what is actually broken.",
    items: [
      ["blocks", "Custom Software Development", "Pick this if the missing piece is a whole system, not a link between systems.", "/services/custom-software-development/"],
      ["rocket", "MVP Development", "Pick this if you want a first version before you connect everything.", "/services/mvp-development/"],
      ["layers", "SaaS Product Development", "Pick this if you are building one product for many customers, each on their own plan.", "/services/saas-development/"],
      ["browser", "Web Application Development", "Pick this if you need screens and logic built together, with the links added later.", "/services/software-development/web-application-development/"],
      ["screen", "Frontend Development", "Pick this if the data arrives fine and the screens that show it confuse people.", "/services/software-development/frontend/"],
      ["server", "Backend & API Development", "Pick this if others need to call your system, not the other way round.", "/services/software-development/backend-api/"],
      ["refresh", "Software Modernization", "Pick this if the system you need to connect to is too old to link safely.", "/services/software-development/software-modernization/"],
    ],
    dark: { h3: "Software Development", p: "All eight software services, side by side.", href: "/services/software-development/" },
    note: "Want this skill on your own staff? A Micro-Founder can join them. <a href=\"/hire-micro-founders/\">Hire Micro-Founders →</a>",
  },

  faq: {
    h2: "Questions before you <em>connect your tools.</em>",
    items: [
      ["What are API integration services?", "API integration services connect your product to other software through that software’s API, so data and actions pass between them without manual work. They cover the build, the handling of failures and limits, and the monitoring that tells you when a link breaks. Here, a senior Micro-Founder owns each connection and writes a plan for the other side’s bad day before the first call."],
      ["What is a third-party API integration, and what are some examples?", "A third-party API integration links your product to a service you do not run. Typical examples are sending a customer’s order to a store platform, syncing contacts with a CRM, receiving payment events from a billing provider, or sending a message through WhatsApp. The word “third-party” matters because the other side sets its own limits, versions and outages."],
      ["How much do API integrations cost?", "Price depends on how many tools are involved, how well each provider documents its API, how much data moves and in which directions, and how many bad days the connection must survive. We give a figure after the connection list and provider rules are written, for the first release, with assumptions beside it. No hidden charges."],
      ["What happens when the other company changes or retires its API?", "We find out early and fix it on a known date. Providers can mark an API as deprecated and announce an end date, though standards treat that date as a hint, so we read each provider’s notices, set alerts and keep the integration in a separate layer that is quick to change. You get a log of what changed and what we did about it."],
      ["How do you handle rate limits and events that arrive twice or late?", "We queue outgoing calls so we stay inside the provider’s limits, and wait and retry when it says slow down. Incoming events are recorded and checked, so a repeat is ignored and a missed one can be fetched again. Where a provider will not resend a failed event, as some do not, we add a scheduled check that looks for gaps."],
      ["Should we use a no-code tool or build a custom integration?", "Use a ready-made connector when one already does the job, the volume is small and a failure would be minor. Build custom when the link carries money, customer records or a main process, when you need exact rules about which side wins, or when volume or limits make a connector awkward. We will tell you honestly which side of that line you are on."],
      ["Who owns the accounts and keys for the connections?", "You do. Accounts are opened in your company’s name and keys are kept in a secrets store that you control, so a connection does not depend on us staying. We give you access and a handover pack describing every link."],
    ],
  },

  book: {
    h2: "Show us your tools. <em>Leave with the risky links marked.</em>",
    p: "Ayesha Maryam, our Chief Revenue Officer, takes 30 minutes to go through the tools your product depends on: which cause trouble, which break and which nobody watches. You leave knowing which links are risky and where to start.",
    steps: [
      ["Show us the tools.", "A list, a diagram or the logins you wish were connected."],
      ["We work through the five questions.", "Users, problem, success, what now, what can wait."],
      ["You get a free architecture design.", "A written plan, with a first connection list."],
    ],
  },
};
