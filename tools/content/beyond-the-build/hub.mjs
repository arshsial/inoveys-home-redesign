// Beyond the Build hub · copy from "Beyond the Build Hub Page" (Google Drive)
const faq = [
  ["What does a go-to-market consultant do?", "Go-to-market consulting means working out who your product is for, what to say to them and which channels to try first, then writing it down as a plan. At Inoveys the same team also helps carry the plan out, in marketing and in sales, and it is the team that built the product."],
  ["Should I hire a go-to-market consultant, an agency or a fractional CMO?", "It depends on what you are missing. A consultant fits if you have people to carry the plan out. An agency fits if the product is clear and you need hands. A fractional CMO fits if you have a team to lead. We fit if the product is built or close and you want one team on both the thinking and the doing. The table above sets it out."],
  ["Do you only work on products you built?", "No. Beyond the Build can run next to a build or on its own. When we did not build the product, we start by reading it the way an engineer would."],
  ["Which should we start with, marketing or sales?", "Start where the stall is. If nobody knows you exist, or cannot tell what you do, start with <a href=\"/beyond-the-build/marketing/\">marketing</a>. If people know you and nobody replies, start with <a href=\"/beyond-the-build/sales/\">sales</a>. If it is both, start with positioning, because both depend on it."],
  ["How long until we get our first customers?", "Nobody honest can give you a date. What we can tell you is what will be written down and what will be running by when."],
  ["What does it cost?", "We cannot give you a number that means anything before we have talked. A short conversation will get you a real answer."],
  ["Do you guarantee meetings or revenue?", "No. We set up the work and the tracking, and we run it with you. We do not book meetings for you and we do not promise numbers."],
  ["Who owns the work when we finish?", "You do."],
];

