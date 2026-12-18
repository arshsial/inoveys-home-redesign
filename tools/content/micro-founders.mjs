// Hire Micro-Founders · copy from "Service 4- Hire Micro-Founders" (Google Drive)
export default {
  file: "micro-founders.html",
  url: "/hire-micro-founders/",
  slug: "hire-micro-founders",
  name: "Hire Micro-Founders",
  eyebrow: "Hire Micro-Founders",
  crumbs: "<span>Hire Micro-Founders</span>",
  title: "Hire Dedicated Developers",
  desc: "Hire dedicated developers who build their own products. A Micro-Founder leads your product the way they lead their own, one project at a time, and Inoveys answers for the work.",
  image: "assets/img/svc-embedded-micro-founders.jpg",
  heroTitle: "Hire dedicated developers <em>who build their own products</em>",
  lead: "A Micro-Founder is an experienced builder who runs their own products and leads yours the same way, one project at a time. You deal with them directly, and Inoveys answers for the work. For founders and product teams in the US, UK, Saudi Arabia and the UAE who want an owner, not a seat filled.",
  heroCta2: "See what you can hire one for",
  strip: ["A named person", "Direct access", "One project at a time", "No hidden charges"],
  formQ: "What do you need built, and who is on your team today?",

  def: {
    h2: "Hire the person who would build it <em>if it were theirs.</em>",
    p: [
      "Hiring dedicated developers usually means getting people to direct. You write the tasks, they do them, and the outcome stays with you alone. A Micro-Founder works the other way round. They build their own products, so when they lead yours they decide what gets built first, what is left out for now, and why.",
      "You talk to them directly, with no account manager between you, and each one carries a single project at a time. The team around them is sized to your product, and Inoveys answers for what is delivered. <span class=\"hl\">You are not borrowing hands. You are getting an owner.</span>",
    ],
    fit: [
      "The product still has open questions, and someone has to answer them.",
      "Your last hire did what the ticket said and missed the point.",
      "You have a team, and one product area or one hard piece needs a single owner.",
      "You want one person to call who can make the decision.",
    ],
    notFit: [
      "Your brief is fixed and you only need more hands. A freelancer or a staffing agency may serve you better.",
      "You want to direct each engineer yourself, task by task.",
      "You are building a permanent in-house team. We can sit beside it, not replace it.",
    ],
    stats: [
      ["15 paths", "Six people have 15 lines of communication between them, and every extra person adds more than the last. This is the idea behind Brooks’s law: adding people to a late software project can make it later.", "Fred Brooks, The Mythical Man-Month (1975)"],
      ["Lost minutes", "Psychologists who timed people switching between tasks found a cost each time, larger for complex or unfamiliar work.", "American Psychological Association, on research by Rubinstein, Meyer and Evans (2001)"],
      ["One in three", "In a 2013 Project Management Institute survey, ineffective communication was the main reason for project failure one third of the time.", "PMI, Pulse of the Profession, 2013"],
    ],
    note: "Brooks himself called his law an oversimplification, the task-switching studies used simple tasks, and the PMI survey is from 2013. Read them as prompts for questions, not as proof. They do point one way: fewer people, fewer hand-offs and fewer projects per person.",
  },

  build: {
    label: "What you can hire one for",
    h2: "Six kinds of work <em>a Micro-Founder can lead.</em>",
    p: "Start with the problem. We look for the person to match it.",
    items: [
      ["agent", "An AI product or agent", "Someone who decides where AI earns its place in your product, builds it, and watches it run.", "/services/ai-development/", "AI"],
      ["layers", "A product with many customers", "Someone who carries a product from first sign-up through billing and the customers who come after.", "/services/saas-development/", "SaaS"],
      ["rocket", "The smallest true version of an idea", "Someone who finds what must exist to test the idea, builds only that, and says what waits.", "/services/mvp-development/", "First version"],
      ["refresh", "A product that has to keep running while it changes", "Someone who takes over something already in use and moves it forward without stopping it.", "/services/software-development/software-modernization/", "Existing product"],
      ["blocks", "The spreadsheet your team depends on", "Someone who turns a fragile workaround into a tool the whole team can trust.", "/services/custom-software-development/", "Internal tool"],
      ["people", "A seat inside your own team", "Someone who sits in your daily meetings and owns one outcome beside your engineers. We call this Embed a Micro-Founder.", "/services/", "In your team"],
    ],
    note: "Not on the list? Tell us the problem. We match the person to it, not the other way round.",
    cta: "Tell us what you need built. <span>We will say whether you need a Micro-Founder, or something simpler.</span>",
  },

  compare: {
    h2: "Three ways to add AI engineers. <em>One question tells them apart.</em>",
    p: "Who answers when it goes wrong?",
    head: ["The question", "Staff augmentation", "A dedicated development team from a vendor", "A Micro-Founder through Inoveys"],
    rows: [
      ["Who directs the daily work", "You do.", "The vendor’s project manager runs the team. You set the priorities.", "Your Micro-Founder, working with you. You talk to them directly."],
      ["Who decides what gets built", "You, and your own lead.", "You set the roadmap. The vendor’s lead owns the workstream.", "Decided with you first, through five questions. Then your Micro-Founder owns it."],
      ["Who answers for the result", "You.", "The vendor, for its part of the work.", "Your Micro-Founder, with Inoveys accountable for the quality of the work."],
      ["Who you talk to", "The engineer.", "Usually the project manager first.", "The person building it. No account manager in between."],
      ["What happens after launch", "Set by the contract.", "Set by the contract.", "We stay invested after launch."],
    ],
    note: "Staff augmentation is the right call when you already have a strong lead and a clear backlog and need more hands. A dedicated development team fits when you want a full team to own a product over the long term. A Micro-Founder fits when the product still needs deciding and you want one person to answer for it. Firms use these names loosely, so we describe how several guides draw the lines.",
  },

  uses: {
    h2: "Where a wrong call <em>is expensive to undo.</em>",
    p: "Healthcare and fintech lead the list, because an early question saves the most there.",
    items: [
      ["assets/img/work-emr.jpg", "Healthcare &amp; healthtech", "Who is allowed to see this?", "Patient data, clinical workflows and the questions that come before the first screen: who may see a record, and what is written down when they do."],
      ["assets/img/out-accounting.jpg", "Fintech &amp; financial services", "A money path with one owner", "Payments, accounts and checks where a duplicate or a silent failure costs real money, and one person has the whole path in their head."],
      ["assets/img/industries/ecommerce.jpg", "Marketplaces &amp; e-commerce", "Two sides, many edge cases", "Buyers, sellers, refunds and returns, where the hard part is the odd case nobody wrote down."],
      ["assets/img/industries/saas.jpg", "SaaS &amp; B2B tools", "Promises made to many customers", "Products where each customer was told something, and one owner has to remember which promises are still open."],
    ],
  },

  how: {
    label: "How it works",
    h2: "Five steps, <em>from your problem to a person.</em>",
    p: "We match a person to a problem, not a vacancy.",
    lead: {
      label: "How we match",
      h3: "We start with the problem, not the job title.",
      p: "Most hiring begins with a role: a senior backend developer, a machine learning engineer. We begin with what you are trying to do, then look for a builder who has faced something like it. Before anyone is suggested, we go through five questions with you.",
      qs: [
        ["Who are your users?", "So your Micro-Founder knows whose trust they are earning."],
        ["What problem are you solving?", "So we match on the problem, not on a list of frameworks."],
        ["How will success be measured?", "Settled before work starts, so nobody argues about it later."],
        ["What should be built now?", "The smallest true version that tests the real idea."],
        ["What can wait?", "Said out loud, so it stops creeping back in."],
      ],
    },
    steps: [
      ["Tell us the problem", "Before we match", "Use the form, or book 30 minutes with Ayesha. Tell us what you want built, the people it is for and how your team works today.", "Your problem, in your words"],
      ["Answer the five questions", "Before we match", "We work through them together and put the answers on paper. If the problem is still unclear, we say so, and we may suggest something simpler than a hire.", "Five answers on paper"],
      ["Meet the person we recommend", "The match", "We recommend a Micro-Founder for your problem, with a short note on why. You also get the free architecture design.", "A named Micro-Founder"],
      ["Work with them directly", "First weeks", "Your Micro-Founder leads. Your questions go to them, not to a layer. Updates are open and regular, with no black-box phases.", "A direct line"],
      ["Stay on after it is live", "After launch", "We stay invested once the product is out, because that is when its real life starts.", "After launch"],
    ],
  },

  get: {
    label: "What you get, and how to check it",
    link: "How we work",
    h2: "Every firm says this. <em>Here is how to test it, ours included.</em>",
    p: "Six things we promise, each with the question that shows whether a firm means it.",
    items: [
      ["A named person", "You know who is building your product, and they know it well.", "Ask: who exactly will write the code, and what have they built before?"],
      ["A direct line", "Your questions reach the person who can answer them.", "Ask: if I message at a bad moment, does the builder reply, or a manager?"],
      ["Senior people only", "The people who pitch you are the people who build with you.", "Ask: will the person I meet today be the one working on it?"],
      ["One project at a time", "Your Micro-Founder gives your project their full attention.", "Ask: how many other projects will this person carry beside mine?"],
      ["Open updates, no hidden charges", "You see progress without asking, and we treat your budget as ours to protect.", "Ask: what could make the bill differ from the quote, and who tells me first?"],
      ["A hand on it after launch", "We stay once it is live, because a product’s real life starts there.", "Ask: who fixes the first real problem after launch, and is that in the price?"],
    ],
  },

  tech: {
    h2: "The tools follow your problem, <em>not their habits.</em>",
    p: "Your Micro-Founder picks what fits your product and your team.",
    groups: [
      ["Back end", ["Python (FastAPI, Django)", "Node.js", "NestJS", "Express.js", "Temporal", "LiveKit"]],
      ["Front end and mobile", ["React", "Next.js", "TypeScript", "Tailwind CSS", "React Native", "Flutter"]],
      ["Data", ["PostgreSQL", "MySQL", "MongoDB", "Redis", "Supabase"]],
      ["Cloud and delivery", ["AWS", "Google Cloud", "Azure", "Docker", "Kubernetes", "Vercel"]],
      ["AI", ["OpenAI", "Claude", "LangChain", "LangGraph", "MCP", "RAG", "Vector databases", "PyTorch"]],
    ],
  },

  work: {
    h2: "Three projects, <em>and the role behind each.</em>",
    p: "Not testimonials. What the lead person actually did.",
    items: [
      ["Between the owner and the code", "One engineer, from the request to production", "At PuppyPad, one lead engineer works with the business owner and the support team, reviews and approves each change before it goes live, and watches the system in production.", "PuppyPad"],
      ["From data to a working agent", "One engineer, the whole path", "At Lemmata, one lead engineer connects each client’s data, writes the business rules, builds the agent, deploys and monitors it on Google Cloud, and sits with the client through testing and feedback.", "Lemmata"],
      ["Owns the release", "One engineer, and the way back", "At InfosecAgent, one lead engineer reviews the team’s code, tests across user roles, takes each release live with a backup and a way back, and stays in regular contact with the product owner about priorities.", "InfosecAgent"],
    ],
  },

  banner: {
    img: "assets/img/pages/tech-team-office.jpg",
    h2: "Tell us what you need built. <em>We will tell you who should build it.</em>",
    p: "Describe the problem and the team you have today. You get a straight answer on whether a Micro-Founder is the right hire, and a free architecture design to start from.",
  },

  more: {
    label: "More from Inoveys",
    h2: "If hiring is not the question yet, <em>start here.</em>",
    p: "Choose by what you want to know first.",
    items: [
      ["layers", "Services", "Pick this if you know the problem and want to see how we build.", "/services/"],
      ["compass", "How we work", "Pick this if you want to read the five questions first.", "/methodology/"],
      ["chart", "Our Work", "Pick this if you want projects before promises.", "/our-work/"],
      ["people", "The People", "Pick this if you want to know who stands behind the company.", "/the-people/"],
      ["handshake", "Careers", "Pick this if you are a builder and want to be matched to a problem.", "/careers/"],
    ],
    dark: { h3: "All services", p: "Every service, side by side.", href: "/services/" },
  },

  faq: {
    h2: "Questions <em>before you hire.</em>",
    items: [
      ["What is a Micro-Founder, and how is it different from hiring dedicated developers?", "A Micro-Founder is a senior builder who runs products of their own, and who leads yours the way they lead those. When you hire dedicated developers, they usually take tasks from you or from a vendor’s manager. A Micro-Founder decides what to build now and what can wait, works with you directly and owns the outcome, with Inoveys answering for the quality of the work."],
      ["Is this staff augmentation?", "No, though it can look similar from outside. In staff augmentation you direct the engineers and you own the outcome. With a Micro-Founder, the outcome is theirs, and Inoveys is accountable for the quality of the work. How day-to-day direction is shared depends on the model: on Build My Product they lead, and when embedded they work inside your team."],
      ["How do I choose between staff augmentation and a dedicated team partner?", "Ask who will do the work, who answers when it goes wrong, and what happens after launch, then get the answers in writing. Plain answers are a good sign. Vague ones are not. Also ask who owns the code: you should own it from the start, and a firm that keeps it in its own repository unless you ask is a warning. Section 04 above lists more questions to ask."],
      ["How do I vet an offshore development team?", "Ask to speak with the person who will do the work, and ask them to walk you through something they built and why they made each decision. Ask for references you can reach yourself, and check who owns the code and where it lives. If you want to hire offshore developers, expect us to welcome those questions. We are in Lahore, Pakistan, and work with founders in the US, UK, Saudi Arabia and the UAE."],
      ["How much does it cost to hire a Micro-Founder?", "It depends on what you need built and how long it needs a person on it, so we ask before we quote. A figure quoted earlier would be a guess. After the five questions we give you a real number and the assumptions behind it, and there are no hidden charges."],
      ["Can a Micro-Founder join our in-house team?", "Yes. An embedded Micro-Founder joins your daily meetings and workflows and owns one outcome beside your own engineers. We would ask early who on your side makes the final call, because an owner needs someone to decide with. It is not the same as a fractional CTO, who is a part-time technology executive. A Micro-Founder leads and builds one project."],
      ["What if the fit is not right?", "Tell Ayesha straight away, because a poor fit is easier to fix in week two than in month three."],
    ],
  },

  book: {
    h2: "Bring the problem. <em>Leave knowing who should build it.</em>",
    p: "In 30 minutes, Ayesha Maryam, our Chief Revenue Officer, listens to what you want built and how your team works today. She tells you whether a Micro-Founder is the right hire, and what the first step would be.",
    steps: [
      ["Tell us what you want built.", "The product, the team and the date that worries you."],
      ["We go through the five questions.", "Users, problem, success, what now, what can wait."],
      ["You get a free architecture design.", "A written plan, and a recommendation for who should lead it."],
    ],
  },
};
