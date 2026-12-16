// Computer Vision & Machine Learning · copy from "Computer Vision ML Page" (Google Drive)
export default {
  slug: "computer-vision-machine-learning",
  name: "Computer Vision & Machine Learning",
  parentName: "AI Development",
  title: "Computer Vision & Machine Learning Development Company",
  desc: "Computer vision and machine learning development: models that read photos, video and your own data, built from images taken in real conditions and tested against a simple baseline first.",
  image: "assets/img/services/ai-robot.jpg",
  heroTitle: "Computer vision development for models that work <em>where the camera actually is</em>",
  lead: "We build models that read photos, video and your own data: tagging, counting, checking quality, enhancing media and forecasting. A Micro-Founder starts from images taken in real conditions, and tries the simple option before any model. For founders and product teams in the US, UK, Saudi Arabia and the UAE.",
  heroCta2: "See what we build",
  strip: ["Built from your real images", "Simple option tried first", "Scored by condition", "No hidden charges"],
  formQ: "What should the model see, or predict?",

  def: {
    h2: "The photos you test on are not <em>the photos you will get.</em>",
    p: [
      "Computer vision teaches software to make sense of images and video: what is in a picture, where it is, whether it is good enough to use. Machine learning is the wider toolkit behind it, and it also covers predictions from your own data, such as forecasts and risk scores. Whether you hire a computer vision development company or a machine learning development company, the question to ask is the same: will the model still work outside the lab?",
      "So we start from <span class=\"hl\">images captured the way your users or cameras will capture them</span>, bad light and odd angles included. We try a simple option first, build the model only if it beats it, and report errors by condition, not as one proud number.",
    ],
    fit: [
      "The input is images, video or a steady stream of your own data.",
      "A person can look at an example and say whether the answer is right.",
      "You can get a few hundred real examples, the bad ones included.",
      "A wrong answer has a known cost, and you can say what an acceptable error rate is.",
    ],
    notFit: [
      "The input is pages of text or forms. See <a href=\"/services/ai-development/document-ai-ocr/\">Document AI &amp; OCR</a>.",
      "A few fixed rules would do the job. We will say so, and not sell you a model.",
      "The use is one the law bans or restricts, such as emotion recognition at work.",
    ],
    stats: [
      ["11% to 14%", "When researchers rebuilt the ImageNet test set by the original method, every model tested got less accurate, by 11% to 14%. The new images were only slightly harder.", "Recht et al., ICML 2019"],
      ["About 3%", "The test sets of 10 widely used datasets contained about 3% wrong labels on average, and 6% of the ImageNet validation set. A model can be scored against wrong answers.", "Northcutt et al., NeurIPS 2021"],
      ["2 Feb 2025", "Since this date the EU AI Act bans some vision uses outright, including emotion recognition in workplaces and schools and building face databases by untargeted scraping.", "EU AI Act Article 5 and the Commission’s guidelines, 4 February 2025"],
    ],
    note: "Test on the real thing, check the labels, and know the legal line before you build.",
  },

  build: {
    h2: "Six things a model can do <em>for your product.</em>",
    p: "Pick by what the model has to see or predict.",
    items: [
      ["tag", "Image tagging and sorting", "Photos labelled by what they show, so your team and your search can find them."],
      ["target", "Detection and counting", "Objects found and counted in photos or video, such as items on a shelf or vehicles at a gate."],
      ["image", "Photo and video enhancement", "Cleaner photos, effects and filters built into your own app and fast enough to feel native."],
      ["check", "Quality checks on uploads", "Blurred, dark or wrong pictures caught at the moment of upload, before a person has to ask again."],
      ["chart", "Forecasts and scores from your data", "Demand, churn or risk predictions from your own records, with the reasons visible to your team."],
      ["gauge", "Watching a model after launch", "Live results sampled and scored every week, so a drift is caught before customers notice."],
    ],
  },

  uses: {
    h2: "Where the camera or the data <em>already exists.</em>",
    p: "Healthcare and fintech first, because errors cost most there and every result needs a person who can overrule it.",
    items: [
      ["assets/img/work-emr.jpg", "Healthcare &amp; healthtech", "Image quality checks and sorting for staff", "Check that photos and scans sent by patients are usable, and sort them for the right team. Every clinical judgement stays with clinicians, and whether a product counts as regulated medical software is for your regulatory team to decide."],
      ["assets/img/work-kyc.jpg", "Fintech &amp; financial services", "Photo checks and risk scores a person can overrule", "Check that an ID photo is usable before it reaches a reviewer, and score transaction patterns from your own records. A named person makes the decision, and your compliance team sets the limits."],
      ["assets/img/industries/ecommerce.jpg", "E-commerce &amp; retail", "Product photos, catalogue tags and demand forecasts", "Tag and clean thousands of product images, and forecast what will sell from your own order history."],
      ["assets/img/industries/media.jpg", "Consumer &amp; media apps", "Photo and video effects inside the product", "Enhancement, effects and filters that run in your own backend, not in a separate tool beside it, so the feature feels like part of the app."],
    ],
  },

  how: {
    h2: "Start with real images. <em>Try the simple thing first.</em>",
    p: "A model that works on clean examples proves little. We begin with the messy ones.",
    lead: {
      h3: "The engineer who has put vision inside a live product.",
      p: "A model has to live next to everything else: the app, the queue, the users who upload odd pictures at odd hours. That person decides what the model must do, what it must never do, and when it is not needed at all. They begin with the five questions.",
      qs: [
        ["Who are your users?", "Who takes the pictures, with what device, and who relies on the answer?"],
        ["What problem are you solving?", "Cost, speed, missed cases, or a feature you cannot offer yet?"],
        ["How will success be measured?", "Errors by condition, cost of each kind of error, and time saved."],
        ["What should be built now?", "One task, one kind of image, one place it runs."],
        ["What can wait?", "Other image types, extra labels and a second site."],
      ],
    },
    steps: [
      ["Look at the real images", "Before any code", "A few hundred photos or clips from the real camera, place and light, including the poor ones.", "Image sample"],
      ["Try the simple option first", "Before any code", "Rules, an existing model or no model at all. If that is enough, we say so. If not, it becomes the bar to beat.", "Baseline result"],
      ["Label the hard cases", "First build", "We label what the model is likely to get wrong. A second person checks the labels, because wrong labels teach wrong lessons.", "Checked labels"],
      ["Test where the camera is", "Before launch", "We hold back images from the real setting and report errors by light, angle and device, not as one average.", "Scores by condition"],
      ["Watch it, then retrain", "After launch", "Each week we sample live results and score them. When scores slip, we retrain on what changed.", "Weekly score and retrain plan"],
    ],
  },

  get: {
    h2: "A model you can test, <em>and a record of what it saw.</em>",
    p: "Each item can be re-run, scored or replaced.",
    link: "How a build runs",
    items: [
      ["An image sample", "The real photos or clips we worked from, sorted by condition."],
      ["A baseline result", "What a simple option achieves, so the model has a bar to beat."],
      ["A working model in your product", "Running where you need it, in your app, backend or on a device."],
      ["Scores by condition", "How often it is right in good light, poor light, and each device or angle."],
      ["A labelled test set", "Checked examples you own and can re-run after every change."],
      ["A weekly score and retrain plan", "What slipped, what changed in the world, and when to retrain."],
    ],
  },

  tech: {
    h2: "What our vision and ML systems <em>run on.</em>",
    p: "We pick the model family by testing on your images, not by fashion.",
    groups: [
      ["Models and training", ["PyTorch", "OpenAI", "Claude"]],
      ["Backend and pipelines", ["Python (FastAPI, Django)", "Node.js", "NestJS", "Temporal"]],
      ["Data", ["PostgreSQL", "MongoDB", "Redis", "Supabase"]],
      ["Cloud", ["AWS", "Google Cloud", "Azure", "Docker", "Kubernetes"]],
    ],
  },

  work: {
    h2: "Vision and ML problems <em>we have already worked on.</em>",
    p: "One is a vision project. One is the machine learning infrastructure around a product.",
    items: [
      ["Vision in the product · Consumer app", "Effects that feel native, not bolted on", "Suuvo is a social and creator platform with live streaming. A separate AI service would have felt like a widget, so we built photo enhancement and full-body visual effects into the app’s own backend and media pipeline, fast enough for real user content.", "Suuvo"],
      ["ML infrastructure · Consumer privacy", "The backend a model has to live in", "Cloaked is a consumer privacy platform. We worked on the Python and FastAPI backend and the AI and ML infrastructure under it, so long-running jobs ran away from the live request and the product stayed responsive.", "Cloaked"],
    ],
  },

  banner: {
    img: "assets/img/pages/tech-dark-workstation.jpg",
    h2: "What should the camera, or the data, tell you? <em>Show us some.</em>",
    p: "Send a few hundred real images or a sample of your data, bad ones included. We will tell you whether a model is needed, what it could realistically do, and what a first version would cover.",
  },

  more: {
    label: "More from AI Development",
    h2: "Seeing is one job. <em>Check the others.</em>",
    p: "Not every problem starts with a picture. This is how to tell, and where the rest sit.",
    items: [
      ["scan", "Document AI & OCR", "Pick this if the input is scanned pages, forms or PDFs.", "/services/ai-development/document-ai-ocr/"],
      ["flow", "AI Workflow Automation", "Pick this if the data is clean and the job is routing, approving and chasing.", "/services/ai-development/ai-workflow-automation/"],
      ["agent", "AI Agent Development", "Pick this if the software must decide its next move across your tools.", "/services/ai-agent-development/"],
      ["chat", "AI Chatbot Development", "Pick this if the work starts as a typed conversation.", "/services/ai-chatbot-development/"],
      ["mic", "Voice AI & Conversational AI", "Pick this if the work starts as a phone call.", "/services/ai-development/voice-ai-conversational-ai/"],
      ["doc", "RAG & Knowledge Systems", "Pick this if the job is answering from a large library with sources.", "/services/rag-knowledge-systems/"],
      ["spark", "Generative AI & LLM Development", "Pick this if the output is new writing rather than a label or a number.", "/services/generative-ai-llm-development/"],
    ],
    dark: { h3: "AI Development", p: "All eight AI services, side by side.", href: "/services/ai-development/" },
    note: "Want this skill on your own staff? A Micro-Founder can join them. <a href=\"/hire-micro-founders/\">Hire Micro-Founders →</a>",
  },

  faq: {
    h2: "Questions about <em>computer vision and machine learning.</em>",
    items: [
      ["What does a computer vision development company do, and how is machine learning different?", "It builds models that find patterns software can act on: what is in an image, where it is, whether it is usable, or what is likely to happen next from your own data. What matters more than the model is the real-image sample, the simple baseline it must beat, and the tests that show where it fails. That is how we work."],
      ["How much data do we need?", "Fewer images than most people expect to judge feasibility, and more to train something reliable. A few hundred real examples, bad ones included, are enough to tell whether a model is needed and what it could do. After that, what you need depends on how varied your conditions are. We say so before you pay for collection."],
      ["Do we need machine learning, or would rules do?", "Sometimes rules do. If a fixed check handles nearly every case, a model adds cost and a new way to fail. We try the simple option first and keep its result as the bar. We recommend a model only when it beats that bar on your real images."],
      ["How accurate will it be?", "It depends on the task and on the conditions, so we report accuracy by light, angle and device, not as one number. Researchers who rebuilt a standard test set found every model tested lost 11% to 14% accuracy. Wrong labels in test sets can also mislead. That is why we test your own images, with labels a second person has checked."],
      ["Can it run on a phone or camera, or does it need a server?", "Either can work. Running on the device is quicker and keeps images private. Running on a server allows bigger models and easier updates. The choice depends on speed, connection, privacy and cost, and we test both on your use case before committing."],
      ["Are there legal limits on using computer vision?", "Yes, and they differ by country. In the EU, some uses of vision AI have been banned since 2 February 2025, including emotion recognition in workplaces and schools and building face databases by untargeted scraping. Privacy law applies to images of people almost everywhere. We say early if an idea sits near a line, and we do not build banned uses. Not legal advice."],
      ["What does a computer vision project cost?", "What drives cost: how many kinds of image, how varied the conditions, how much labelling is needed, where the model runs, and how it connects to your product. We quote after the free architecture design, once we have seen your images. No hidden charges."],
    ],
  },

  book: {
    h2: "Bring some images. <em>Leave with a plan.</em>",
    p: "Ayesha, our Chief Revenue Officer, runs the call. Tell her what the camera or the data should show. You leave knowing whether a model is needed, what it could realistically do, and what the free design covers.",
    steps: [
      ["Describe the task.", "What should it see or predict, and what does a mistake cost you?"],
      ["We look at real examples.", "Good, poor and odd ones."],
      ["We hand you a free architecture design.", "The baseline, the model and a pilot plan."],
    ],
  },
};
