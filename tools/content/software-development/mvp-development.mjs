// MVP Development · copy from "MVP Development Page" (Google Drive)
export default {
  slug: "mvp-development",
  name: "MVP Development",
  parentName: "Software Development",
  title: "MVP Development Services",
  desc: "MVP development services: the smallest version of your product that real people can use, plus the test that tells you what to do next. Question and pass mark written before any code.",
  image: "assets/img/svc-mvp-development.jpg",
  heroTitle: "MVP development services that start with <em>the question you need answered</em>",
  lead: "We build the smallest version of your product that real people can use, plus the test that tells you what to do next. A Micro-Founder writes the question and the pass mark before any code, and cuts whatever does not help answer it. For founders and product teams in the US, UK, Saudi Arabia and the UAE.",
  heroCta2: "See what we build",
  strip: ["One question, written down", "Pass mark set before the build", "Cut list agreed", "No hidden charges"],
  formQ: "What do you need to find out about your idea?",

  def: {
    h2: "An MVP is a question <em>you can afford to get answered.</em>",
    p: [
      "MVP stands for minimum viable product: the smallest working version of a product that real people can use. Our MVP development services are run by Micro-Founders, senior engineers who have taken products from idea to launch, and you speak to them directly.",
      "Most MVPs fail by being a small copy of the finished product, so nobody learns anything. Before code, we write down three things: <span class=\"hl\">the question, the pass mark and the cut list</span>. The question is what you must find out. The pass mark is the number that says go, change or stop, set before launch. The cut list holds everything that does not help answer the question.",
    ],
    fit: [
      "You have an idea and need to know if people will use it or pay for it.",
      "You can reach the people it is meant for.",
      "Time or money means you cannot build everything.",
      "You are ready to act on the result, including a no.",
    ],
    notFit: [
      "A ready-made tool already answers your question. Use it, and we will say so.",
      "A clickable mock-up would answer it. That costs less than building.",
      "The need is proven and you want the full product (see <a href=\"/services/custom-software-development/\">Custom Software Development</a> or <a href=\"/services/saas-development/\">SaaS Product Development</a>).",
    ],
    stats: [
      ["35%", "of 111 failed startups’ post-mortems named no market need as a reason, second only to running out of cash (38%).", "CB Insights, The Top 12 Reasons Startups Fail, 2021"],
      ["80%", "of features in the average software product are rarely or never used, in an analysis of 615 products.", "Pendo, 2019 Feature Adoption Report"],
      ["Learning", "Eric Ries, who popularised the term, defined the MVP by what it teaches you about customers for the least effort, not by how small it is.", "Lean Startup Co., What is an MVP?"],
    ],
    note: "The CB Insights figure counts reasons founders gave, and one company can give several; its 2026 study of 431 shutdowns puts running out of capital first. Pendo is a software vendor and counted features its own customers tagged, over three months, so it says nothing about MVPs as such. We use them for one point: building more is not the same as learning more.",
  },

  build: {
    h2: "Six kinds of <em>first version.</em>",
    p: "Each one answers a different question. Start with the one nearest yours, and we will shape it from there.",
    items: [
      ["rocket", "A first version of a new product", "The one path through your idea that answers the question, working for real users and built so the part that works can be kept.", null, "New product"],
      ["spark", "A big feature, tried small", "A new feature built for a few users inside a product you already run, before you commit the whole team to it.", null, "New feature"],
      ["people", "An internal tool, tried by one team", "A first version for a single team to use for a few weeks, so the company learns what it needs before it funds the rest.", null, "Internal tool"],
      ["handshake", "A marketplace, one side first", "Supply or demand, not both at once. We build what one side needs to show that the other will come.", null, "Two sides"],
      ["ai", "An AI feature in its simplest useful form", "A first version that shows whether the output is good enough on your own real cases, before anything is built around it.", null, "AI"],
      ["refresh", "A quick prototype made solid", "You built something fast, or with a no-code tool, and it worked. We keep what worked and rebuild the weak parts so real users can rely on it.", null, "Rebuild"],
    ],
    note: "Sure people will buy and want plans and billing? <a href=\"/services/saas-development/\">SaaS Product Development</a>. Fixing old code? <a href=\"/services/software-development/software-modernization/\">Software Modernization</a>. Need only a mock-up? Tell us and we will say so.",
    cta: "Not sure what to cut? Tell us <span>the idea and who it is for</span>.",
  },

  uses: {
    h2: "Where the first version <em>needs the most care.</em>",
    p: "Healthcare and fintech lead, because an unfinished version does the most harm there.",
    items: [
      ["assets/img/work-emr.jpg", "Healthcare &amp; healthtech", "A first version staff can try safely", "We keep the first version small enough to agree with your compliance team before real patient information is involved, and let a few staff try it before anyone else."],
      ["assets/img/out-accounting.jpg", "Fintech &amp; financial services", "One money flow, done properly", "In finance, a narrow version that is right beats a wide one that is nearly right. We pick one flow and make its numbers and records correct."],
      ["assets/img/industries/ecommerce.jpg", "Marketplaces &amp; e-commerce", "Prove one side before building both", "Sellers with no buyers, or the reverse, tells you nothing. We build for whichever side is harder to win, and handle the other by hand until it earns its own build."],
      ["assets/img/services/ai-team-screen.jpg", "AI &amp; data products", "Does it hold up on your real cases?", "Before we build a product around a model’s output, we test it on a sample of your own cases and write down how often it is good enough."],
    ],
  },

  how: {
    h2: "Five steps, <em>one question.</em>",
    p: "Every step either helps answer the question or waits. That is how a first version stays small enough to finish.",
    lead: {
      h3: "The engineer who will tell you what not to build.",
      p: "One senior engineer leads your first version: a Micro-Founder who has taken products from idea to launch. Before writing code, they go through five questions with you.",
      qs: [
        ["Who are your users?", "The first few people, by name if you can, who will use it and tell you the truth."],
        ["What problem are you solving?", "The one problem the first version has to solve."],
        ["How will success be measured?", "The pass mark: a number, agreed before the build."],
        ["What should be built now?", "The smallest path that can reach the pass mark."],
        ["What can wait?", "Everything else, on a list you will look at after the result."],
      ],
    },
    steps: [
      ["Write the question and the pass mark", "Before any code", "What must you learn? What result means go, what means change, what means stop? We write it on one page, with a number in it, so nobody can argue about the result later.", "Question sheet"],
      ["Make the cut list", "Before any code", "Everything on your wish list gets one test: does it help answer the question? If not, it waits for the result. Most of the list waits, and that is the point.", "Cut list"],
      ["Build the one path", "First build", "We build the smallest working path, using real data and real logins, and set it up so the part that works can be kept and built on rather than thrown away.", "Working first version"],
      ["Put it in front of real people", "Launch", "We agree who tries it, set up simple measures before they start, and watch what they do as well as what they say.", "Test plan and measures"],
      ["Read the result and decide", "After the test", "We set what happened against the pass mark and write it in plain words. Then you choose: keep going, change direction, or stop. The next steps are written down either way.", "Result note and next steps"],
    ],
  },

  get: {
    h2: "Six things, <em>ending with a decision.</em>",
    p: "You get working software and the paperwork that explains what it showed. The last item is the one that matters.",
    items: [
      ["A question sheet", "One page: what you need to learn, and the number that means go, change or stop."],
      ["A cut list", "What is in the first version, and what waits for the result, with the reason for each."],
      ["A working first version", "The one path, live, for real users, on real data."],
      ["A test plan with measures", "Who tries it, what we count, and when we look."],
      ["A result note", "What happened, set against the pass mark, in plain words."],
      ["Next steps", "Keep going, change direction or stop, with a written list of what to build next if you continue."],
    ],
  },

  tech: {
    h2: "Tools chosen to be <em>quick to change.</em>",
    p: "The first version will change after the first users touch it, so we pick tools that make change cheap.",
    groups: [
      ["Screens", ["React", "Next.js", "TypeScript", "Tailwind CSS"]],
      ["Server side", ["Python (FastAPI, Django)", "Node.js", "NestJS", "Express.js"]],
      ["Data", ["PostgreSQL", "MySQL", "MongoDB", "Redis", "Supabase"]],
      ["Hosting and delivery", ["Vercel", "AWS", "Google Cloud", "Azure", "Docker", "Kubernetes"]],
      ["Phone apps, if the question needs one", ["React Native", "Flutter"]],
    ],
  },

  work: {
    h2: "Three times, <em>what came first mattered.</em>",
    p: "Not a long list yet. Each case shows how we decide what goes first.",
    items: [
      ["Refined after real use", "Answers from a company’s own data", "Lemmata builds assistants that answer a leader’s questions from the company’s own figures. Each one is set up around that client’s rules, then adjusted once the client has used it.", "Lemmata"],
      ["First thing first", "Fix the data before the feature", "Gratefully AI is for fundraising teams, and its donor records sit in a CRM. We made the copy of that data reliable first, and only then built the step that drafts outreach, which a person signs off.", "Gratefully AI"],
      ["Decide the test first", "Plan how it will be checked", "Bloomstack’s ERP software is a large job. Before building, we planned how it would be tested, released and watched, so each part could be checked as it was built.", "Bloomstack"],
    ],
  },

  banner: {
    img: "assets/img/pages/cta-whiteboard.jpg",
    h2: "Tell us the idea. <em>We will help you write the question.</em>",
    p: "Describe the idea and who it is for. You receive a first question sheet and a first cut list, so you can see how small the first version could be.",
  },

  more: {
    label: "More from Software Development",
    h2: "If you already know it works, <em>one of these may be a better start.</em>",
    p: "A quick test.",
    items: [
      ["blocks", "Custom Software Development", "Pick this if the need is proven and the job is a full build for your business.", "/services/custom-software-development/"],
      ["layers", "SaaS Product Development", "Pick this if you know you will sell it to many customers and need plans and billing.", "/services/saas-development/"],
      ["browser", "Web Application Development", "Pick this if the idea is settled and people will log in to use it.", "/services/software-development/web-application-development/"],
      ["screen", "Frontend Development", "Pick this if you have a first version that works and its screens need work.", "/services/software-development/frontend/"],
      ["server", "Backend & API Development", "Pick this if the first version works but slows down as more people use it.", "/services/software-development/backend-api/"],
      ["plug", "Third-Party API Integrations", "Pick this if the idea is mostly a connection between tools you already use.", "/services/software-development/api-integrations/"],
      ["refresh", "Software Modernization", "Pick this if a first version was built fast and now has to be made solid in steps.", "/services/software-development/software-modernization/"],
    ],
    dark: { h3: "Software Development", p: "All eight software services, side by side.", href: "/services/software-development/" },
    note: "Want this skill on your own staff? A Micro-Founder can join them. <a href=\"/hire-micro-founders/\">Hire Micro-Founders →</a>",
  },

  faq: {
    h2: "Questions before you build <em>a first version.</em>",
    items: [
      ["What does MVP stand for, and what is MVP development?", "MVP stands for minimum viable product: the smallest working version of a product that real people can use, so you learn whether it is worth building more. MVP development services build that version and the test around it. MVP development for startups works well when it starts with the question you need answered, not a feature list, and that is where we start as an MVP development company."],
      ["Prototype vs MVP: what is the difference?", "A prototype shows how something might work, and is usually a mock-up people click through. An MVP is working software that real people use for real tasks. A prototype answers “does this make sense?” An MVP answers “will people actually use it?” Some ideas need a prototype first, and some need neither, which we will say."],
      ["What is an MVP in SaaS?", "In SaaS, an MVP is usually a single customer type, a single plan and a single payment route, enough to see whether people sign up and stay. Teams, extra plans and usage billing come after. Once the result is good, <a href=\"/services/saas-development/\">SaaS Product Development</a> covers the next stage."],
      ["How much does MVP development cost?", "Cost depends more on what is cut than on the idea. Four things move it: how many kinds of user, what must be real and what can be done by hand behind the scenes, which other systems it must talk to, and how tightly the data is regulated. Published ranges vary widely, so we quote only after the cut list is agreed, for that first version, with the assumptions listed. There are no hidden charges."],
      ["How long does MVP development take?", "It follows the cut list. A short list takes less time than a long one, so we give a date only after the list is agreed, and only a date we stand behind."],
      ["How do I choose an MVP development company?", "Ask four things: what question will the MVP answer, who decides what is cut, who builds it and can you talk to them, and what do you own at the end. A company that cannot answer the first will build a small copy of a big product. We answer all four on the first call."],
      ["What happens after the MVP?", "You decide: keep going, change direction or stop. We set what happened against the pass mark and write it in plain words. If the answer is no, you found out at the lowest cost it could be found. If yes, the working version is the base for the next release."],
    ],
  },

  book: {
    h2: "Tell us the idea. <em>Leave with a question to test.</em>",
    p: "Ayesha Maryam, our Chief Revenue Officer, takes half an hour to go through the idea, who it is for and what you need to learn. You leave with a first question and a sense of what to cut.",
    steps: [
      ["Tell us the idea.", "What it is, and who it is for."],
      ["We work through the five questions.", "Users, problem, success, what now, what can wait."],
      ["You get a free architecture design.", "A written plan, with a first question sheet and cut list."],
    ],
  },
};
