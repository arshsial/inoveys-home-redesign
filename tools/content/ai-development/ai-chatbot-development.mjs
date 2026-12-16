// AI Chatbot Development · copy from "AI Chatbot Development Page" (Google Drive)
export default {
  slug: "ai-chatbot-development",
  name: "AI Chatbot Development",
  parentName: "AI Development",
  title: "AI Chatbot Development Company & Services",
  desc: "AI chatbot development services for support, sales and internal help, on your website, WhatsApp, Instagram and Messenger, with a clear handover to your team when a person should take over.",
  image: "assets/img/pages/chat-phone.jpg",
  heroTitle: "AI chatbot development company for chats that <em>reach a person when they should</em>",
  lead: "AI chatbot development services for support, sales and internal help, on your website and the messaging apps your customers already use. A Micro-Founder designs when the bot answers, when it passes the chat to your team, and what the team sees when it does. For founders and product teams in the US, UK, Saudi Arabia and the UAE.",
  heroCta2: "See what we build",
  strip: ["Handover rules written first", "The team sees the whole chat", "Tested on real conversations", "No hidden charges"],
  formQ: "What should the chatbot handle?",

  def: {
    h2: "A bot is judged at the moment <em>it gives up.</em>",
    p: [
      "A custom chatbot answers customers or staff in plain language, in the places they already write: your website, WhatsApp, Instagram, Messenger or email. Our AI chatbot development services cover the part that decides whether people trust it. Which questions the bot owns. When it stops and passes the chat to a person. What that person sees when the chat arrives.",
      "Most chatbot projects spend their time on answers. We spend as much on the handover, because a bot is <span class=\"hl\">judged at the moment it gives up</span>: that is where a customer decides whether it helped or got in the way. A chat that reaches a person with its history intact feels like good service. One that restarts at “How can I help?” feels like a wall.",
    ],
    fit: [
      "The same questions arrive again and again, in writing.",
      "Customers already message you on WhatsApp, Instagram or your site.",
      "You have a team that can take over when the bot should not carry on.",
      "You can say which questions the bot may answer alone.",
    ],
    notFit: [
      "Fewer than a handful of questions come in each week. A good help page may be enough.",
      "Callers phone instead of typing. See <a href=\"/services/ai-development/voice-ai-conversational-ai/\">Voice AI &amp; Conversational AI</a>.",
      "The software must complete the task itself, not just talk about it. See <a href=\"/services/ai-agent-development/\">AI Agent Development</a>.",
    ],
    stats: [
      ["64%", "In a Gartner survey of 5,728 customers, 64% said they would prefer companies did not use AI in customer service. The top worry was that it would make a person harder to reach.", "Gartner, July 2024 (survey run December 2023)"],
      ["Liable", "In 2024 a Canadian tribunal held Air Canada responsible for wrong advice its website chatbot gave a customer. The airline had argued the bot was separate from the company.", "Moffatt v. Air Canada, 2024 BCCRT 149"],
      ["Doom loop", "The US consumer finance regulator described chatbots that trap people in repeated unhelpful replies with no way out to a human, and warned that this can lead to law violations and harm.", "CFPB, Chatbots in consumer finance, June 2023"],
    ],
    note: "These describe chatbots built to keep people away from staff. We build the opposite: a bot with a clear way out.",
  },

  build: {
    h2: "Six kinds of chatbot, <em>each with its own way out.</em>",
    p: "Chatbot development is mostly decisions about people, channels and limits. Pick by who is asking.",
    items: [
      ["chat", "Support chat for your site and app", "Answers the common questions from your own help content and order data, and passes the rest to your team with the chat attached."],
      ["phone", "WhatsApp, Instagram and Messenger bots", "The same bot on the apps your customers use, built around each app’s own messaging rules."],
      ["target", "Sales and booking chat", "Asks a few qualifying questions, books the call or the visit, and tells your team who is coming and why."],
      ["people", "Internal help chat", "Staff ask about policies, IT or HR in plain words. It answers from your documents and names the page."],
      ["handshake", "The live-agent inbox", "Where handed-over chats land: full history, the bot’s notes, and a button to give the chat back."],
      ["chart", "Reports on what the bot did", "What it solved, what it passed on and what it got wrong, so each week’s review starts from facts."],
    ],
    note: "A bot that searches a big document library is a <a href=\"/services/rag-knowledge-systems/\">RAG &amp; Knowledge Systems</a> job. One that acts inside your systems is an <a href=\"/services/ai-agent-development/\">AI Agent Development</a> job.",
    cta: "Tell us the five questions people ask most. We will tell you <span>which the bot should own</span>.",
  },

  uses: {
    h2: "Where people write in <em>with something at stake.</em>",
    p: "Healthcare and fintech first, because the cost of a bot that will not let go is highest there.",
    items: [
      ["assets/img/work-emr.jpg", "Healthcare &amp; healthtech", "Opening hours and prep, yes. Symptoms, straight to staff.", "The bot handles bookings, directions and preparation instructions. Anything that sounds clinical goes to a person fast, with the chat attached. Your clinical team decides where that line sits; we build the route."],
      ["assets/img/out-accounting.jpg", "Fintech &amp; financial services", "A route to a person for disputes and complaints", "US regulators have warned about bank chatbots that block access to a human. We build the exit first: someone disputing a charge or complaining reaches your team, chat attached. How much is enough is a call for your own compliance people."],
      ["assets/img/svc-saas-products.jpg", "E-commerce &amp; retail", "Where is my order, in the app they already use", "Order status, returns and sizing questions answered on WhatsApp, Instagram and your store chat. Refunds and exceptions go to your team."],
      ["assets/img/industries/saas.jpg", "SaaS &amp; B2B services", "First-line support that hands over with context", "The bot answers from your docs and known issues. When it cannot, it passes your support team the customer, the plan, what was tried and what was said."],
    ],
  },

  how: {
    h2: "Design the handover first. <em>Then the answers.</em>",
    p: "Knowing when to stop is the hardest part to retrofit. So it comes first.",
    lead: {
      h3: "The engineer who has built the handover.",
      p: "Chat bots break in small, human ways: messages arriving in a burst, a reply sent twice, a customer repeating themselves to a new agent. We have fixed these on a live conversational commerce product. The person who did it leads your build and is the one you call when a chat goes wrong. They begin with five questions.",
      qs: [
        ["Who are your users?", "Customers, prospects or staff, and where do they write today?"],
        ["What problem are you solving?", "Slow replies, repeat questions, missed leads or no night cover?"],
        ["How will success be measured?", "Chats solved without a person, chats handed over well, and complaints."],
        ["What should be built now?", "One channel, the top questions and one clear handover."],
        ["What can wait?", "Extra channels, languages and sales flows, until the first bot behaves."],
      ],
    },
    steps: [
      ["Choose what it owns", "Before any code", "We read real chats and pick the questions the bot may answer alone, and the ones it must not.", "Question list"],
      ["Write the handover rules", "Before any code", "When it stops, who gets the chat, how fast, and what they see on arrival.", "Handover rules"],
      ["Connect the channel and the knowledge", "First build", "We link one channel, your help content and the agent inbox, so a chat moves along without breaks.", "Working bot in one channel"],
      ["Rehearse on real chats", "Before launch", "We replay past conversations and awkward cases, and check each handover lands with the right person.", "Rehearsal results"],
      ["Review the handovers weekly", "After launch", "We read what it passed on and what it got wrong, then tighten the rules.", "Live bot and weekly review"],
    ],
  },

  get: {
    h2: "A bot your team <em>can live with.</em>",
    p: "What lands on your desk, written so your support lead can read it.",
    link: "See our method",
    items: [
      ["A list of what it owns", "The questions the bot answers alone, and the ones it passes on."],
      ["Written handover rules", "When it stops, who takes over, how fast, and what they see."],
      ["One live channel", "The bot working in the channel you chose, connected to your help content."],
      ["A rehearsal pack", "Real and awkward chats we replay after every change."],
      ["The agent inbox", "Handed-over chats with history, notes and a way to give the chat back."],
      ["A weekly report", "What it solved, what it passed on, what it got wrong and what we changed."],
    ],
  },

  tech: {
    h2: "What our chatbots <em>run on.</em>",
    p: "Tools follow the channel and the chat volume, not the other way round.",
    groups: [
      ["Models", ["OpenAI", "Claude"]],
      ["Conversation and knowledge", ["LangChain", "LangGraph", "RAG", "Vector databases"]],
      ["Data stores and state", ["PostgreSQL", "MongoDB", "Redis", "Supabase"]],
      ["Backend and cloud", ["Python (FastAPI, Django)", "Node.js", "NestJS", "AWS", "Google Cloud", "Azure", "Docker", "Kubernetes"]],
    ],
  },

  work: {
    h2: "Three builds where <em>the conversation had to hold.</em>",
    p: "Customers on messaging apps, customers by email, and leaders asking in plain words.",
    items: [
      ["Channels · Conversational commerce", "A conversation that survives the handover", "Revora runs AI conversations for online stores across messaging apps, web chat and email. We rebuilt the layer underneath it: bursts of messages are gathered before the bot replies, progress is saved, no message is processed twice, and memory carries over when a human agent takes the chat.", "Revora (formerly MyAlice)"],
      ["Support · E-commerce", "Support a team can watch from one screen", "PuppyPad, a US pet-care brand, has AI deal with customer emails on refunds, cancellations and returns. A central dashboard lets the team manage the system and watch it in production, and its actions pass safety checks first.", "PuppyPad"],
      ["Internal chat · Business data", "Leaders ask. The company’s own numbers answer.", "At Lemmata, business leaders type a question in plain English and get an answer drawn from their company’s data. Each agent follows that client’s own business rules, so a figure comes from the real source.", "Lemmata"],
    ],
  },

  banner: {
    img: "assets/img/pages/cta-conversation.jpg",
    h2: "Got a chat that keeps going wrong? <em>Send us a copy.</em>",
    p: "Share a few real conversations, good and bad. We will mark where a bot should have answered, where it should have stepped aside, and how we would build that.",
  },

  more: {
    label: "More from AI Development",
    h2: "Chat is one front door. <em>Others may fit better.</em>",
    p: "Not every problem is a conversation. Below: when another service is the better first step, and where to see all eight.",
    items: [
      ["spark", "Generative AI & LLM Development", "Pick this if you want AI that writes, summarises or classifies inside your product, not a chat window.", "/services/generative-ai-llm-development/"],
      ["agent", "AI Agent Development", "Pick this if the software must carry out the task, such as the refund itself.", "/services/ai-agent-development/"],
      ["doc", "RAG & Knowledge Systems", "Pick this if the hard part is searching a large library of documents with sources shown.", "/services/rag-knowledge-systems/"],
      ["mic", "Voice AI & Conversational AI", "Pick this if customers phone you instead of typing.", "/services/ai-development/voice-ai-conversational-ai/"],
      ["flow", "AI Workflow Automation", "Pick this if nobody needs to chat, and the job is moving data from step to step.", "/services/ai-development/ai-workflow-automation/"],
      ["scan", "Document AI & OCR", "Pick this if the input is scanned forms and PDFs.", "/services/ai-development/document-ai-ocr/"],
      ["eye", "Computer Vision & Machine Learning", "Pick this if the input is photos, video or sensor numbers.", "/services/ai-development/computer-vision-machine-learning/"],
    ],
    dark: { h3: "AI Development", p: "All eight AI services, side by side.", href: "/services/ai-development/" },
    note: "Rather have a conversation engineer on your own team? A Micro-Founder can join it. <a href=\"/hire-micro-founders/\">Hire Micro-Founders →</a>",
  },

  faq: {
    h2: "Questions <em>about AI chatbots.</em>",
    items: [
      ["How does an AI chatbot work, and what do you build?", "An AI chatbot reads a message, finds what it needs in your content or data, writes a reply, and decides whether to send it or pass the chat to a person. We build all four parts: the channel connection, the knowledge it draws on, the rules for answering or handing over, and the inbox your team works in. When the knowledge is a large document library, see <a href=\"/services/rag-knowledge-systems/\">RAG &amp; Knowledge Systems</a>."],
      ["How does the bot hand over to a human?", "By rules we write with you before building. A chat moves to a person when the topic is on the “never alone” list, when the customer asks, when the bot is unsure, or when the same problem repeats. The person sees the full chat, the bot’s notes and who the customer is, and can give the chat back. A bot with no exit is the failure regulators describe: the CFPB calls it a “doom loop”."],
      ["Which channels can the chatbot run on?", "Your website and app chat, WhatsApp, Instagram, Messenger and email. Each channel has its own rules. WhatsApp, for example, lets a business send free-form replies only within 24 hours of the customer’s last message, and after that only approved templates (Meta’s documentation). We design the bot around those limits, and start with one channel."],
      ["How do you measure a chatbot?", "By outcomes, not chat counts. We track how many chats the bot solved without a person, how many it handed over and whether the handover landed well, plus complaints and wrong answers found in the weekly review. The first target is agreed before launch. Raw numbers like “chats handled” hide bots that frustrate people."],
      ["How much does a chatbot project cost?", "It depends on the number of channels, how much content and data the bot draws on, how many systems it connects to, and how strict the handover must be. We price after the free architecture design, once the question list is clear, and there are no hidden charges."],
      ["Do we have to tell people they are talking to a bot?", "Plan to, yes. The EU AI Act requires chatbots to tell people they are talking to AI, unless it is obvious, and that rule has applied since 2 August 2026. Customers also care: in Gartner’s survey, the top concern about AI service was difficulty reaching a person. And a company is responsible for what its bot says, as the Air Canada ruling shows. This is not legal advice; check the rules for your markets."],
      ["Who builds custom chatbots for startups?", "Inoveys is an AI chatbot development company: a Micro-Founder leads each build, inside our AI development services. A ready-made chatbot platform suits simple, low-risk questions. Choose a custom build when the bot must use your data, run on several channels, or hand over cleanly to your team."],
    ],
  },

  book: {
    h2: "Show us a chat that went wrong. <em>We will show you how it ends differently.</em>",
    p: "Thirty minutes with Ayesha, our Chief Revenue Officer. Tell her who writes in and what they ask. You leave knowing which questions the bot should own, when it steps aside and what the free design covers.",
    steps: [
      ["Share the chats.", "A few real conversations, and where your team picks up."],
      ["We draw the line.", "What the bot owns, and when a person takes over."],
      ["We hand you a free architecture design.", "The build, the first release and the tests."],
    ],
  },
};