export default {
  file: "beyond-the-build.html",
  url: "/beyond-the-build/",
  name: "Beyond the Build",
  title: "Go-to-Market Consulting for Software Startups",
  desc: "Beyond the Build is go-to-market consulting from the team that understands what your product does, with two services to carry it out: marketing and sales.",
  crumbs: [["Beyond the Build"]],
  faqItems: faq,
  hero: {
    eyebrow: "Beyond the Build",
    h1: "From built to bought: <em>go-to-market for software startups</em>",
    lead: "Your product is either <a href=\"/services/mvp-development/\">built, or close</a>. Now it needs customers. Beyond the Build is go-to-market consulting from the team that understands what your product does, with two services to carry it out: marketing and sales. We tell you plainly if someone else would serve you better.",
    image: "assets/img/services/os-marketing.jpg",
    primary: ["Book a go-to-market call", "CALENDLY"],
    second: ["See the two services ↓", "#two-services"],
    strip: ["<b>2</b> services: Marketing and Sales", "<b>1</b> point of contact", "An honest fit check first"],
  },
  sections: [
    { type: "cards", id: "overview", label: "The problem we solve",
      h2: "A shipped product <em>is not a sold product.</em>",
      p: "Months of building, one launch post, then silence. The product was good. The people who needed it never found out, or found out and could not tell what it did.",
      items: [
        ["A launch nobody noticed.", "Nobody who needed it knew it existed, because nobody said it to them in the right place."],
        ["A pitch that changes every call.", "Each conversation explains the product a little differently, and the buyer notices before you do."],
        ["A demo that shows every button.", "The buyer needed to see the one thing that matters. The recording showed the whole menu."],
      ],
      numbers: [
        ["61%", "The average score of 370 UK B2B tech startups on a 15-criterion test of whether a buyer can understand what they sell, in an audit published in December 2026. Funding made no difference to the score.", "Fast Growth Advisors with Positive, reported by IT Brief UK, 3 December 2026. The authors wrote the test themselves."],
        ["64%", "The share of founders who named go-to-market execution as their top concern in the 2025 Startup Benchmarks Report.", "Visible.vc with High Alpha. Self-reported."],
      ],
      note: "Raising money does not teach a buyer what you sell. That part is its own job." },

    { type: "cards", dark: true, label: "Why us",
      h2: "The hand-over is where <em>the story gets lost.</em>",
      p: [
        "Outside help starts the same way. A week of questions: what does it do, what does it not do, why is that feature there. Someone on your team answers, in a hurry, and the answer becomes the pitch.",
        "We skip that week when we built the product, because we were in the room. When we did not, we start by reading it the way an engineer would: what it does, what it does not, and what can be shown without stretching the truth.",
        "The people who tell the story and the people who built the thing end up in one conversation. That is a short list of advantages, and the list is the point.",
      ],
      items: [
        ["You explain the product once.", "Not to a strategist, then a copywriter, then a salesperson."],
        ["The claims match the product.", "Nothing in a headline or a sequence that the product cannot do on a Tuesday afternoon."],
        ["Product and launch are one decision.", "If a feature is hurting the launch, the person who can cut it is in the same call."],
      ],
      note: "If what you need is outside what we do well, we will say so and point you elsewhere.",
      link: ["How a Micro-Founder works", "/hire-micro-founders/"] },

    { type: "choose", id: "two-services", white: true, label: "What’s inside",
      h2: "Two services. <em>Start with the one that is stuck.</em>",
      p: "Each runs next to a build or on its own. Think of them as product launch services that start before launch day and carry on after it. Tell us where you are and we will suggest where to start.",
      chips: [["Nobody knows we exist", "Marketing", "/beyond-the-build/marketing/"], ["People know us. Nobody replies", "Sales", "/beyond-the-build/sales/"], ["Not sure which", "Book the call", "CALENDLY"]],
      items: [
        { h3: "Marketing", line: "Make people understand it. Brand, story and positioning for a launch, the research behind them, and the work that gets you found in Google and in AI answers.",
          inside: ["Brand Identity", "Brand Story and Narrative", "Launch Positioning and Messaging", "Market and Competitor Research", "SEO, AEO and GEO Research and Content", "LinkedIn Marketing and Strategy", "Content Calendars for LinkedIn", "AI-Powered Content Studio (demo videos, short-form video, graphics, motion, editing)"],
          fits: "The product works and the market has not heard of it, or has heard and cannot tell what it does.",
          link: ["Explore Marketing", "/beyond-the-build/marketing/"] },
        { h3: "Sales", line: "Make people answer. Outbound set up properly with you, so you can win your first customers before you hire a sales team.",
          inside: ["Sales Strategy and ICPs", "Messaging Templates and Sequences", "Outbound Campaign Setup", "Outreach Tracker and Reply Dashboard", "AI GTM Engineering", "ICP Data Research and Lead Lists", "Multichannel Outreach Strategy", "Email Marketing, SMS Marketing and Cold Calling"],
          fits: "People know you exist, but there is no steady line of conversations.",
          link: ["Explore Sales", "/beyond-the-build/sales/"] },
      ],
      note: "We set the work up and run it with you. We do not book meetings for you, and we do not promise a count." },

    { type: "cards", dark: true, label: "How it runs",
      h2: "The same five questions <em>we ask before a build.</em>",
      p: "Go-to-market strategy consulting usually starts with a deck. Ours starts with five questions, in this order, and nothing gets written before question one has an answer.",
      items: [
        ["Who is it for?", "Name the buyer, not the market."],
        ["What problem does it solve?", "In their words, not ours."],
        ["How will you know it is working?", "Choose the signal before the campaign: replies, sign-ups, calls held. Whichever fits your stage."],
        ["What do we say now?", "One message for this stage of the product. Not the whole roadmap."],
        ["What can wait?", "Most of the list. Deciding that is half the work."],
      ],
      link: ["How We Work", "/methodology/"] },

    { type: "table", rowHi: true, label: "Compared",
      h2: "Go-to-market consultant, agency or fractional CMO? <em>Where we fit.</em>",
      p: "If you have been searching for go-to-market consulting, a go-to-market agency or a fractional CMO, here is the honest difference. We are a bit of each, and none of them exactly.",
      head: ["Option", "What you get", "Fits when", "Watch out for"],
      rows: [
        ["Go-to-market consultant", "A plan: who to sell to, what to say, which channels first", "You have people who will carry the plan out", "A plan on paper and nobody to run it"],
        ["Agency", "Output at volume: content, campaigns, outbound", "The product is clear and you need hands", "It learns your product second-hand, and needs a tight brief"],
        ["Fractional CMO", "Part-time marketing leadership", "You have a team to lead", "Leadership with no one to do the work"],
        ["In-house hire", "Someone who is yours, full time", "You know the role and can wait for them to ramp up", "Slow to hire; one person rarely covers brand, outbound and content"],
        ["Inoveys, Beyond the Build", "The thinking and the doing from the team that built the product", "The product is built or close, and you want one partner", "We are a young company, not a large bench"],
      ],
      note: "It is not either-or. Some founders use us to write the plan and then hire the person to run it. That is a fine use of us." },

    { type: "cards", dark: true, label: "What you have in your hands",
      h2: "Three months from now, <em>you could hold three things.</em>",
      items: [
        ["Month 01 · Written down.", "Who it is for, what you say to them, and who else is saying something similar. In a document you own."],
        ["Month 02 · Running.", "One channel, set up properly, with a way to see what is happening in it."],
        ["Month 03 · Reviewed.", "What worked, what did not, and what to do next, with the reasons."],
      ] },

    { type: "cards", white: true, label: "Straight talk",
      h2: "Three things <em>we will not promise.</em>",
      items: [
        ["A number of meetings.", "We set up your outbound and your reply desk. We do not book meetings, and we will not sell you a count."],
        ["First customers by a date.", "Anyone who promises it has not met your market."],
        ["A ranking, or a mention in an AI answer.", "Those are not ours to give. We can make you easy to find and easy to quote."],
      ],
      note: "What we will do is say plainly if someone else would serve you better." },

    { type: "cards", dark: true, label: "We do this to ourselves first",
      h2: "The work we sell is <em>the work we do on Inoveys.</em>",
      p: ["The copy on this site follows a written keyword plan with one owner for every phrase. This page was written after the research, not before. Our own outbound runs through a reply tracker we built. We would not sell you a method we had not used on ourselves."],
      link: ["See our work", "/our-work/"] },

    { type: "person", label: "The people",
      h2: "One conversation, <em>then the person who does the work.</em>",
      card: "Chief Revenue Officer. Your first conversation. She reads every message herself." },

    { type: "faq", label: "Questions", h2: "What founders ask <em>before they start.</em>", items: faq },

    { type: "band", h2: "Tell us where you are. <em>We will tell you if we fit.</em>",
      p: "Ayesha reads every message herself and usually replies within one business day.",
      primary: ["Book a go-to-market call", "CALENDLY"], second: ["Message Ayesha directly", "/contact/"] },
  ],
};
