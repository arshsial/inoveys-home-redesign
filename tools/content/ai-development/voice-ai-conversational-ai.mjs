// Voice AI & Conversational AI · copy from "Voice AI Conversational AI Page" (Google Drive)
export default {
  slug: "voice-ai-conversational-ai",
  name: "Voice AI & Conversational AI",
  parentName: "AI Development",
  title: "Voice AI & Conversational AI Development",
  desc: "Voice AI development: voice agents that answer, book, remind and route phone and in-app calls, quick enough to feel like talking to someone. Led by a Micro-Founder.",
  image: "assets/img/work-voice.jpg",
  heroTitle: "Voice AI development for calls that keep <em>the rhythm of a conversation</em>",
  lead: "We build voice agents that answer, book, remind and route phone and in-app calls, and that stay quick enough to feel like talking to someone. A Micro-Founder sets the time budget for every step of a reply before picking a voice. For founders and product teams in the US, UK, Saudi Arabia and the UAE.",
  heroCta2: "See what we build",
  strip: ["A time budget for every reply", "Tested on recordings of your callers", "A person can take the call", "No hidden charges"],
  formQ: "What should callers be able to do?",

  def: {
    h2: "On a call, silence is <em>the first thing people notice.</em>",
    p: [
      "A voice agent listens to a caller, works out what they need, and answers out loud, in real time. Conversational AI development covers the same idea across voice and text: one assistant that knows your business, reached by phone, by app or by chat. Voice is the harder half. Typed chat forgives a two-second wait. A phone call does not.",
      "So we start with <span class=\"hl\">timing, not with the voice</span>. How long may each step take: hearing, understanding, answering, speaking? When may the agent talk, and when must it stop because the caller cut in? What happens when it cannot help? Once those are settled, choosing models and voices is a test, not a debate.",
    ],
    fit: [
      "Callers ask for the same few things: hours, bookings, order status, reminders.",
      "Calls arrive when nobody can pick up, or in more volume than your team can answer.",
      "You can name what the agent may do alone, and when it passes the call to a person.",
      "You can share sample recordings, or run a short pilot on a slice of calls.",
    ],
    notFit: [
      "Your customers type, not talk. See <a href=\"/services/ai-chatbot-development/\">AI Chatbot Development</a>.",
      "Calls are long, sensitive and different every time. A person should answer those.",
      "You only need a transcript of calls already made. Start with <a href=\"/services/ai-development/document-ai-ocr/\">Document AI &amp; OCR</a>, or a transcription service.",
    ],
    stats: [
      ["10 languages", "A study of conversation in ten languages found that all of them avoid talking over each other and keep the silence between turns short.", "Stivers et al., PNAS, 2009"],
      ["0.35 vs 0.19", "Five commercial speech recognition systems made an average of 0.35 errors per word for Black speakers and 0.19 for white speakers in the same test. Accuracy depends on who is speaking.", "Koenecke et al., PNAS, 2020"],
      ["Consent", "In the US, the FCC ruled in 2024 that AI-generated voices count as “artificial” under the Telephone Consumer Protection Act. Calls that use them need the called party’s prior express consent.", "FCC Declaratory Ruling 24-17, February 2024"],
    ],
    note: "Speed, accuracy and permission. The page is organised around those three.",
  },

  build: {
    h2: "Six things a voice agent can <em>take off your team.</em>",
    p: "Voice AI development is mostly timing, permissions and limits. Pick by what callers ask for.",
    items: [
      ["phone", "Answering and routing calls", "Picks up, finds out why the person is calling, answers what it can, and sends the rest to the right team."],
      ["clock", "Booking and order calls", "Takes a booking, changes an appointment or checks an order, in your own systems, not just in conversation."],
      ["refresh", "Reminder and follow-up calls", "Calls people who agreed to be called: appointments, payments, deliveries. Built around consent."],
      ["mic", "Voice inside your app or site", "Real-time voice sessions in your product, built on LiveKit, with the same assistant behind them."],
      ["chat", "One assistant for voice and text", "The same knowledge and rules behind the phone line and the chat window, so answers never differ."],
      ["chart", "Call review and quality reports", "Transcripts, response times and calls that went badly, so each week’s changes start from evidence."],
    ],
    note: "The typed version is <a href=\"/services/ai-chatbot-development/\">AI Chatbot Development</a>. A voice agent that must act across several of your systems also needs <a href=\"/services/ai-agent-development/\">AI Agent Development</a>.",
    cta: "Send us three real calls. We will tell you <span>what the agent could take</span> and where it would stumble.",
  },

  uses: {
    h2: "Where the phone is still <em>the front door.</em>",
    p: "Healthcare and fintech first, because callers there expect to be understood the first time.",
    items: [
      ["assets/img/work-emr.jpg", "Healthcare &amp; healthtech", "Appointments and reminders, never medical advice", "The agent books, moves and reminds. A caller describing symptoms is put through to staff. Where the line sits is for your clinical team to say; we build the route and test it on recordings."],
      ["assets/img/out-accounting.jpg", "Fintech &amp; financial services", "Payment reminders with consent on record", "Reminder and status calls that only go to people who agreed, with the agreement logged. Disputes and complaints go straight to a person. What counts as enough is a decision for your compliance team."],
      ["assets/img/svc-saas-products.jpg", "E-commerce &amp; retail", "Delivery and order calls at peak hours", "Where is my order, change my address, cancel this: handled by phone when the queue is long, with an order lookup behind the voice."],
      ["assets/img/industries/hospitality.jpg", "Hospitality &amp; services", "Bookings that do not need a person to pick up", "Tables, visits and service slots booked by phone, checked against your real availability, with a confirmation sent after the call."],
    ],
  },

  how: {
    h2: "Set the time budget <em>before you pick the voice.</em>",
    p: "A beautiful voice that answers late loses to a plain one that answers on time.",
    lead: {
      h3: "The engineer who has built for real time.",
      p: "Real-time products fail in the gaps: a slow step, a request that holds up everything behind it, a feature that cannot keep pace with live media. We have worked on exactly these in a live-streaming app and a busy backend. That person leads your build and listens to the bad calls with you. First, they ask five questions.",
      qs: [
        ["Who are your users?", "Who calls, from where, on what kind of phone line, in which language?"],
        ["What problem are you solving?", "Missed calls, queues, after-hours cover or the cost of staffing the phone?"],
        ["How will success be measured?", "Calls finished without a person, answer time, and calls callers rated badly."],
        ["What should be built now?", "One use case, one language and one phone line."],
        ["What can wait?", "More languages, outbound calls and voice in the app."],
      ],
    },
    steps: [
      ["Listen to real calls", "Before any code", "We go through recordings and mark what callers ask, how they say it and where a person had to step in.", "Call map"],
      ["Set the time budget", "Before any code", "We give each step of a reply (hearing, understanding, answering, speaking) its share of the pause the caller will accept.", "Time budget"],
      ["Choose the setup by test", "First build", "We try a chained setup and a speech-to-speech model on your recordings and keep the one that wins.", "Working agent on one line"],
      ["Teach it to stop and to listen", "Before launch", "We build how it handles interruptions and silences, and the transfer to a person with a summary of the call.", "Interruption and transfer rules"],
      ["Pilot on a slice of real calls", "After launch", "A share of calls goes to the agent first. We review the worst ones every week, then widen it.", "Pilot report"],
    ],
  },

  get: {
    h2: "A phone line you can <em>listen back to.</em>",
    p: "Everything you receive can be played, read or measured.",
    link: "How a build runs",
    items: [
      ["A call map", "What callers ask, in their own words, and which calls the agent should take."],
      ["A time budget", "The seconds each step may use, and the measured result against it."],
      ["A working voice line", "The agent live on one phone number or in your app, connected to your systems."],
      ["A test set of recordings", "Typical and awkward calls, replayed after each change."],
      ["Rules for interruptions and transfers", "When it stops, when it waits, and how a person takes over with a summary."],
      ["Weekly call review", "The worst calls played back, and what we changed because of them."],
    ],
  },

  tech: {
    h2: "What our voice agents <em>run on.</em>",
    p: "We pick speech models after hearing your callers.",
    groups: [
      ["Real-time voice", ["LiveKit"]],
      ["Language models", ["OpenAI", "Claude"]],
      ["Orchestration and knowledge", ["LangGraph", "LangChain", "Temporal", "RAG", "Vector databases"]],
      ["Backend, data and cloud", ["Python (FastAPI, Django)", "Node.js", "NestJS", "PostgreSQL", "Redis", "AWS", "Google Cloud", "Azure", "Docker", "Kubernetes"]],
    ],
  },

  work: {
    h2: "Real-time work <em>behind the voice.</em>",
    p: "Voice rests on the same problems as any live product: turns, speed and staying up. Here is where we have solved them.",
    items: [
      ["Turns · Conversational commerce", "Many messages, one turn", "Revora’s customers send several messages in a row. We built the layer that gathers a burst into one turn, recovers a turn if a worker crashes midway, and carries memory across handoffs. A caller who interrupts creates the same problem, out loud.", "Revora (formerly MyAlice)"],
      ["Real time · Consumer platform", "AI fast enough for live media", "Suuvo is a social and creator app with live streaming. We built photo enhancement and visual effects into its own backend and media pipeline, so the AI keeps pace with a real-time product.", "Suuvo"],
      ["Speed under load · Privacy platform", "A backend that stays quick when it is busy", "For Cloaked we moved long-running work off the request path, added caching and hardened the Python and FastAPI backend for real concurrency. A voice agent needs the same: answers cannot wait behind slow jobs.", "Cloaked"],
    ],
  },

  banner: {
    img: "assets/img/pages/cta-phone-call.jpg",
    h2: "Got calls you wish someone else would take? <em>Play us a few.</em>",
    p: "Send three recordings: one easy, one awkward, one that went badly. We will tell you what an agent could handle, where it would need a person, and how fast it would have to answer.",
  },

  more: {
    label: "More from AI Development",
    h2: "Voice is one way in. <em>Check the others.</em>",
    p: "Not every problem is a phone call. Here is when a different service is the better place to begin, and where all eight sit.",
    items: [
      ["chat", "AI Chatbot Development", "Pick this if people type to you, in chat or on messaging apps.", "/services/ai-chatbot-development/"],
      ["spark", "Generative AI & LLM Development", "Pick this if you want AI that drafts or summarises inside your product, with no calls involved.", "/services/generative-ai-llm-development/"],
      ["agent", "AI Agent Development", "Pick this if the main work is acting across your systems, whoever starts it.", "/services/ai-agent-development/"],
      ["doc", "RAG & Knowledge Systems", "Pick this if callers’ questions need answers from a large library with sources.", "/services/rag-knowledge-systems/"],
      ["flow", "AI Workflow Automation", "Pick this if nobody speaks and the job is a process that runs on its own.", "/services/ai-development/ai-workflow-automation/"],
      ["scan", "Document AI & OCR", "Pick this if the input is scanned pages, forms or PDFs.", "/services/ai-development/document-ai-ocr/"],
      ["eye", "Computer Vision & Machine Learning", "Pick this if the input is images, video or sensor data.", "/services/ai-development/computer-vision-machine-learning/"],
    ],
    dark: { h3: "AI Development", p: "All eight AI services, side by side.", href: "/services/ai-development/" },
    note: "Rather have a voice engineer inside your own team? A Micro-Founder can join it. <a href=\"/hire-micro-founders/\">Hire Micro-Founders →</a>",
  },

  faq: {
    h2: "Questions <em>about voice AI.</em>",
    items: [
      ["What is voice AI development, and how does a voice agent work?", "Voice AI development is building software that holds a spoken conversation, usually on the phone or inside an app. A common setup chains three models: one turns speech into text, one decides what to say, one turns the reply into speech. A newer kind works on speech directly. The chained setup leaves a full text trail you can audit; the direct kind can start answering sooner (LiveKit documents both). We test both on your calls."],
      ["How fast does a voice agent have to answer?", "Fast enough that the pause does not feel like a fault. Research on ten languages found that people everywhere keep the silence between turns short, so a long gap stands out. We do not promise one number for every case. We set a time budget for each step with you, measure real calls against it, and cut the slowest step first. Streaming the reply while it is still being written is one of the main ways to save time."],
      ["Should we use a voice AI platform or a custom build?", "A platform suits simple, low-risk calls where its limits do not bother you. Go custom when the agent must work inside your own systems, follow strict rules, cover several languages, or keep call data where you decide. The first call or two with Ayesha will tell you which side you are on. Inoveys builds the custom kind, and we say so when a platform is enough."],
      ["Can it understand accents and Arabic dialects?", "It can, but only if it is tested on the people who will call. A Stanford-led study found five speech recognition systems made nearly twice as many errors for Black speakers as for white speakers. A recent preprint on Arabic speech found that error rates differ between dialects of the same family, by up to 12.8 points inside the Gulf group. So we test on recordings of your callers and report the result per group."],
      ["Can the agent call customers, and what about consent?", "Yes, but only people who agreed to be called. In the US, the FCC ruled in 2024 that AI-generated voices are “artificial” under the Telephone Consumer Protection Act, so these calls need prior consent. We keep the consent record, honour opt-outs and say clearly that the caller is speaking to an AI. Rules differ by country. This is not legal advice."],
      ["What happens when the caller wants a person?", "The call is transferred, and the person sees what was said. The agent hands over a short summary: who called, what they wanted, what was tried. We also set rules for when the agent should offer a person without being asked, such as after two misunderstandings or when the caller sounds upset. Callers should never have to start again."],
      ["How much does a voice AI project cost?", "Cost follows call volume, languages, how many of your systems the agent touches, and whether it also calls out. We price after the free architecture design, when the call map is clear. No hidden charges."],
    ],
  },

  book: {
    h2: "Bring three calls. <em>Hear how they could sound.</em>",
    p: "Ayesha, our Chief Revenue Officer, gives you half an hour. Describe who calls and what they want. You leave with a view on which calls an agent could take, the speed it would need, and what the free design includes.",
    steps: [
      ["Share the calls.", "Recordings if you have them, or a description if not."],
      ["We map the calls.", "What callers ask, and what must reach a person."],
      ["We hand you a free architecture design.", "Setup, time budget and pilot plan."],
    ],
  },
};
