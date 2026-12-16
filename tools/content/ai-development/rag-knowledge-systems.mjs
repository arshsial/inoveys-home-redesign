// RAG & Knowledge Systems · copy from "RAG Knowledge Systems Page" (Google Drive)
export default {
  slug: "rag-knowledge-systems",
  name: "RAG & Knowledge Systems",
  parentName: "AI Development",
  title: "RAG as a Service & Knowledge Systems",
  desc: "RAG as a service from Inoveys: a retrieval layer that lets AI answer from your documents, tickets and data, show where each answer came from, and respect who may see what.",
  image: "assets/img/pages/tech-server-room.jpg",
  heroTitle: "RAG as a service for AI that answers from <em>your own knowledge</em>",
  lead: "We build the retrieval layer that lets AI answer from your documents, tickets and data, show where each answer came from, and respect who may see what. Our Micro-Founder leads the work from source map to live system, for founders and product teams in the US, UK, Saudi Arabia and the UAE.",
  heroCta2: "See what we build",
  strip: ["Every answer shows its source", "Finding and writing tested apart", "Access rules built into search", "No hidden charges"],
  formQ: "What should people be able to ask?",

  def: {
    h2: "A model that can <em>show its source.</em>",
    p: [
      "RAG, short for retrieval-augmented generation, hands a language model your own material at the moment it answers. The system first finds the passages that matter in your documents, tickets, wiki or database. Then the model writes from them and points to where each part came from. RAG as a service from Inoveys means we build that system around your content, and the knowledge systems around it: getting content in, keeping it current and deciding who may see what.",
      "Finding and writing fail in different ways, so we test them separately. <span class=\"hl\">Find first, write second</span>. If the right passage never comes back, no model can write the right answer.",
    ],
    fit: [
      "The answers already exist in your documents, tickets, wiki or database.",
      "The content changes, so a model trained once would go stale.",
      "People need to see where an answer came from.",
      "Different people may see different content.",
    ],
    notFit: [
      "Your knowledge is small enough to sit in one prompt. You may not need retrieval at all.",
      "You want to change the model’s tone or format. That is prompting or fine-tuning: see <a href=\"/services/generative-ai-llm-development/\">Generative AI &amp; LLM Development</a>.",
      "The software must take action on what it finds, not just report it. See <a href=\"/services/ai-agent-development/\">AI Agent Development</a>.",
    ],
    stats: [
      ["81%", "In a 2023 test on public company filings, GPT-4-Turbo with a retrieval system answered wrongly or refused 81% of 10,231 questions. The wiring around the model decides the result.", "Islam et al., Patronus AI, FinanceBench, 2023"],
      ["7 failure points", "Researchers who built RAG systems in research, education and biomedical settings found seven places where a RAG system can fail. Their main lesson: you only learn how it behaves once it is running.", "Barnett et al., 2024 (preprint)"],
      ["Start or end", "Models use information best when it sits at the start or end of what they are given, and noticeably worse in the middle, even models built for long inputs.", "Liu et al., TACL, 2023"],
    ],
    note: "Models have improved since these studies. The lesson has not changed: retrieval must be tested on its own, on your own content.",
  },

  build: {
    h2: "Six parts of a system that <em>answers from your knowledge.</em>",
    p: "RAG development is mostly what happens around the model. Pick by the part you are missing.",
    items: [
      ["chat", "Question answering over your content", "People ask in plain words. The answer comes with the passage and page it was taken from."],
      ["search", "One search across scattered knowledge", "Drive, wiki, tickets and chat history behind one place to ask, instead of five places to look."],
      ["refresh", "Ingestion and updates", "Connectors and cleaning, so new and changed content reaches the answers and deleted content leaves them."],
      ["db", "Indexing and search design", "How documents are split and tagged, stored in a vector database, and found by keyword and by meaning together."],
      ["lock", "Permission-aware retrieval", "Each person retrieves only what they may see, enforced in the search itself, not only in the prompt."],
      ["chart", "Evaluation and monitoring", "Separate scores for finding and for writing, plus a dashboard for stale or missing content."],
    ],
    note: "A chat window in front of this is <a href=\"/services/ai-chatbot-development/\">AI Chatbot Development</a>. An agent that acts on what it finds is <a href=\"/services/ai-agent-development/\">AI Agent Development</a>. If the question is retrieval or fine-tuning, see <a href=\"/services/generative-ai-llm-development/\">Generative AI &amp; LLM Development</a>.",
    cta: "Where does your knowledge live today? Tell us, and we will say <span>what to index first</span>.",
  },

  uses: {
    h2: "Where the answer is <em>already written down.</em>",
    p: "Healthcare and fintech first, because both keep their knowledge in long documents and need a source on every answer.",
    items: [
      ["assets/img/work-emr.jpg", "Healthcare &amp; healthtech", "Guidelines at hand, with the page shown", "A 2025 review of 20 studies found that clinical AI with retrieval beat the same models without it (odds ratio 1.35, JAMIA). A gain, not a guarantee, so each answer shows the guideline it came from and a clinician decides."],
      ["assets/img/out-accounting.jpg", "Fintech &amp; financial services", "Policies and filings, with the clause shown", "Compliance and finance teams ask about policies, product terms and filings. Each answer links to the exact clause, so a reviewer can check it in seconds. We build the link and the log. Your compliance team decides what counts as enough."],
      ["assets/img/svc-saas-products.jpg", "E-commerce &amp; retail", "Catalogue, policies and past tickets in one answer", "Shoppers and support staff ask about sizes, returns and shipping. Answers come from your current catalogue and policy pages, not from what a model half remembers."],
      ["assets/img/industries/saas.jpg", "SaaS &amp; enterprise", "One customer’s data never answers another’s question", "OWASP lists weak vector and embedding handling as a top risk for LLM apps, including context leaking between users who share one store (LLM08:2025). We separate data by customer and test that it stays separate."],
    ],
  },

  how: {
    h2: "Build the library <em>before the librarian.</em>",
    p: "A model can only use what the system hands it. So we start with the shelves.",
    lead: {
      h3: "The engineer who has fixed the plumbing.",
      p: "RAG usually fails in the plumbing: a scraper that drops pages, a sync that runs twice, a document nobody re-indexed. Our Micro-Founders have rebuilt sync jobs and fixed scrapers on real products. That person joins your calls and is the one you ask when an answer looks wrong. They start with five questions.",
      qs: [
        ["Who are your users?", "Who asks, what do they ask today, and who answers them now?"],
        ["What problem are you solving?", "Which questions, over which content, and what does a wrong answer cost?"],
        ["How will success be measured?", "What must it get right, and how will we check it found the right passage?"],
        ["What should be built now?", "One set of documents, the most common questions, and a source link on every answer."],
        ["What can wait?", "More sources, more languages, agents on top: later, once the first library answers well."],
      ],
    },
    steps: [
      ["Walk the shelves", "Before any code", "We list where knowledge lives, who owns it, how fresh it is and who may see it.", "Source map"],
      ["Collect the real questions", "Before any code", "We gather what people actually ask and mark which passage answers each one.", "Question set"],
      ["Cut, index and connect", "First build", "Documents are split, tagged and stored for search. Updates and deletions flow through.", "Working index and pipeline"],
      ["Score finding and writing apart", "Before launch", "First we check the right passage came back. Then we check the answer stayed true to it.", "Retrieval and answer scores"],
      ["Keep the library fresh", "After launch", "New content arrives, old content leaves, and a dashboard shows questions that found nothing.", "Live system, dashboard, source log"],
    ],
  },

  get: {
    h2: "Answers you can <em>trace back.</em>",
    p: "Every answer ends in a source, and every source has an owner.",
    items: [
      ["A source map", "Every content source, its owner, how fresh it is and who may see it."],
      ["A question set", "Real questions, each marked with the passage that answers it."],
      ["A working index", "Your content, split, tagged and searchable, with updates and deletions flowing through."],
      ["Two sets of scores", "How often the right passage was found, and how well the answer stayed true to it."],
      ["A source on every answer", "A link to the passage behind each claim, so a person can check it in seconds."],
      ["A freshness report", "What is stale, what is missing and what people asked that nothing answered."],
    ],
  },

  tech: {
    h2: "What our knowledge systems <em>run on.</em>",
    p: "The index design comes after we have read your content.",
    groups: [
      ["Models", ["OpenAI", "Claude"]],
      ["Retrieval and orchestration", ["RAG", "Vector databases", "LangChain", "LangGraph"]],
      ["Data stores", ["PostgreSQL", "MongoDB", "Redis", "Supabase"]],
      ["Backend and cloud", ["Python (FastAPI, Django)", "Node.js", "NestJS", "AWS", "Google Cloud", "Azure", "Docker", "Kubernetes"]],
    ],
  },

  work: {
    h2: "Three builds, <em>three knowledge problems.</em>",
    p: "Three products where the answers depend on the data underneath.",
    items: [
      ["Retrieval · Nonprofit", "Clean sync first, then search", "An assistant for nonprofits is only as good as the donor and gift data under it. We rebuilt the Salesforce sync, mapped donors and gifts cleanly, stopped background jobs from overlapping, and added a retrieval layer for the assistant.", "Gratefully AI"],
      ["Knowledge in · Conversational commerce", "The scraper that dropped information", "Revora’s AI answers online shoppers across messaging and email channels. We found and fixed a scraper that was quietly losing information, the kind of gap that spoils answers without raising an error.", "Revora (formerly MyAlice)"],
      ["Data separation · Security consulting", "Each firm’s material in its own workspace", "InfosecAgent checks client documents and interview answers against a control library. Each consultancy has its own workspace, users and clients, so each firm works only with its own material.", "InfosecAgent"],
    ],
  },

  banner: {
    img: "assets/img/pages/tech-server-racks.jpg",
    h2: "Know where the answers live? <em>Let’s make them findable.</em>",
    p: "Tell us what people ask and where the answers sit today. We will say whether RAG fits, what to index first and how we would check that it found the right page.",
  },

  more: {
    label: "More from AI Development",
    h2: "Retrieval is one part. <em>Sometimes the problem is next door.</em>",
    p: "Retrieval sits under many AI features. Here is when another service is the better start, and where all eight are listed.",
    items: [
      ["spark", "Generative AI & LLM Development", "Pick this if the question is which model, which prompt, or whether to fine-tune.", "/services/generative-ai-llm-development/"],
      ["agent", "AI Agent Development", "Pick this if the software must act on what it finds.", "/services/ai-agent-development/"],
      ["chat", "AI Chatbot Development", "Pick this if the main need is a front door for customer chats, with a handover to staff.", "/services/ai-chatbot-development/"],
      ["mic", "Voice AI & Conversational AI", "Pick this if the questions arrive by phone.", "/services/ai-development/voice-ai-conversational-ai/"],
      ["flow", "AI Workflow Automation", "Pick this if the work is a repeatable process that sometimes needs a lookup.", "/services/ai-development/ai-workflow-automation/"],
      ["scan", "Document AI & OCR", "Pick this if the first problem is getting text out of scans and forms.", "/services/ai-development/document-ai-ocr/"],
      ["eye", "Computer Vision & Machine Learning", "Pick this if the data is images or numbers, not text.", "/services/ai-development/computer-vision-machine-learning/"],
    ],
    dark: { h3: "AI Development", p: "All eight AI services, side by side.", href: "/services/ai-development/" },
    note: "Would rather have a retrieval specialist inside your own team? A Micro-Founder can join it. <a href=\"/hire-micro-founders/\">Hire Micro-Founders →</a>",
  },

  faq: {
    h2: "Questions <em>about RAG.</em>",
    items: [
      ["What is RAG, and when does it fit?", "RAG (retrieval-augmented generation) lets a language model answer from your own documents: the system finds the relevant passages first, then the model writes from them and shows its sources. It fits when the answers already exist in your content, the content changes, and people need to see where an answer came from. It does not fit when the knowledge is small enough for one prompt. If you are weighing retrieval against fine-tuning, see <a href=\"/services/generative-ai-llm-development/\">Generative AI &amp; LLM Development</a>."],
      ["How is retrieval quality measured?", "Separately from the answer. We keep a set of real questions, each marked with the passage that answers it, and score two things: did the right passage come back, and did the answer stay true to it. Open-source tools such as RAGAS report these as separate measures, for example context precision and recall for finding, and faithfulness for writing. One “does it sound right?” check hides which half failed."],
      ["What content can the system read?", "Any text your team can export or query: documents, wiki pages, tickets, chat history and database records. Scanned pages and images need reading first, which is a <a href=\"/services/ai-development/document-ai-ocr/\">Document AI &amp; OCR</a> job. In the source map we list each source, who owns it and how often it changes, because those three facts decide how the pipeline is built."],
      ["How do you stop people seeing documents they should not?", "By enforcing access in the search, not only in the prompt. Each person’s query can retrieve only what they may open, and customers are kept apart. OWASP warns that weak access control in vector stores can expose sensitive data, and that shared stores can leak context between users (LLM08:2025). We test this with questions that should find nothing."],
      ["How does the system stay current when documents change?", "Through an update pipeline, not a one-off upload. New and edited files are picked up on a schedule you agree, deleted files are removed so they stop appearing in answers, and a freshness report lists what is stale. Without this, a RAG system slowly drifts out of date while still sounding sure."],
      ["What does RAG as a service include, and what drives the cost?", "We build the whole system around your content: source map, question set, ingestion pipeline, index, access rules, scores and dashboard. Cost depends on how many sources there are, how messy and how large the content is, how strict the access rules are, and how accurate answers must be. We quote after the sources are mapped. There are no hidden charges."],
      ["Who builds RAG and knowledge systems for startups?", "Inoveys does, as part of its AI development services, with a Micro-Founder leading each build. Build it in-house if you have strong ML engineers and tidy content. Bring us in when the content is scattered, access rules matter or answers must be checkable, and we stay after launch, or a Micro-Founder joins your team."],
    ],
  },

  book: {
    h2: "Bring your hardest questions. <em>We will show you how the answers get found.</em>",
    p: "A short call with Ayesha, our Chief Revenue Officer. Describe what people ask and where the answers sit today. You leave knowing if RAG fits, what to index first and what the free architecture design covers.",
    steps: [
      ["Share the questions.", "What people ask, who asks, and where the answers are now."],
      ["We map the sources.", "What exists, who owns it and who may see it."],
      ["We hand you a free architecture design.", "How it is built, what ships first and how we would test it."],
    ],
  },
};
