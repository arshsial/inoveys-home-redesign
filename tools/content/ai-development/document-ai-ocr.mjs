// Document AI & OCR · copy from "Document AI OCR Page" (Google Drive)
export default {
  slug: "document-ai-ocr",
  name: "Document AI & OCR",
  parentName: "AI Development",
  title: "Document AI & OCR Development",
  desc: "Document AI development: systems that read invoices, forms, contracts and scans, pull out the fields you need, and flag a field when they are not sure instead of guessing.",
  image: "assets/img/pages/tech-laptop-code.jpg",
  heroTitle: "Document AI development for data you can trust <em>without re-checking every page</em>",
  lead: "We build systems that read your invoices, forms, contracts and scans, pull out the fields you need, and flag a field when they are not sure instead of guessing. A Micro-Founder decides what counts as correct before any model reads a page. For founders and product teams in the US, UK, Saudi Arabia and the UAE.",
  heroCta2: "See what we build",
  strip: ["Every field points to its page", "Doubtful fields go to a person", "Tested on your worst documents", "No hidden charges"],
  formQ: "Which documents do you read by hand?",

  def: {
    h2: "A wrong number that looks right <em>is worse than a blank.</em>",
    p: [
      "Document AI turns documents such as invoices, forms, contracts, IDs and scans into data your systems can use. OCR, short for optical character recognition, is the first step: it turns the picture of a page into text. The full job, which the field calls intelligent document processing, adds the rest: sorting documents by type, finding the fields, checking them against your rules, and handing doubtful ones to a person.",
      "So the real test is not whether it reads most pages correctly. It is <span class=\"hl\">whether it knows which ones it got wrong</span>. We build that in from the start: each value points back to the spot on the page it came from, and each field has a line below which the system flags it instead of passing it on.",
    ],
    fit: [
      "The same few document types arrive in volume.",
      "Someone retypes fields from them into another system today.",
      "You can say what each field must contain, and what to do when it is missing.",
      "You can share fifty real documents, the worst ones first.",
    ],
    notFit: [
      "Your invoices already arrive as structured e-invoices. Read those directly; no OCR is needed.",
      "You need answers across a whole library, not fields from each page. See <a href=\"/services/rag-knowledge-systems/\">RAG &amp; Knowledge Systems</a>.",
      "The volume is small and every document is different. A person is faster.",
    ],
    stats: [
      ["14%", "In a 2025 benchmark of OCR tools on 8,561 document images, none was good enough on its own to build a high-quality knowledge base, and even the best lost about 14 points of F1 score against perfect text. Reading errors travel downstream.", "Zhang et al., “OCR Hinders RAG” (OHRBench), ICCV 2025"],
      ["XML", "Saudi Arabia’s e-invoicing rules (ZATCA Phase 2) require invoices as structured XML, or PDF/A-3 with the XML embedded. A plain PDF is no longer the official invoice.", "ZATCA, “How to get ready”, Phase 2"],
      ["1 Jan 2027", "The UAE makes structured e-invoicing mandatory from 1 January 2027 for businesses with revenue of AED 50 million or more, with a pilot from 1 July 2026. The format is structured XML (PINT AE).", "UAE Ministry of Finance, Ministerial Decisions 243 and 244 of 2025, as summarised by EY and BDO"],
    ],
    note: "New invoices will arrive as data. The old PDFs, scans and everything else still need reading.",
  },

  build: {
    h2: "Six kinds of document work, <em>read by software.</em>",
    p: "Pick by the documents you retype, not by the technology.",
    items: [
      ["doc", "Invoices and receipts", "Supplier, date, lines and totals read into your finance system, with the total checked against its parts."],
      ["layers", "Forms and applications", "Intake forms, claims and applications turned into records, with missing or unclear fields flagged for a person."],
      ["shield", "Identity and onboarding papers", "Fields read from IDs and supporting documents and matched with what the person typed. A person makes the decision."],
      ["handshake", "Contracts and policies", "Parties, dates, amounts and chosen clauses pulled out and flagged. The reading is prepared; a lawyer decides."],
      ["scan", "Mixed and scanned batches", "A scanned stack split into separate documents and sorted by type before any field is read."],
      ["screen", "The review screen", "The page beside its extracted fields. A person fixes what was flagged, and every fix is logged."],
    ],
    note: "If the question is what your library says, see <a href=\"/services/rag-knowledge-systems/\">RAG &amp; Knowledge Systems</a>. If the job after reading is routing and chasing, see <a href=\"/services/ai-development/ai-workflow-automation/\">AI Workflow Automation</a>.",
    cta: "Send us fifty real documents, the worst first. We will tell you <span>which fields a machine can read</span> and which need a person.",
  },

  uses: {
    h2: "Where documents still <em>slow the work down.</em>",
    p: "Healthcare and fintech first, because the cost of a wrong value is highest there and every value needs a trail.",
    items: [
      ["assets/img/work-emr.jpg", "Healthcare &amp; healthtech", "Intake forms, referral letters and insurance papers", "Read the forms patients and clinics send, check them for missing details, and put the data where staff need it. Every clinical judgement stays with staff; your clinical team defines where that begins."],
      ["assets/img/out-accounting.jpg", "Fintech &amp; financial services", "Onboarding papers, statements and loan files", "Read IDs, statements and supporting documents, compare them with what the customer entered, and flag mismatches for a person. Which checks a person must still make is for your compliance team to say."],
      ["assets/img/industries/logistics.jpg", "Logistics &amp; e-commerce", "Supplier invoices, delivery notes and shipping papers", "Documents arrive from many suppliers, each in its own layout. Read the fields that matter and match them to the order."],
      ["assets/img/industries/legal.jpg", "Legal &amp; professional services", "Contracts, certificates and client files", "Pull out dates, parties, amounts and renewal terms from a stack of agreements, and flag unusual wording for a person to read."],
    ],
  },

  how: {
    h2: "Start with the worst documents. <em>Then build the line.</em>",
    p: "Clean documents make any system look good. We begin where it is hardest.",
    lead: {
      h3: "The engineer who has read the worst scans.",
      p: "Documents fail in small details: a smudged digit, a table that runs over two pages, a stamp across a total. That person owns the line between what the system may accept and what a person must see. They begin with the five questions.",
      qs: [
        ["Who are your users?", "Who handles these documents today, and who relies on the data afterwards?"],
        ["What problem are you solving?", "Retyping, delays, errors found late, or a backlog?"],
        ["How will success be measured?", "Correct fields per document type, and the share flagged for a person."],
        ["What should be built now?", "One document type, its fields and a review screen."],
        ["What can wait?", "Rare document types, extra languages and fancy dashboards."],
      ],
    },
    steps: [
      ["Gather the worst pile", "Before any code", "Fifty real documents: clean, crooked, handwritten, folded. The bad ones teach us the most.", "Document sample"],
      ["Define every field", "Before any code", "For each field: what it means, its format, where it usually sits, and what to do when it is missing.", "Field definitions"],
      ["Match the reader to the page", "First build", "A clean PDF with a text layer needs no OCR. A scan does. A messy layout needs more. We test each reader on your pile, field by field.", "Scores per field"],
      ["Set the confidence line", "Before launch", "For each field we decide: accept, check against a rule, or flag for a person. A blank beats a guess.", "Accept, check and flag rules"],
      ["Review, log and re-score", "After launch", "A person sees the page beside the fields, fixes what is flagged, and every fix is logged. We re-score each month, because documents change.", "Review screen and monthly score"],
    ],
  },

  get: {
    h2: "Data you can check, <em>and a record of where it came from.</em>",
    p: "Every value can be traced, scored or corrected.",
    link: "How a build runs",
    items: [
      ["Field definitions", "What each field means and how it is written, agreed with the people who use the data."],
      ["Scores per field", "How often each field is right on each document type, measured on your documents."],
      ["A working pipeline", "Documents in, structured data out, connected to your system."],
      ["A review screen", "The page next to its extracted fields, with the doubtful ones marked."],
      ["An audit trail", "Each value, the page and spot it came from, and who changed it."],
      ["A monthly re-score", "A short report on what slipped, so a new supplier layout does not go unnoticed."],
    ],
  },

  tech: {
    h2: "What our document systems <em>run on.</em>",
    p: "We choose the reader by testing it on your documents, not by brand.",
    groups: [
      ["Language models", ["OpenAI", "Claude"]],
      ["Vision and layout models", ["PyTorch"]],
      ["Pipeline and queues", ["Temporal", "Python (FastAPI, Django)", "Node.js", "NestJS"]],
      ["Data and cloud", ["PostgreSQL", "Redis", "AWS", "Google Cloud", "Azure", "Docker", "Kubernetes"]],
    ],
  },

  work: {
    h2: "Document-heavy problems <em>we have already worked on.</em>",
    p: "One is a document project. The other two are the machinery around reading: heavy jobs and checks before anything is trusted.",
    items: [
      ["Document checking · Security", "Client documents checked against 38 controls", "InfosecAgent serves security consultancies. Its AI checks a client’s documents and interview answers against 38 controls and drafts the gap report. Every consultancy works in a separate space with a control library it can edit.", "InfosecAgent"],
      ["Heavy jobs · Privacy platform", "Slow work kept off the main road", "Reading documents is slow work. For Cloaked we moved long jobs out of the live request, added caching, and prepared the system for many users at once, so the app stayed quick while heavy work ran elsewhere.", "Cloaked"],
      ["Checks before results · ERP", "A validation step before anything is trusted", "In the Bloomstack architecture, specialist steps and business data feed a validation step before any result reaches the business. The same habit sits behind a document pipeline: check, then trust.", "Bloomstack"],
    ],
  },

  banner: {
    img: "assets/img/pages/tech-team-collab.jpg",
    h2: "Which documents does your team still retype? <em>Show us fifty.</em>",
    p: "Send fifty real documents of one kind, the worst ones included. We will say which fields a machine can read, which need a person, and what version one would cover.",
  },

  more: {
    label: "More from AI Development",
    h2: "Reading is one job. <em>Check the others.</em>",
    p: "Some work is not about fields on a page. This is how to tell, and where the rest sit.",
    items: [
      ["flow", "AI Workflow Automation", "Pick this if the data is already clean and the job is routing, approving and chasing.", "/services/ai-development/ai-workflow-automation/"],
      ["doc", "RAG & Knowledge Systems", "Pick this if people need answers from a whole library, not fields from each page.", "/services/rag-knowledge-systems/"],
      ["spark", "Generative AI & LLM Development", "Pick this if the output is new writing, not data pulled from a page.", "/services/generative-ai-llm-development/"],
      ["agent", "AI Agent Development", "Pick this if the software has to decide its next move across your tools.", "/services/ai-agent-development/"],
      ["chat", "AI Chatbot Development", "Pick this if the work starts as a typed conversation.", "/services/ai-chatbot-development/"],
      ["mic", "Voice AI & Conversational AI", "Pick this if the work starts as a phone call.", "/services/ai-development/voice-ai-conversational-ai/"],
      ["eye", "Computer Vision & Machine Learning", "Pick this if the input is photos, video or objects rather than pages of text.", "/services/ai-development/computer-vision-machine-learning/"],
    ],
    dark: { h3: "AI Development", p: "All eight AI services, side by side.", href: "/services/ai-development/" },
    note: "Prefer this expertise on your own staff? A Micro-Founder can join them. <a href=\"/hire-micro-founders/\">Hire Micro-Founders →</a>",
  },

  faq: {
    h2: "Questions about <em>Document AI and OCR.</em>",
    items: [
      ["What is document AI, and how does it differ from OCR?", "OCR turns the picture of a page into text. Document AI, also called intelligent document processing, goes on from there: it sorts documents by type, finds the fields you need, checks them against rules and passes doubtful ones to a person. OCR gives you a wall of text. Document AI gives you the right values in the right columns, with a trail back to the page."],
      ["How accurate is document AI?", "It depends on the document type and the field, so we measure it on your documents instead of quoting one number. A research benchmark found that none of the OCR tools it tested was good enough alone to build a high-quality knowledge base, and the errors carried through to later steps. That is why we score each field separately and set a line below which a field is flagged for a person."],
      ["Do we still need OCR if invoices are becoming e-invoices?", "Not for the e-invoices themselves. Saudi Arabia already requires structured XML invoices, and the UAE makes them mandatory from 1 January 2027 for larger businesses, with later dates for others. Structured invoices can be read directly. You still need document AI for older PDFs, scans, receipts, supplier papers and everything that is not an invoice. We check which of your documents need reading before we build."],
      ["What happens to the documents the system is not sure about?", "They go to a person, with the page next to the extracted fields and the doubtful ones marked. The person fixes the value, and the fix is logged. Nothing doubtful flows into your system unseen. We also use the logged fixes to re-score the system each month."],
      ["Can it read handwriting, scans and Arabic documents?", "It can try, and we will tell you how well on your own samples before you commit. Handwriting, folds, stamps and low-quality scans are the hard cases, so they go in the first fifty documents we test. Languages and scripts need their own test too."],
      ["What happens to our documents and personal data?", "Before we build, we agree where documents are processed, who can see them and how long they are kept. Where possible we remove personal details before a document reaches a model, and every access is logged. Which provider and which region are decisions made with you. Not legal advice."],
      ["What does a document AI project cost?", "What drives cost: document types, how much their layouts vary, languages, and where the data goes afterwards. A price comes at the end of the free architecture design, after we have seen your documents. No hidden charges."],
    ],
  },

  book: {
    h2: "Bring a stack of documents. <em>Leave with a plan.</em>",
    p: "Ayesha, our Chief Revenue Officer, takes the call. Describe the documents you handle. You leave knowing what a machine can read, what needs a person, and what the free design covers.",
    steps: [
      ["Describe the documents.", "Which kinds, how many, and who retypes them."],
      ["We look at real samples.", "Easy, awkward and unreadable."],
      ["We hand you a free architecture design.", "The fields, the review screen and a pilot plan."],
    ],
  },
};
