// Inoveys — static page builder
// ------------------------------------------------------------
// Generates every inner page from one shared header / footer so the nav
// only has to be edited in one place, and syncs that header/footer into
// index.html (the home page keeps its own hand-built body).
//
//   node tools/build-pages.mjs
//
// URL map (local file  ->  live URL on inoveys.com):
//   index.html          -> /
//   services.html       -> /services
//   who-we-are.html     -> /who-we-are
//   what-we-build.html  -> /what-we-build
//   how-we-work.html    -> /how-we-work
//   our-work.html       -> /our-work
//   the-people.html     -> /the-people
//   contact.html        -> /contact
//   faqs.html           -> /resources/faqs
//   blog.html           -> /resources/blog
//   careers.html        -> /resources/careers
// ------------------------------------------------------------
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const P = {
  home: "index.html", services: "services.html", who: "who-we-are.html", build: "what-we-build.html", how: "how-we-work.html",
  work: "our-work.html", people: "the-people.html", contact: "contact.html",
  faqs: "faqs.html", blog: "blog.html", careers: "careers.html",
};
const SOCIAL = {
  linkedin: "https://www.linkedin.com/company/https-www.inoveys.com-/",
  instagram: "https://www.instagram.com/inoveys.official",
  facebook: "https://www.facebook.com/share/1YLNKexy97/",
};
const EMAIL = "ayesha@inoveys.com";
const PHONE = "+92 348 4947699";
const PHONE_TEL = "+923484947699";
const CALENDLY = "https://calendly.com/ayesha-inoveys/30min";

// pick the first image that exists and isn't a truncated download
const img = (...cands) => {
  for (const c of cands) {
    const f = path.join(ROOT, c);
    if (fs.existsSync(f) && fs.statSync(f).size > 60_000) return c;
  }
  return cands[cands.length - 1];
};

const SPRITE = `  <svg width="0" height="0" style="position:absolute" aria-hidden="true">
    <symbol id="i-arrow" viewBox="0 0 24 24"><path d="M4 12h15M13 5.5 19.5 12 13 18.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></symbol>
    <symbol id="i-arrow-up" viewBox="0 0 24 24"><path d="M7 17 17 7M8.5 7H17v8.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></symbol>
    <symbol id="i-check" viewBox="0 0 24 24"><path d="m5 12.5 4.2 4.2L19 7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></symbol>
    <symbol id="i-mark" viewBox="0 0 40 40"><rect x="2" y="2" width="16" height="16" rx="2.5"/><rect x="22" y="2" width="16" height="16" rx="2.5"/><rect x="2" y="22" width="16" height="16" rx="2.5"/></symbol>
    <symbol id="i-link" viewBox="0 0 24 24"><path d="M10 14a4.5 4.5 0 0 0 6.4 0l3-3a4.5 4.5 0 0 0-6.4-6.4l-1 1M14 10a4.5 4.5 0 0 0-6.4 0l-3 3a4.5 4.5 0 0 0 6.4 6.4l1-1" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></symbol>
  </svg>`;

const ARROW = `<span class="btn__icon"><svg><use href="#i-arrow"/></svg></span>`;
const btn = (label, href, cls = "btn--lime btn--lg") => `<a class="btn ${cls}" href="${href}"><span class="btn__label">${label}</span>${ARROW}</a>`;
const linkArrow = (label, href) => `<a class="link-arrow" href="${href}">${label} <svg><use href="#i-arrow"/></svg></a>`;
const label = (idx, text) => `<div class="label" data-reveal>${idx ? `<span class="label__idx">${idx}</span>` : ""}${text}</div>`;
const n2 = (n) => String(n).padStart(2, "0");
const FAQ_SOURCES = []; // filled by svcDetail and docPage, read by the FAQ page

/* ---------------- shared chrome ---------------- */

/* Services mega-menu: main services -> sub-services.
   Sub-service pages don't exist yet, so each sub links to its category's `href`.
   When a page is built, write the sub as [label, "page.html"] instead of a plain string. */
const SERVICE_MENU = [
  { id: "ai-development", dir: "ai-development", title: "AI Development", short: "Intelligent agents, LLM applications and AI-powered automation.", href: "services.html#ai",
    icon: '<path fill-rule="evenodd" d="M9 2.5a1 1 0 0 1 1 1V5h4V3.5a1 1 0 1 1 2 0V5h1a2 2 0 0 1 2 2v1h1.5a1 1 0 1 1 0 2H19v4h1.5a1 1 0 1 1 0 2H19v1a2 2 0 0 1-2 2h-1v1.5a1 1 0 1 1-2 0V19h-4v1.5a1 1 0 1 1-2 0V19H7a2 2 0 0 1-2-2v-1H3.5a1 1 0 1 1 0-2H5v-4H3.5a1 1 0 1 1 0-2H5V7a2 2 0 0 1 2-2h1V3.5a1 1 0 0 1 1-1zM9.5 9.5v5h5v-5h-5z"/>',
    subs: ["AI Agent Development", "Generative AI & LLM Development", "RAG & Knowledge Systems", "AI Chatbot Development", "Voice AI & Conversational AI", "AI Workflow Automation", "Document AI & OCR", "Computer Vision & Machine Learning"] },
  { id: "software-development", dir: "software-development", title: "Software Development", short: "Custom, scalable software built around real business needs.", href: "services.html#web",
    icon: '<path fill-rule="evenodd" d="M3 6a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v12a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3V6zm2 3v9a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V9H5z"/><path d="M10.3 11.3a1 1 0 0 1 0 1.4L9 14l1.3 1.3a1 1 0 1 1-1.4 1.4l-2-2a1 1 0 0 1 0-1.4l2-2a1 1 0 0 1 1.4 0zm3.4 0a1 1 0 0 1 1.4 0l2 2a1 1 0 0 1 0 1.4l-2 2a1 1 0 1 1-1.4-1.4L15 14l-1.3-1.3a1 1 0 0 1 0-1.4z"/>',
    subs: ["Custom Software Development", "Web Application Development", "SaaS Product Development", "MVP Development", "Frontend Development", "Backend & API Development", "Third-Party API Integrations", "Software Modernization"] },
  { id: "cloud-data-devops", dir: "cloud-data-devops", title: "Cloud, Data & DevOps", short: "Reliable infrastructure, data pipelines and production-ready systems.", href: "services.html#cloud",
    icon: '<path d="M12.5 4a6.5 6.5 0 0 1 6.2 4.6A5.5 5.5 0 0 1 17.5 20H7A6 6 0 0 1 5.9 8.1 6.5 6.5 0 0 1 12.5 4z"/>',
    subs: ["Cloud Architecture & Deployment", "DevOps & CI/CD", "AWS, Azure & GCP Solutions", "Data Engineering & ETL", "Data Analytics & BI", "MLOps & LLMOps", "Kubernetes & Containerization", "Cloud Security & Monitoring"] },
  { id: "micro-founders", title: "Micro-Founders", short: "A senior engineer or AI expert embedded in your team.", href: "how-we-work.html#models",
    icon: '<circle cx="12" cy="7.5" r="4.2"/><path d="M3.9 19.9C4.6 15.8 8 13.4 12 13.4s7.4 2.4 8.1 6.5a1.3 1.3 0 0 1-1.3 1.6H5.2a1.3 1.3 0 0 1-1.3-1.6z"/>',
    blurb: "Senior engineers and AI specialists who own your product like a co-founder would. They join your standups and tools, shape scope and stay accountable for the result, on a flexible monthly arrangement.",
    subs: [] },
  { id: "others", title: "Others", short: "Marketing, sales and video editing support.", href: "contact.html",
    icon: '<rect x="3" y="3" width="8" height="8" rx="2.2"/><rect x="13" y="3" width="8" height="8" rx="2.2"/><rect x="3" y="13" width="8" height="8" rx="2.2"/><path d="M17 13a1.1 1.1 0 0 1 1.1 1.1v1.8h1.8a1.1 1.1 0 1 1 0 2.2h-1.8v1.8a1.1 1.1 0 1 1-2.2 0v-1.8h-1.8a1.1 1.1 0 1 1 0-2.2h1.8v-1.8A1.1 1.1 0 0 1 17 13z"/>',
    subs: ["Marketing Services", "Sales Services", "Video Editing Services"] },
];

/* One-line description under each sub-service in the mega-menu (keyed by the sub's label). */
const SUB_DESC = {
  "AI Agent Development": "Agents that plan, act and work inside your tools",
  "Generative AI & LLM Development": "Custom LLM apps, fine-tuning and prompt pipelines",
  "RAG & Knowledge Systems": "Answers grounded in your own documents and data",
  "AI Chatbot Development": "Support and sales bots that resolve, not deflect",
  "Voice AI & Conversational AI": "Voice agents for calls, bookings and support",
  "AI Workflow Automation": "Repetitive back-office work, handled end to end",
  "Document AI & OCR": "Extract, classify and verify data from documents",
  "Computer Vision & Machine Learning": "Image, video and predictive models in production",
  "Custom Software Development": "Built around how your business actually runs",
  "Web Application Development": "Fast, secure web apps, from portal to platform",
  "SaaS Product Development": "Multi-tenant products with billing, roles and scale",
  "MVP Development": "A launchable first version, scoped to prove the idea",
  "Frontend Development": "React and Next.js interfaces that feel instant",
  "Backend & API Development": "Secure APIs, microservices and business logic",
  "Third-Party API Integrations": "Payments, CRMs and tools wired into one system",
  "Software Modernization": "Legacy systems moved to a modern, AI-ready stack",
  "Cloud Architecture & Deployment": "Infrastructure designed for uptime and cost control",
  "DevOps & CI/CD": "Automated pipelines that ship safely, every day",
  "AWS, Azure & GCP Solutions": "Setup, migration and tuning on the major clouds",
  "Data Engineering & ETL": "Clean pipelines that move data where it's needed",
  "Data Analytics & BI": "Dashboards and reports your team actually uses",
  "MLOps & LLMOps": "Deploy, monitor and improve models in production",
  "Kubernetes & Containerization": "Portable, scalable workloads on Docker and K8s",
  "Cloud Security & Monitoring": "Access control, alerts and audits from day one",
  "Marketing Services": "Campaigns, content and growth for your launch",
  "Sales Services": "Outreach and pipeline support to win early customers",
  "Video Editing Services": "Product demos, explainers and social video",
};
/* "Technology" column of the mega-menu: a short pick from the home page's full stack (#technologies). */
const MEGA_TECH = ["React.js", "Next.js", "Angular", "Vue.js", "Node.js", "Python", ".NET", "TypeScript", "Swift", "Kotlin", "Flutter", "OpenAI", "LangChain", "AWS", "Docker", "PostgreSQL"];
const amp = (s) => s.replace(/&(?!amp;)/g, "&amp;");

/* Each main service and sub-service has its own planned page (flat file, e.g. ai-agent-development.html).
   Until that file exists the link falls back to the category's "href", so nothing 404s.
   Build a page with the planned file name and re-run the script: the menu links to it automatically. */
const slugify = (t) => t.toLowerCase().replace(/&/g, " and ").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const pageOr = (file, fallback) => (fs.existsSync(path.join(ROOT, file)) ? file : fallback);
const catPage = (c) => (c.id === "others" ? "other-services.html" : c.id + ".html");
const catHref = (c) => pageOr(catPage(c), c.href);
/* sub-service file names follow the content docs' URL slugs (inoveys.com/services/<dir>/<slug>/) */
const SUB_SLUG = {
  "Generative AI & LLM Development": "generative-ai-llm-development", "RAG & Knowledge Systems": "rag-knowledge-systems",
  "Voice AI & Conversational AI": "voice-ai-conversational-ai", "Document AI & OCR": "document-ai-ocr",
  "Computer Vision & Machine Learning": "computer-vision-machine-learning",
  "SaaS Product Development": "saas-development", "Frontend Development": "frontend", "Backend & API Development": "backend-api",
  "Third-Party API Integrations": "api-integrations",
  "Cloud Architecture & Deployment": "cloud-architecture", "DevOps & CI/CD": "devops-cicd", "AWS, Azure & GCP Solutions": "aws-azure-gcp",
  "Data Engineering & ETL": "data-engineering", "Data Analytics & BI": "analytics-bi", "MLOps & LLMOps": "mlops-llmops",
  "Kubernetes & Containerization": "kubernetes", "Cloud Security & Monitoring": "cloud-security",
};
const subSlug = (label) => SUB_SLUG[label] || slugify(label);
const hasDoc = (c, label) => fs.existsSync(path.join(ROOT, "tools/content", c.dir, subSlug(label) + ".mjs"));
const subHref = (c, label) => c.dir && hasDoc(c, label) ? `${c.dir}/${subSlug(label)}.html` : pageOr(slugify(label) + ".html", fs.existsSync(path.join(ROOT, catPage(c))) ? catPage(c) + "#" + slugify(label) : c.href);

function header(active) {
  const nav = [["who", "Who We Are"], ["services", "Services"], ["build", "What We Build"], ["how", "How We Work"], ["work", "Our Work"], ["people", "The People"]];
  const res = [["faqs", "FAQs", "Answers to what founders ask first", '<path fill-rule="evenodd" d="M12 2a10 10 0 1 1 0 20 10 10 0 0 1 0-20zm-.1 4.8c-1.7 0-3.1 1-3.4 2.6a1 1 0 0 0 2 .4c.1-.6.7-1 1.4-1 .9 0 1.5.6 1.5 1.3 0 .5-.2.8-.9 1.3-.9.6-1.6 1.4-1.6 2.6v.2a1 1 0 0 0 2 0V14c0-.4.2-.6.8-1 .9-.6 1.7-1.4 1.7-2.8 0-1.9-1.6-3.4-3.5-3.4zM12 16.2a1.25 1.25 0 1 0 0 2.5 1.25 1.25 0 0 0 0-2.5z"/>', "assets/img/pages/faq-explaining.jpg"],
               ["blog", "Blog", "Notes on building AI products", '<path fill-rule="evenodd" d="M6 2h7.2c.5 0 1 .2 1.4.6l4.8 4.8c.4.4.6.9.6 1.4V20a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zm2 11a1 1 0 1 0 0 2h8a1 1 0 1 0 0-2H8zm0 4a1 1 0 1 0 0 2h5a1 1 0 1 0 0-2H8zm5-13.2V8a1 1 0 0 0 1 1h4.2L13 3.8z"/>', "assets/img/pages/blog-writing.jpg"],
               ["careers", "Careers", "Join a senior, founder-led team", '<path fill-rule="evenodd" d="M9 3h6a2 2 0 0 1 2 2v1h3a2 2 0 0 1 2 2v3a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V8a2 2 0 0 1 2-2h3V5a2 2 0 0 1 2-2zm0 2v1h6V5H9z"/><path d="M2 14.6c0-.3.3-.6.6-.6H10v.8c0 .7.5 1.2 1.2 1.2h1.6c.7 0 1.2-.5 1.2-1.2V14h7.4c.3 0 .6.3.6.6V19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-4.4z"/>', "assets/img/pages/tech-team-office.jpg"]];
  const isRes = ["faqs", "blog", "careers"].includes(active);
  const cur = (k) => (k === active ? ' is-active" aria-current="page' : "");
  return `  <!-- Header -->
  <header class="header" data-header data-theme-current="dark">
    <div class="container header__inner">
      <a href="${P.home}" class="logo" aria-label="Inoveys — home">
        <svg class="logo__mark" viewBox="0 0 40 40" aria-hidden="true"><use href="#i-mark"/><rect class="logo__lime" x="24.5" y="24.5" width="11" height="11" rx="1.8"/></svg>
        <span class="logo__word">inoveys<i>.</i></span>
      </a>
      <nav class="nav" aria-label="Primary">
${nav.filter(([k]) => k === "who").map(([k, t]) => `        <a class="nav__link${cur(k)}" href="${P[k]}"><span data-text="${t}">${t}</span></a>`).join("\n")}
        <div class="nav__drop nav__drop--mega" data-dropdown data-mega>
          <a class="nav__link nav__drop-btn${active === "services" ? ' is-active" aria-current="page' : ""}" href="${P.services}" aria-expanded="false" aria-controls="nav-services" aria-haspopup="true">
            <span data-text="Services">Services</span>
            <svg class="nav__chev" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
          </a>
          <div class="nav__menu mega" id="nav-services">
            <div class="mega__wrap container">
              <div class="mega__cats">
${SERVICE_MENU.map((c, i) => `                <a class="mega__cat${i === 0 ? " is-active" : ""}" href="${catHref(c)}" data-mega-cat="${c.id}">${amp(c.title)}</a>`).join("\n")}
                <a class="mega__all" href="${P.services}">All Services</a>
              </div>
              <div class="mega__panels">
${SERVICE_MENU.map((c, i) => `                <div class="mega__panel${i === 0 ? " is-active" : ""}" data-mega-panel="${c.id}">
${c.blurb ? `                  <p class="mega__blurb">${c.blurb}</p>\n` : ""}${c.subs.length ? `                  <ul class="mega__subs">
${c.subs.map((sub) => { const [label, href] = Array.isArray(sub) ? sub : [sub, subHref(c, sub)]; return `                    <li><a href="${href}"><b>${amp(label)}</b>${SUB_DESC[label] ? `<small>${SUB_DESC[label]}</small>` : ""}</a></li>`; }).join("\n")}
                  </ul>\n` : ""}                  <a class="mega__more" href="${catHref(c)}">${c.id === "micro-founders" ? "Embed a micro-founder" : c.id === "others" ? "Talk to us about it" : "Explore " + amp(c.title)} <svg aria-hidden="true"><use href="#i-arrow"/></svg></a>
                </div>`).join("\n")}
              </div>
              <aside class="mega__aside">
                <p class="mega__aside-title">Technology</p>
                <ul class="mega__tech">
${MEGA_TECH.map((t) => `                  <li>${t}</li>`).join("\n")}
                </ul>
                <a class="mega__cta" href="${CALENDLY}"><small>Not sure where to start?</small><b>Book a free 30-minute call</b><svg aria-hidden="true"><use href="#i-arrow"/></svg></a>
              </aside>
            </div>
          </div>
        </div>
${nav.filter(([k]) => k !== "who" && k !== "services").map(([k, t]) => `        <a class="nav__link${cur(k)}" href="${P[k]}"><span data-text="${t}">${t}</span></a>`).join("\n")}
        <div class="nav__drop nav__drop--mega nav__drop--res" data-dropdown>
          <button class="nav__link nav__drop-btn${isRes ? " is-active" : ""}" type="button" aria-expanded="false" aria-controls="nav-resources" aria-haspopup="true">
            <span data-text="Resources">Resources</span>
            <svg class="nav__chev" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
          </button>
          <div class="nav__menu mega mega--res" id="nav-resources">
            <div class="mega__wrap mega__wrap--res container">
              <div class="res-intro">
                <p class="mega__eyebrow">Resources</p>
                <p class="res-intro__title">Everything founders ask us, written down.</p>
                <p class="res-intro__text">Straight answers, build notes from real projects, and open roles on a senior team.</p>
              </div>
              <div class="res-cards">
${res.map(([k, t, d, icon, img]) => `                <a class="res-card" href="${P[k]}"${k === active ? ' aria-current="page"' : ""}>
                  <span class="res-card__media"><img src="${img}" alt="" loading="lazy" decoding="async"></span>
                  <span class="res-card__body"><b>${t} <svg aria-hidden="true"><use href="#i-arrow"/></svg></b><small>${d}</small></span>
                </a>`).join("\n")}
              </div>
              <aside class="mega__aside">
                <p class="mega__aside-title">Also useful</p>
                <ul class="res-links">
                  <li><a href="${P.work}">Our Work</a></li>
                  <li><a href="${P.how}">How We Work</a></li>
                  <li><a href="${P.people}">The People</a></li>
                  <li><a href="${P.contact}">Contact</a></li>
                </ul>
                <a class="mega__cta" href="${CALENDLY}"><small>Have a question we missed?</small><b>Book a free 30-minute call</b><svg aria-hidden="true"><use href="#i-arrow"/></svg></a>
              </aside>
            </div>
          </div>
        </div>
      </nav>
      <div class="header__actions">
        <a class="btn btn--lime btn--sm magnetic" href="${P.contact}">
          <span class="btn__label">Let's talk</span>
          ${ARROW}
        </a>
        <button class="menu-toggle" type="button" aria-label="Open menu" aria-expanded="false"><span></span><span></span></button>
      </div>
    </div>
  </header>

  <!-- Mobile menu -->
  <div class="mobile-menu" aria-hidden="true">
    <div class="container mobile-menu__inner">
      <nav class="mobile-menu__nav" aria-label="Mobile">
${nav.map(([k, t], i) => `        <a href="${P[k]}"${k === active ? ' aria-current="page"' : ""}><small>0${i + 1}</small>${t}</a>`).join("\n")}
        <p class="mobile-menu__group mono">Resources</p>
${res.map(([k, t], i) => `        <a href="${P[k]}"${k === active ? ' aria-current="page"' : ""}><small>${String(i + nav.length + 1).padStart(2, "0")}</small>${t}</a>`).join("\n")}
      </nav>
      <div class="mobile-menu__foot">
        <a class="btn btn--lime btn--lg" href="${P.contact}"><span class="btn__label">Let's talk about what you're building</span>${ARROW}</a>
      </div>
    </div>
  </div>
`;
}

function footer() {
  return `  <!-- ============ FOOTER ============ -->
  <footer class="footer section--dark" data-theme="dark">
    <div class="container footer__top">
      <div class="footer__brand">
        <a href="${P.home}" class="logo" aria-label="Inoveys — home">
          <svg class="logo__mark" viewBox="0 0 40 40" aria-hidden="true"><use href="#i-mark"/><rect class="logo__lime" x="24.5" y="24.5" width="11" height="11" rx="1.8"/></svg>
          <span class="logo__word">inoveys<i>.</i></span>
        </a>
        <p class="muted">Product engineering that decides first<br />and builds once.</p>
        <a class="footer__start" href="${P.contact}">Get a free architecture design <svg><use href="#i-arrow-up"/></svg></a>
      </div>
      <div class="footer__cols">
        <div>
          <h5 class="mono">Company</h5>
          <a href="${P.who}">Who We Are</a>
          <a href="${P.people}">The People</a>
          <a href="${P.how}">How We Work</a>
          <a href="${P.work}">Our Work</a>
          <a href="${P.faqs}">FAQs</a>
          <a href="${P.careers}">Careers</a>
        </div>
        <div>
          <h5 class="mono">Services</h5>
          <a href="${P.services}">All services</a>
          <a href="${subHref(SERVICE_MENU[0], "AI Agent Development")}">AI Agent Development</a>
          <a href="${subHref(SERVICE_MENU[0], "AI Chatbot Development")}">AI Chatbot Development</a>
          <a href="${subHref(SERVICE_MENU[1], "Custom Software Development")}">Custom Software Development</a>
          <a href="${subHref(SERVICE_MENU[1], "MVP Development")}">MVP Development</a>
          <a href="${catHref(SERVICE_MENU[3])}">Hire Micro-Founders</a>
        </div>
        <div>
          <h5 class="mono">Connect</h5>
          <a class="footer__social" href="${SOCIAL.linkedin}" target="_blank" rel="noopener"><span class="footer__social-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path fill="currentColor" d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.75h4v11H3zm7 0h3.8v1.5h.06c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.77 2.65 4.77 6.1v5.45h-4v-4.83c0-1.15-.02-2.63-1.6-2.63-1.6 0-1.85 1.25-1.85 2.55v4.91h-4z"/></svg></span>LinkedIn</a>
          <a class="footer__social" href="${SOCIAL.instagram}" target="_blank" rel="noopener"><span class="footer__social-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.3" cy="6.7" r="1" fill="currentColor" stroke="none"/></svg></span>Instagram</a>
          <a class="footer__social" href="${SOCIAL.facebook}" target="_blank" rel="noopener"><span class="footer__social-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path fill="currentColor" d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.87.25-1.46 1.5-1.46h1.6V4.45A21 21 0 0 0 14.27 4.3c-2.3 0-3.87 1.4-3.87 3.98v2.22H7.8v3h2.6V21z"/></svg></span>Facebook</a>
          <a class="footer__social" href="${P.contact}"><span class="footer__social-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="m4 7 8 6 8-6"/></svg></span>Contact</a>
        </div>
      </div>
    </div>
    <div class="footer__word" aria-hidden="true"><span class="footer__word-inner">inoveys<i>.</i></span></div>
    <div class="container footer__bottom mono">
      <span>© 2026 Inoveys. All rights reserved.</span>
      <span>Built with intent, not templates.</span>
      <a href="#top" class="to-top">Back to top <svg><use href="#i-arrow-up"/></svg></a>
    </div>
  </footer>

  <a class="ask" href="${P.contact}" aria-label="Ask Inoveys">
    <span class="ask__icon"><svg viewBox="0 0 24 24"><path d="M4 5h16v11H9l-5 4z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg></span>
    <span class="ask__label">Ask Inoveys</span>
  </a>
`;
}

function page({ file, active, title, description, body, bodyClass = "" }) {
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${title} | Inoveys</title>
  <meta name="description" content="${description}" />
  <meta property="og:title" content="${title} | Inoveys" />
  <meta property="og:description" content="${description}" />
  <meta property="og:type" content="website" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="theme-color" content="#05060A" />
  <link rel="icon" href="assets/img/favicon.svg" type="image/svg+xml" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400..700&family=Inter:wght@300..700&family=Geist+Mono:wght@400;500&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="css/style.css" />
  <link rel="stylesheet" href="css/chat.css" />
  <link rel="stylesheet" href="css/pages.css" />
  <script>
    document.documentElement.classList.add("js");
    setTimeout(function () { document.documentElement.classList.add("is-ready"); }, 4000);
  </script>
</head>
<body class="page page--${active}${bodyClass ? " " + bodyClass : ""}">
  <!-- generated by tools/build-pages.mjs — edit the script, not this file -->
${SPRITE}

  <div class="cursor" aria-hidden="true"></div>
  <div class="scroll-progress" aria-hidden="true"><span></span></div>

${header(active)}
  <main id="top">
${body}
  </main>

${footer()}
  <script src="js/vendor/gsap.min.js"></script>
  <script src="js/vendor/ScrollTrigger.min.js"></script>
  <script src="js/vendor/SplitText.min.js"></script>
  <script src="js/vendor/lenis.min.js"></script>
  <script src="js/main.js"></script>
  <script src="js/chat-kb.js" defer></script>
  <script src="js/chatbot.js" defer></script>
</body>
</html>
`;
}

/* ---------------- building blocks ---------------- */
function hero({ crumb, eyebrow, title, lead, image, actions = "", extra = "", meta = "" }) {
  return `    <!-- ============ PAGE HERO ============ -->
    <section class="page-hero section--dark" data-theme="dark">
      <div class="page-hero__media" aria-hidden="true"><img class="page-hero__img" src="${image}" alt="" /></div>
      <div class="page-hero__shade" aria-hidden="true"></div>
      <div class="page-hero__grid" aria-hidden="true"></div>
      <div class="container">
        <nav class="crumbs mono" aria-label="Breadcrumb" data-hero-fade><a href="${P.home}">Home</a><span aria-hidden="true">/</span>${crumb}</nav>
        <div class="hero__eyebrow" data-hero-fade><span class="sq"></span>${eyebrow}</div>
        <h1 class="page-hero__title" data-hero-fade>${title}</h1>
        <div class="page-hero__row">
          <p class="page-hero__lead" data-hero-fade>${lead}</p>
          ${actions ? `<div class="page-hero__actions" data-hero-fade>${actions}</div>` : ""}
        </div>
        ${extra}
        ${meta ? `<div class="page-hero__meta mono" data-hero-fade>${meta}</div>` : ""}
      </div>
    </section>
`;
}

function endCta({ title, text, actions, image }) {
  return `    <!-- ============ CLOSING CTA ============ -->
    <section class="end-cta section--dark rounded-top" data-theme="dark">
      <div class="end-cta__media" aria-hidden="true"><img src="${image}" alt="" loading="lazy" data-parallax-img /></div>
      <div class="end-cta__shade" aria-hidden="true"></div>
      <div class="container">
        ${label("", "Next step")}
        <h2 data-split>${title}</h2>
        <p data-reveal>${text}</p>
        <div class="end-cta__actions" data-reveal>${actions}</div>
      </div>
    </section>
`;
}

const IMG = {
  blueprint: "assets/img/pages/tech-server-room.jpg",
  whoHero: "assets/img/pages/tech-team-office.jpg",
  buildHero: "assets/img/pages/tech-dark-workstation.jpg",
  roadFork: "assets/img/pages/tech-circuit-board.jpg",
  rebar: "assets/img/pages/tech-team-planning.jpg",
  servers: "assets/img/pages/tech-server-racks.jpg",
  towers: "assets/img/pages/tech-team-collab.jpg",
  strategy: "assets/img/pages/tech-strategy-session.jpg",
  table: "assets/img/pages/contact-video-call.jpg", // contact hero: a founder on a video call
  talk: "assets/img/pages/cta-conversation.jpg",
  writing: "assets/img/pages/blog-writing.jpg",
  teamTable: "assets/img/pages/cta-team-table.jpg",
  phoneCall: "assets/img/pages/cta-phone-call.jpg",
  whiteboard: "assets/img/pages/cta-whiteboard.jpg",
  productLive: "assets/img/pages/work-product-dashboard.jpg",
  handshake: "assets/img/pages/cta-handshake.jpg",
  processBoard: "assets/img/pages/process-board.jpg",
  maryam: img("assets/img/pages/the-people-ayesha-maryam.png", ""),
  naeem: img("assets/img/pages/the-people-ayesha-naeem-khan.png", ""),
};

/* ================================================================
   WHO WE ARE
   ================================================================ */
const who = page({
  file: P.who, active: "who", title: "Who We Are",
  description: "Inoveys was founded in 2025, on purpose: an AI-native product engineering company built for this exact technological moment.",
  body: hero({
    crumb: "<span>Who we are</span>", eyebrow: "Who we are",
    title: "A company built for this exact <em>technological moment.</em>",
    lead: "Founded in 2025, on purpose. Not a spin-off, and not a rebrand of a legacy dev shop.",
    image: IMG.whoHero,
    actions: btn("Meet the people", P.people) + btn("See how we work", P.how, "btn--ghost btn--lg"),
    meta: "<span><b>Est.</b> 2025</span><span><b>Model</b> Senior micro-founders</span><span><b>Focus</b> AI-native products</span>",
  }) + `
    <!-- ============ WHY TIMING MATTERS ============ -->
    <section class="section section--light rounded-top" data-theme="light" id="why-timing">
      <div class="container">
        <div class="section-head--split">
          <div>
            ${label("01", "Why timing matters")}
            <h2 class="h2" data-split>We started when the rules of software <em>changed.</em></h2>
          </div>
          <p class="body-lg muted" data-reveal>Inoveys isn't a legacy agency that bolted AI on. We began in 2025 because building software had fundamentally changed, and we wanted a company designed for that from day one.</p>
        </div>
        <div class="toc" data-reveal>
          <a href="#day-one"><span class="mono">01</span><b>Day one was 2025</b><svg><use href="#i-arrow"/></svg></a>
          <a href="#young-on-purpose"><span class="mono">02</span><b>Young, on purpose</b><svg><use href="#i-arrow"/></svg></a>
          <a href="#same-pressures"><span class="mono">03</span><b>The same pressures as you</b><svg><use href="#i-arrow"/></svg></a>
        </div>
        <div class="chapters">
          <article class="chapter" id="day-one" data-reveal>
            <span class="chapter__num">01</span>
            <div>
              <h3>Day one was 2025.</h3>
              <p>Most of the companies we compete with were built for a different era of software. They are now retrofitting AI onto processes designed before it existed.</p>
              <p><strong>We didn't have to unlearn anything.</strong> Every process, every engagement model and every way we work was built with AI in mind from the very first day.</p>
            </div>
          </article>
          <article class="chapter" id="young-on-purpose" data-reveal>
            <span class="chapter__num">02</span>
            <div>
              <h3>Young, on purpose.</h3>
              <p>We say it plainly, not as an apology. Being young means you get our undivided attention, fresh judgment that isn't anchored to how things used to be done, and a founding team with real production experience behind it.</p>
            </div>
          </article>
          <article class="chapter" id="same-pressures" data-reveal>
            <span class="chapter__num">03</span>
            <div>
              <h3>The same pressures as you.</h3>
              <p>We track our own runway and the value we create every month. So we understand a startup's budget, timeline and patience from the inside.</p>
              <p><strong>We carry the same problems our clients do.</strong> That's why we treat your budget like our own.</p>
              ${linkArrow("Meet the people behind Inoveys", P.people)}
            </div>
          </article>
        </div>
      </div>
    </section>

    <!-- ============ BUILT RIGHT ============ -->
    <section class="section manifest section--dark rounded-top" data-theme="dark" id="built-right">
      <div class="manifest__media" aria-hidden="true"><img src="${IMG.blueprint}" alt="" loading="lazy" /></div>
      <div class="container">
        ${label("02", "Built right")}
        <div class="manifest__lines" data-reveal>
          <s>Not built fast.</s>
          <s>Not built cheap.</s>
          <span>Built right.</span>
        </div>
        <div class="manifest__body" data-reveal>
          <p>Work shipped on time on the wrong foundation is still a delay. A product that impresses in a demo and falls over with real users isn't finished.</p>
          <p>Most software fails one of two ways: too slow to matter, or so fast it never asked what it was for. Inoveys is the third option. We think before we build.</p>
        </div>
      </div>
    </section>

    <!-- ============ THE MARK ============ -->
    <section class="section section--light rounded-top" data-theme="light" id="the-mark">
      <div class="container mark">
        <div class="mark__art" tabindex="0" data-tap-on aria-label="The Inoveys mark: three full squares and one smaller lime square">
          <span class="mark__sq"><span>Users</span></span>
          <span class="mark__sq"><span>Problem</span></span>
          <span class="mark__sq"><span>Success</span></span>
          <span class="mark__sq mark__sq--lime"><span>Scope</span></span>
        </div>
        <div>
          ${label("03", "The mark")}
          <h2 class="h2" data-split>Three full. <em>One honest.</em></h2>
          <p class="mark__tag" data-reveal>Scope is a decision, not an accident.</p>
          <p class="lead" data-reveal>Our mark started as four equal squares: a plan with everything accounted for. Then one part was cut down to exactly what it needed to be. That fourth square is product thinking, the part that decides what gets built at all.</p>
          <p class="mark__hint mono" data-reveal>Hover or tap the mark to see what it means.</p>
        </div>
      </div>
    </section>
` + endCta({
    title: "Curious how this plays out on a <em>real project?</em>",
    text: "Five questions before any code, senior builders only, and no surprises at delivery. Here's exactly how an engagement runs.",
    actions: btn("See how we work", P.how, "btn--lime btn--xl magnetic") + linkArrow("Or see our work", P.work),
    image: IMG.teamTable,
  }),
});

/* ================================================================
   WHAT WE BUILD
   ================================================================ */
const services = [
  { id: "ai-products", n: "01", pick: "Not sure where AI fits", title: "AI Products", img: "assets/img/svc-ai-products.jpg",
    text: "AI assistants, autonomous agents, intelligent search, workflow automation and AI-powered customer experiences, built only where AI creates real value. We start by deciding which parts of your product AI improves and which it would only complicate, then design the AI layer, its data and its guardrails as one system.",
    fit: "you know AI belongs in your product, but you're not sure where it earns its place.",
    example: "A donor-intelligence platform for the nonprofit sector. Its AI assistant needed the underlying data fixed first, before fundraising teams could trust a single answer." },
  { id: "saas-products", n: "02", pick: "Building our core product", title: "SaaS Products", img: "assets/img/svc-saas-products.jpg",
    text: "Scalable software-as-a-service products built for long-term growth, whether you're validating a first idea or scaling a platform with real users. We plan architecture for the load you'll have in eighteen months, and treat auth, billing and data as decisions to get right the first time.",
    fit: "you're building the core product your business runs on, not a side feature or an internal experiment.",
    example: "A conversational-commerce platform that had to hold thousands of simultaneous customer conversations across multiple channels without dropping or duplicating a reply." },
  { id: "mvp-development", n: "03", pick: "Need to prove an idea first", title: "MVP Development", img: "assets/img/svc-mvp-development.jpg",
    text: "The smallest true version of your product, built fast enough to learn from real users. Not “build it cheap and fast”: we identify what must exist to test the real idea, and deliberately leave out the rest.",
    fit: "you have a real problem, not just an idea, and you need to prove it before you scale.",
    example: "A healthcare-tech founder needed provider adoption validated first. We cut about 70% of the planned feature set and launched a focused, compliant tool in under ten weeks." },
  { id: "product-modernization", n: "04", pick: "Our product is holding us back", title: "Product Modernization", img: "assets/img/svc-product-modernization.jpg",
    text: "Redesigning and rebuilding existing products for better performance and experience, on a foundation that will last at least eighteen months. Before any code changes, we map what's load-bearing and what's just old.",
    fit: "something you've already shipped is now holding the business back.",
    example: "A privacy and identity platform needed backend infrastructure that would hold up under real production concurrency, ahead of a major funding round." },
  { id: "internal-business-products", n: "05", pick: "Running on spreadsheets", title: "Internal Business Products", img: "assets/img/svc-internal-business-products.jpg",
    text: "Custom operational platforms, dashboards, CRMs, workflow systems and AI-powered tools that help your business itself run better. A great first target: the spreadsheet or Slack channel currently holding a critical process together.",
    fit: "your team is duct-taping spreadsheets and Slack together to run a process that deserves a real system.",
    example: "A logistics provider ran dispatch on spreadsheets and Slack huddles. A unified dashboard automated dispatch tracking and edge-case routing, cutting manual coordination time in half." },
  { id: "embedded-micro-founders", n: "06", pick: "Have a team, need judgment", title: "Embedded Micro-Founders", img: "assets/img/svc-embedded-micro-founders.jpg",
    text: "Senior engineers and AI experts who join your existing team and think like product owners from day one. They attend standups, help shape scope and own outcomes. It's the difference between adding capacity and adding judgment.",
    fit: "you already have a product and a team, and need to scale delivery without a slow hire or a staff-aug vendor.",
    example: "An ERP platform without a clear direction for its AI layer. Our micro-founders set that direction first, then built the multi-agent system underneath it." },
];
const build = page({
  file: P.build, active: "build", title: "What We Build",
  description: "Six ways Inoveys turns ideas into AI products: AI products, SaaS, MVPs, modernization, internal tools and embedded micro-founders.",
  body: hero({
    crumb: "<span>What we build</span>", eyebrow: "What we build",
    title: "Six ways we turn ideas into <em>AI products.</em>",
    lead: "Not a menu of buzzwords. Six honest answers to one question: what does your product actually need right now?",
    image: IMG.buildHero,
    extra: `<div class="page-hero__pick" data-hero-fade>
          <p class="selector__label mono">Start from where you are</p>
          <div class="selector">
${services.map((s) => `            <a href="#${s.id}"><span class="mono">${s.n}</span><b>${s.pick}</b><svg><use href="#i-arrow"/></svg></a>`).join("\n")}
          </div>
        </div>`,
  }) + `
    <!-- ============ SERVICES ============ -->
    <section class="section section--light rounded-top" data-theme="light" id="services">
      <div class="container">
        <div class="section-head--split">
          <div>
            ${label("", "Six engagements")}
            <h2 class="h2" data-split>Pick the one that fits <em>where you are.</em></h2>
          </div>
          <p class="body-lg muted" data-reveal>Each one starts the same way, with five questions before any code, and ends the same way: something real, in production, that moves a number you care about.</p>
        </div>
        <div class="svc-blocks">
${services.map((s) => `          <article class="svc-block" id="${s.id}" data-reveal>
            <div class="svc-block__media">
              <img src="${s.img}" alt="" loading="lazy" />
              <span class="svc-block__num mono">${s.n} / 06</span>
            </div>
            <div class="svc-block__body">
              <h2>${s.title}</h2>
              <p class="svc-block__text">${s.text}</p>
              <div class="svc-block__fit"><svg aria-hidden="true"><use href="#i-check"/></svg><p><b>Good fit if</b> ${s.fit}</p></div>
              <div class="svc-block__example"><span class="mono">+ Real example</span><p>${s.example}</p></div>
              <div class="svc-block__actions">
                ${btn("Start with this", P.contact, "btn--ink btn--md")}
                ${linkArrow("See our work", P.work)}
              </div>
            </div>
          </article>`).join("\n")}
        </div>
      </div>
    </section>
` + endCta({
    title: "Not sure which one you <em>need yet?</em>",
    text: "Most founders aren't, at first. That's exactly what discovery is for.",
    actions: btn("Walk me through it", P.contact, "btn--lime btn--xl magnetic") + linkArrow("Read the FAQs", P.faqs),
    image: IMG.phoneCall,
  }),
});

/* ================================================================
   HOW WE WORK
   ================================================================ */
const qs = [
  ["Who are your users?", "The real people who will use it and either trust it or abandon it. Not an assumption."],
  ["What problem are you solving?", "The problem underneath the feature request, which is usually different from the request."],
  ["How will success be measured?", "Agreed before development starts, not reverse-engineered after launch."],
  ["What should be built now?", "The smallest true version of the product that tests the real idea."],
  ["What can wait?", "Said out loud, on purpose. That's the discipline of scope, not running out of time."],
];
const compareRows = [
  ["Where the thinking happens", "Starts at your feature list, scoped to the brief you send", "Starts with five questions, before a line of code"],
  ["Who is actually building", "Often junior-staffed; senior talent appears in the pitch", "Senior only, every time. No bait-and-switch"],
  ["Who you actually talk to", "Routed through an account manager, relayed from contractors", "Direct access to your micro-founder, hand-picked for this problem"],
  ["Money", "Scope creep and surprise line items", "No hidden charges. Your budget, protected like our own"],
  ["Communication", "Status updates when you ask for them", "Open and ongoing. No black-box phases"],
  ["What happens at launch", "Engagement typically ends at hand-off", "We stay invested after launch"],
];
const compareTable = (head, rows) => `<div class="compare" role="table">
          <div class="compare__row compare__head" role="row">${head.map((h) => `<span role="columnheader">${h}</span>`).join("")}</div>
${rows.map((r) => `          <div class="compare__row" role="row">${r.map((c) => `<span role="cell">${c}</span>`).join("")}</div>`).join("\n")}
        </div>`;

const how = page({
  file: P.how, active: "how", title: "How We Work",
  description: "Decide first, build once. Every Inoveys engagement runs through five questions before any code is written.",
  body: hero({
    crumb: "<span>How we work</span>", eyebrow: "Our philosophy",
    title: "Decide first. <em>Build once.</em>",
    lead: "Building software is easy. Building the right product, the first time, is not.",
    image: IMG.rebar,
    actions: btn("Start a conversation", P.contact) + btn("See real projects", P.work, "btn--ghost btn--lg"),
    meta: "<span><b>5</b> questions before code</span><span><b>2</b> ways to work with us</span><span><b>0</b> hidden charges</span>",
  }) + `
    <!-- ============ HOW WE DECIDE ============ -->
    <section class="section section--light rounded-top" data-theme="light" id="decide">
      <div class="container">
        <div class="section-head--split">
          <div>
            ${label("01", "How we decide")}
            <h2 class="h2" data-split>Five questions. <em>Then</em> code.</h2>
          </div>
          <p class="body-lg muted" data-reveal>Every Inoveys engagement runs through the same five questions before anything gets built.</p>
        </div>
        <div class="qs">
${qs.map(([h, p], i) => `          <article class="q" data-reveal><span class="q__num">0${i + 1}</span><h3>${h}</h3><p>${p}</p></article>`).join("\n")}
        </div>
        <p class="qs__note q-note--light" data-reveal><b>It isn't a checklist.</b> It's the filter that decides what gets built, what waits, and what never needed to exist.</p>
      </div>
    </section>

    <!-- ============ WHAT CHANGES ============ -->
    <section class="section section--dark rounded-top" data-theme="dark" id="what-changes">
      <div class="container">
        <div class="section-head--split">
          <div>
            ${label("02", "The difference")}
            <h2 class="h2" data-split>What changes when you <em>work with us.</em></h2>
          </div>
          <p class="body-lg muted" data-reveal>Freelancers and agencies aren't wrong for every job. They're the wrong fit for a product that still needs deciding, not just building.</p>
        </div>
        <div data-reveal>
        ${compareTable(["What we looked at", "The usual pattern", "With Inoveys"], compareRows)}
        </div>
      </div>
    </section>

    <!-- ============ ENGAGEMENT MODELS ============ -->
    <section class="section section--light rounded-top" data-theme="light" id="models">
      <div class="container">
        <div class="section-head--split">
          <div>
            ${label("03", "Engagement models")}
            <h2 class="h2" data-split>How you can <em>work with us.</em></h2>
          </div>
          <p class="body-lg muted" data-reveal>Two paths. Both senior-led, both priced upfront, both measured on outcomes, not hours.</p>
        </div>
        <div class="models">
          <article class="model" data-reveal>
            <span class="chip model__tag">Path 01</span>
            <h3>Build My Product</h3>
            <p>End-to-end product engineering, from discovery through launch and post-launch support.</p>
            <div class="model__best"><b>Best for</b><p>Founders building an MVP, a new AI product, or modernizing an existing one.</p></div>
            ${linkArrow("Start with this path", P.contact + "?path=build-my-product")}
          </article>
          <span class="models__or mono" aria-hidden="true">or</span>
          <article class="model model--lime" data-reveal>
            <span class="chip model__tag">Path 02</span>
            <h3>Embed a Micro-Founder</h3>
            <p>Senior micro-founders integrated directly into your team and workflows.</p>
            <div class="model__best"><b>Best for</b><p>Product leads scaling delivery without a slow internal hire.</p></div>
            ${linkArrow("Start with this path", P.contact + "?path=embed-a-micro-founder")}
          </article>
        </div>
      </div>
    </section>
` + endCta({
    title: "This is the standard. Here's the <em>proof it holds up.</em>",
    text: "Real products, in production, built the same way every time.",
    actions: btn("See real projects", P.work, "btn--lime btn--xl magnetic") + linkArrow("Start a conversation", P.contact),
    image: IMG.whiteboard,
  }),
});

/* ================================================================
   OUR WORK
   ================================================================ */
const cases = [
  { id: "cloaked", name: "Cloaked", logo: ["assets/img/clients/cloaked.svg", 190, 34, "#faf7f0"], sector: "Consumer privacy · Backend infrastructure",
    tagline: "Backend ready ahead of a $400M funding round.",
    challenge: "A privacy and identity platform needed backend infrastructure that would hold up under real production concurrency.",
    built: "A rebuilt backend designed around real load: concurrency, reliability and the data paths that matter most.",
    result: "Infrastructure ready before the company closed a $400M funding round. We don’t claim the round, only that the backend was ready for it.",
    stat: ["$400M", "funding round closed"], tags: ["Product modernization", "Backend", "Privacy & identity"],
    img: "assets/img/pages/case-cloaked-privacy.jpg", alt: "Smartphone showing a security lock screen" },
  { id: "gratefully", name: "gratefully.ai", word: "gratefully<i>.ai</i>", sector: "Nonprofit · Donor intelligence",
    tagline: "Fix the data first, then add the AI.",
    challenge: "Donor history was scattered across a CRM, gift records, notes and email, so no assistant built on it could be trusted.",
    built: "A clean Salesforce sync and donor data layer first, then an AI assistant and outreach drafts a person approves.",
    result: "An assistant nonprofit fundraising teams actually trust for donor outreach.",
    tags: ["AI products", "Data layer", "Nonprofit"],
    img: "assets/img/services/gratefully-data-ai.jpg", alt: "AI assistant checking a clean, verified data sheet" },
  { id: "suuvo", name: "suuvo", logo: ["assets/img/clients/suuvo.svg", 186, 48, "#fbe3e4"], sector: "Consumer app · Computer vision",
    tagline: "Computer vision that ships as a native app feature.",
    challenge: "Computer vision had to work inside a consumer app, on real phones, not as a lab demo.",
    built: "A vision pipeline integrated directly into the native mobile experience.",
    result: "Computer vision shipping as a real feature in users’ hands.",
    tags: ["Computer vision", "Mobile", "AI products"],
    img: "assets/img/pages/case-suuvo-camera.jpg", alt: "Hand holding a phone with the camera open" },
  { id: "revora", name: "Revora", logo: ["assets/img/clients/revora.svg", 118, 32, "#0d1424"], sector: "Conversational commerce · AI agents",
    tagline: "AI agents across thousands of conversations, no duplicate replies.",
    challenge: "Thousands of simultaneous customer conversations across WhatsApp, Instagram and online stores.",
    built: "AI agents with shared conversation state, so every customer gets exactly one reply in the brand’s voice.",
    result: "Conversations at scale without a single duplicate reply.",
    tags: ["SaaS", "AI agents", "Conversational commerce"],
    img: "assets/img/industries/ecommerce.jpg", alt: "Open sign in a shop window" },
  { id: "bloomstack", name: "Bloomstack", logo: ["assets/img/clients/bloomstack.png", 300, 99, "#ffffff"], sector: "ERP · Multi-agent AI",
    tagline: "Multi-agent AI working inside the ERP, not beside it.",
    challenge: "An ERP platform without a clear direction for its AI layer.",
    built: "Embedded Micro-Founders set the direction first, then built the multi-agent system for sales, purchasing, inventory and accounting.",
    result: "AI that works inside the ERP’s workflows instead of next to them.",
    tags: ["Embedded Micro-Founders", "Multi-agent", "ERP"],
    img: IMG.strategy, alt: "Team reviewing sales and inventory charts on a table" },
];
const caseMark = (c, cls = "") => `<span class="wk-mark${cls}" style="--chip:${c.logo ? c.logo[3] : "#ffffff"}">${c.logo ? `<img src="${c.logo[0]}" alt="${c.name}" width="${c.logo[1]}" height="${c.logo[2]}" loading="lazy" />` : `<span class="wk-mark__word">${c.word}</span>`}</span>`;
const work = page({
  file: P.work, active: "work", title: "Our Work",
  description: "Same standard, different problems. Case studies from Inoveys: Cloaked, gratefully.ai, suuvo, Revora and Bloomstack.",
  body: hero({
    crumb: "<span>Our work</span>", eyebrow: "Proof",
    title: "Same standard. <em>Different problems.</em>",
    lead: "Not what we say we do. What we have already shipped, for products now in production.",
    image: IMG.productLive,
    actions: btn("Start the conversation", P.contact),
    extra: `<nav class="wk-logos" aria-label="Case studies on this page" data-hero-fade>
          <span class="wk-logos__label mono">Products we helped build</span>
          ${cases.map((c) => `<a href="#${c.id}" aria-label="${c.name} case study">${caseMark(c)}</a>`).join("\n          ")}
        </nav>`,
  }) + `
    <!-- ============ CASES ============ -->
    <section class="section section--light rounded-top" data-theme="light" id="cases">
      <div class="container">
        <div class="section-head--split">
          <div>
            ${label("01", "Selected projects")}
            <h2 class="h2">Products in production, <em>not in pitch decks.</em></h2>
          </div>
          <p class="body-lg muted">${cases.length} problems, ${cases.length} industries, one standard. Each case reads the same way: the problem underneath, what we built, and what happened.</p>
        </div>
        <div class="wk-list">
${cases.map((c, i) => `          <article class="wk" id="${c.id}" aria-labelledby="${c.id}-title">
            <div class="wk__media">
              <img src="${c.img}" alt="${c.alt}" loading="lazy" />
              ${caseMark(c, " wk-mark--float")}
              ${c.stat ? `<span class="wk__stat"><b>${c.stat[0]}</b>${c.stat[1]}</span>` : ""}
            </div>
            <div class="wk__body">
              <span class="wk__meta mono"><b>${n2(i + 1)} / ${n2(cases.length)}</b>${c.sector}</span>
              <h3 class="wk__title" id="${c.id}-title">${c.tagline}</h3>
              <ol class="wk__steps">
                <li><span class="mono">The problem</span><p>${c.challenge}</p></li>
                <li><span class="mono">What we built</span><p>${c.built}</p></li>
                <li><span class="mono">What happened</span><p>${c.result}</p></li>
              </ol>
              <div class="wk__foot">
                <ul class="cs__tags">${c.tags.map((t) => `<li>${t}</li>`).join("")}</ul>
                ${linkArrow("Discuss a project like this", P.contact)}
              </div>
            </div>
          </article>`).join("\n")}
        </div>
      </div>
    </section>

    <!-- ============ THE STANDARD ============ -->
    <section class="section section--dark rounded-top" data-theme="dark" id="the-shape">
      <div class="container">
        <div class="section-head--split">
          <div>
            ${label("02", "The standard")}
            <h2 class="h2">Different products. <em>The same four questions.</em></h2>
          </div>
          <p class="body-lg muted">A claim you can diagram is worth more than one you can only describe. This is what we hold every project to.</p>
        </div>
        <ul class="shape">
          <li><span class="mono">01</span><b>The problem underneath</b><p>Not the request, the real problem behind it.</p></li>
          <li><span class="mono">02</span><b>What we actually built</b><p>The smallest system that solves it properly.</p></li>
          <li><span class="mono">03</span><b>What happened</b><p>The outcome, in numbers where we have them.</p></li>
          <li><span class="mono">04</span><b>The architecture</b><p>Stated plainly, so you can check our thinking.</p></li>
        </ul>
      </div>
    </section>
` + endCta({
    title: "Want to be the <em>next one of these?</em>",
    text: "Tell us what you're building. We'll think it through with you before anyone writes a line of code.",
    actions: btn("Start the conversation", P.contact, "btn--lime btn--xl magnetic") + linkArrow("How we work", P.how),
    image: IMG.handshake,
  }),
});

/* ================================================================
   THE PEOPLE
   ================================================================ */
const photo = (src, initials, alt, badge) => `<div class="person__photo">${src ? `<img src="${src}" alt="${alt}" loading="lazy" />` : `<span class="person__initials" aria-hidden="true">${initials}</span>`}<span class="person__badge mono">${badge}</span></div>`;
const people = page({
  file: P.people, active: "people", title: "The People",
  description: "The people behind Inoveys: senior builders who own the outcome, and hand-picked micro-founders for every engagement.",
  body: hero({
    crumb: "<span>The people</span>", eyebrow: "Who's behind it",
    title: "People who <em>own the outcome.</em>",
    lead: "Each person here owns a part of making “built right” true: the trust our clients place in us, or the story that earns their attention.",
    image: IMG.towers,
    actions: btn("How we choose micro-founders", "#micro-founder", "btn--ghost btn--lg"),
  }) + `
    <!-- ============ PEOPLE ============ -->
    <section class="section section--light rounded-top" data-theme="light" id="people">
      <div class="container">
        ${label("01", "The team")}
        <article class="person" data-reveal>
          ${photo(IMG.maryam, "AM", "Portrait of Ayesha Maryam, Chief Revenue Officer at Inoveys", "Trust, growth &amp; client relationships")}
          <div>
            <h2>Ayesha Maryam</h2>
            <p class="person__role">Chief Revenue Officer</p>
            <blockquote class="person__quote">I sit on the founder's side of the table, closing the gaps in technology or in trust.</blockquote>
            <p>Ayesha runs operations and growth, and spends most of her time talking with founders and technical leaders about what they're really trying to build.</p>
            <ul class="person__stats">
              <li><b>95%</b><span>fraud-detection accuracy for a KYC platform</span></li>
              <li><b>1,000+</b><span>daily voice calls across 70+ restaurant locations</span></li>
              <li><b>300,000+</b><span>SKUs forecast for a retail client</span></li>
            </ul>
            ${btn("Message Ayesha directly", P.contact, "btn--ink btn--md")}
          </div>
        </article>
        <article class="person" data-reveal>
          ${photo(IMG.naeem, "AN", "Portrait of Ayesha Naeem Khan, Creative Marketing &amp; Brand Specialist at Inoveys", "Identity, narrative &amp; brand philosophy")}
          <div>
            <h2>Ayesha Naeem Khan</h2>
            <p class="person__role">Creative Marketing &amp; Brand Specialist · MPhil Philosophy</p>
            <blockquote class="person__quote">A brand that can't survive being questioned isn't ready to be seen.</blockquote>
            <p>With an MPhil in philosophy, Ayesha questions every answer until it holds up, including her own. She doesn't “manage social media”; she builds brands from the ground up.</p>
          </div>
        </article>
      </div>
    </section>

    <!-- ============ MICRO-FOUNDER ============ -->
    <section class="section section--dark rounded-top" data-theme="dark" id="micro-founder">
      <div class="container">
        <div class="section-head--split">
          <div>
            ${label("02", "Your micro-founder")}
            <h2 class="h2" data-split>You don't get “a developer.” You get a <em>micro-founder.</em></h2>
          </div>
          <p class="body-lg muted" data-reveal>Every engagement is led by a hand-picked micro-founder: an experienced AI specialist or senior engineer who has already solved your exact problem, and acts like a founder. No hand-off, no hiding in a ticket queue, direct ownership of the outcome.</p>
        </div>
        <div data-reveal>
        ${compareTable(["", "The usual hire", "Your micro-founder"], [
          ["Who shows up", "Whoever's free on the bench that week", "Hand-picked because they've already solved this exact problem"],
          ["What they own", "Their assigned tickets", "The outcome, end to end"],
          ["After launch", "Rolls off to the next assignment", `Stays invested, the same rule as <a href="${P.how}" style="text-decoration:underline">How We Work</a>`],
        ])}
        </div>
      </div>
    </section>
` + endCta({
    title: "Ready to meet <em>yours?</em>",
    text: "Tell us what you're building and we'll match you with someone who has solved it before.",
    actions: btn("Tell us what you're building", P.contact, "btn--lime btn--xl magnetic"),
    image: IMG.talk,
  }),
});

/* ================================================================
   CONTACT
   ================================================================ */
const chip = (name, value, text, lbl, checked = false, required = false) =>
  `<label><input type="radio" name="${name}" value="${value}" data-label="${lbl}"${checked ? " checked" : ""}${required ? " required" : ""} /><span>${text}</span></label>`;
const WHATSAPP = "https://wa.me/" + PHONE_TEL.replace(/\D/g, "");
const ctIcon = {
  mail: '<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="m4 7 8 6 8-6"/>',
  phone: '<path d="M5 4h3l2 5-2.5 1.5a11 11 0 0 0 6 6L15 14l5 2v3a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>',
  cal: '<rect x="3.5" y="5" width="17" height="15" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
  chat: '<path d="M4 18.5V7a2.5 2.5 0 0 1 2.5-2.5h11A2.5 2.5 0 0 1 20 7v7a2.5 2.5 0 0 1-2.5 2.5H8z"/><path d="M8.5 9.5h7M8.5 12.5h4.5"/>',
  wa: '<path d="M4 20l1.3-3.9A8 8 0 1 1 8 19z"/><path d="M9.2 8.6c.2 2.6 2.2 4.8 4.9 5.4l1.1-1.2 1.6.8-.4 1.6c-3.8.2-7.6-3.4-7.6-7.4l1.6-.4.8 1.6z"/>',
  li: '<rect x="3.5" y="3.5" width="17" height="17" rx="3"/><path d="M8 10.5V16M8 8v.01M11.5 16v-3.2a2.2 2.2 0 0 1 4.4 0V16M11.5 10.5V16"/>',
  pin: '<path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.4"/>',
};
const ctSvg = (k) => `<svg viewBox="0 0 24 24" aria-hidden="true">${ctIcon[k]}</svg>`;
const contact = page({
  file: P.contact, active: "contact", title: "Contact",
  description: "Great ideas start with one conversation. Message Ayesha directly, book a 30-minute call, or tell us what you're building.",
  body: `    <!-- ============ CONTACT HERO (light) ============ -->
    <section class="ct-hero" data-theme="light">
      <div class="ct-hero__bg" aria-hidden="true"><img src="assets/img/pages/contact-white-desk.jpg" alt="" /></div>
      <div class="container ct-hero__grid">
        <div class="ct-hero__copy">
          <nav class="crumbs mono" aria-label="Breadcrumb"><a href="${P.home}">Home</a><span aria-hidden="true">/</span><span>Contact</span></nav>
          <div class="hero__eyebrow"><span class="sq"></span>Let's talk</div>
          <h1 class="ct-hero__title">Great ideas start with <em>one conversation.</em></h1>
          <p class="ct-hero__lead">Tell us what you're building, whether it's an idea, an AI-native product or something that already works and needs to scale. We think it through with you before anyone writes code.</p>
          <div class="ct-ways">
            <a class="ct-way" href="#message">${ctSvg("chat")}<span><b>Send a message</b><small>About two minutes</small></span><svg class="ct-way__go" aria-hidden="true"><use href="#i-arrow"/></svg></a>
            <a class="ct-way ct-way--ink" href="${CALENDLY}" target="_blank" rel="noopener">${ctSvg("cal")}<span><b>Book a 30-min call</b><small>Pick a time that suits you</small></span><svg class="ct-way__go" aria-hidden="true"><use href="#i-arrow"/></svg></a>
            <a class="ct-way" href="${WHATSAPP}" target="_blank" rel="noopener">${ctSvg("wa")}<span><b>WhatsApp</b><small>${PHONE}</small></span><svg class="ct-way__go" aria-hidden="true"><use href="#i-arrow"/></svg></a>
          </div>
        </div>
        <aside class="ct-person" aria-label="Who you'll talk to">
          <div class="ct-person__photo">
            ${IMG.maryam ? `<img src="${IMG.maryam}" alt="Ayesha Maryam, Chief Revenue Officer at Inoveys" />` : ""}
            <span class="ct-person__badge mono"><i></i>Reads every message</span>
          </div>
          <div class="ct-person__body">
            <b class="ct-person__name">Ayesha Maryam</b>
            <span class="ct-person__role">Chief Revenue Officer · your first conversation</span>
            <div class="ct-reach">
              <a href="mailto:${EMAIL}"><span class="ct-reach__icon">${ctSvg("mail")}</span><span><small>Email</small>${EMAIL}</span></a>
              <a href="tel:${PHONE_TEL}"><span class="ct-reach__icon">${ctSvg("phone")}</span><span><small>Phone / WhatsApp</small>${PHONE}</span></a>
              <a href="https://www.linkedin.com/in/ayeshamaryam/" target="_blank" rel="noopener"><span class="ct-reach__icon">${ctSvg("li")}</span><span><small>LinkedIn</small>Message her there, no pitch required</span></a>
            </div>
          </div>
        </aside>
      </div>
    </section>

    <!-- ============ WHAT HAPPENS NEXT ============ -->
    <section class="section section--dark rounded-top ct-next" data-theme="dark" id="reach-out">
      <div class="container">
        <div class="section-head--split">
          <div>
            ${label("01", "What happens next")}
            <h2 class="h2">A real reply, <em>not a sales sequence.</em></h2>
          </div>
          <p class="body-lg muted">Three simple steps from your first message to a plan you can act on.</p>
        </div>
        <ol class="ct-steps3">
          <li><span class="mono">01</span><h3>You tell us the problem</h3><p>A few lines is enough: who it is for, what is in the way, where you are today.</p></li>
          <li><span class="mono">02</span><h3>Ayesha replies herself</h3><p>Usually within one business day, with questions rather than a deck.</p></li>
          <li><span class="mono">03</span><h3>You get a free plan</h3><p>After a short call, a free architecture design: what to build first and what can wait.</p></li>
        </ol>
      </div>
    </section>

    <section class="section section--light rounded-top ct-main" data-theme="light">
      <div class="container">
        <div class="form-card ct-form" id="message">
          <div class="ct-form__head">
            <h2>Tell us what you're building.</h2>
            <p>A few lines is enough. Rough answers are fine.</p>
          </div>
          <form class="form" data-mailto="${EMAIL}" data-subject="New project enquiry from inoveys.com" novalidate>
            <fieldset class="field field--full ct-part">
              <legend><span class="ct-part__n mono">01</span>How would you like to work with us?</legend>
              <div class="ct-opts">
${[["build-my-product", "Build my product", "A Micro-Founder leads the whole build", true], ["embed-a-micro-founder", "Embed a Micro-Founder", "Senior judgement inside your team"], ["free-architecture-design", "Free architecture design", "Know what to build first"], ["not-sure", "Not sure yet", "We will work it out together"]].map(([v, t, d, on]) => `                <label class="ct-opt"><input type="radio" name="path" value="${v}" data-label="Path"${on ? " checked" : ""} /><span class="ct-opt__box"><span class="ct-opt__tick" aria-hidden="true"></span><b>${t}</b><small>${d}</small></span></label>`).join("\n")}
              </div>
            </fieldset>
            <p class="ct-part__title field--full"><span class="ct-part__n mono">02</span>About you</p>
            <div class="field"><label for="c-name">Name</label><input id="c-name" name="name" data-label="Name" autocomplete="name" placeholder="Your name" required /></div>
            <div class="field"><label for="c-email">Email</label><input id="c-email" name="email" type="email" data-label="Email" autocomplete="email" placeholder="you@company.com" required /></div>
            <div class="field field--full"><label for="c-site">Company website <small>(optional)</small></label><input id="c-site" name="website" type="url" data-label="Website" placeholder="https://" /></div>
            <p class="ct-part__title field--full"><span class="ct-part__n mono">03</span>The product</p>
            <div class="field field--full"><label for="c-what">What are you building?</label><textarea id="c-what" name="building" data-label="What are you building" placeholder="The problem, who it's for, and where you are today." required></textarea></div>
            <fieldset class="field field--full ct-part ct-part--budget">
              <legend><span class="ct-part__n mono">04</span>Budget range <small>(rough is fine)</small></legend>
              <div class="ct-seg">
${["Under $25k", "$25k–$75k", "$75k–$150k", "$150k+", "Not sure yet"].map((v) => `                <label><input type="radio" name="budget" value="${v}" data-label="Budget"${v === "Not sure yet" ? " checked" : ""} /><span>${v}</span></label>`).join("\n")}
              </div>
            </fieldset>
            <div class="form__foot">
              <p class="form__note">No auto-reply drip. A real reply from a real person, usually within one business day.</p>
              <button class="btn btn--lime btn--lg" type="submit"><span class="btn__label">Send to Ayesha</span>${ARROW}</button>
            </div>
            <p class="form__sent" hidden>Your email app should open with everything filled in. If it doesn't, email <a href="mailto:${EMAIL}">${EMAIL}</a> directly.</p>
          </form>
        </div>
      </div>
    </section>
`,
});

/* ================================================================
   FAQs
   ================================================================ */
const faqs = [
  ["Why not just go with a bigger, more established agency?", "Bigger usually means slower, with more layers between you and the people doing the work. With us, you talk directly to the person making the decisions, not an account manager relaying messages."],
  ["Why not just hire our own engineers instead?", "Hiring one engineer at a time usually costs more and takes longer than founders expect, and you're still the one making every architecture call. A micro-founder brings that judgment with them on day one."],
  ["Can't I just use a staff-augmentation shop?", "For extra hands, they're faster and cheaper. But they won't question whether you're building the right thing, and speed on the wrong thing just burns money faster."],
  ["How do I know you're not just another “AI” company riding the hype?", `Look at how we work, not our marketing: a real discovery process, an architecture breakdown in every case study, and senior-only staffing. <a class="link-arrow" href="${P.work}">See our work <svg><use href="#i-arrow"/></svg></a>`],
  ["What if my project is small, early, or a mess someone else left behind?", "That's exactly who we're built for. Early-stage validation and rescue projects are two of the most common ways an engagement with us starts."],
  ["Do we own the code once the project is done?", "Yes, completely. The IP is yours when the engagement ends. No holdback, no vendor lock-in, no buyout fee."],
  ["Will you sign an NDA, and how do you handle confidential ideas?", "Yes, as a matter of course, before any real conversation about your product. You don't have to ask."],
  ["We already have an in-house engineering team. Can you work alongside them?", `That's what our Embed a Micro-Founder model is for. It adds one specialist's judgment to your team rather than replacing it. <a class="link-arrow" href="${P.how}#models">Embed a micro-founder <svg><use href="#i-arrow"/></svg></a>`],
  ["How does pricing actually work?", `It depends on the model. Build My Product is scoped per project after discovery; Embed a Micro-Founder is typically a monthly arrangement. No hidden charges: the quote is the price. It all starts with a conversation. <a class="link-arrow" href="${P.contact}">Contact <svg><use href="#i-arrow"/></svg></a>`],
  ["Where are you located, and who do you work with?", "Our core delivery team and operating system are in Lahore, Pakistan. We work with founders and business leaders in the US, UK, Saudi Arabia and the UAE."],
];
/* FAQ page collects every FAQ on the site: its own general list, the home page, the services hub,
   and each service / sub-service page (they register in FAQ_SOURCES as they are built).
   Built as a function so it runs after those pages exist. Repeated questions are shown once. */
function faqPageBuild() {
  const strip = (s) => s.replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();
  const home = [...fs.readFileSync(path.join(ROOT, P.home), "utf8").matchAll(/<button class="faq__q"[^>]*>([\s\S]*?)<span class="faq__icon"[\s\S]*?<div class="faq__a"><div>([\s\S]*?)<\/div><\/div>/g)]
    .map((m) => [strip(m[1]), m[2].trim().replace(/^<p>|<\/p>$/g, "")]);
  const groups = [
    { id: "general", name: "Working with Inoveys", items: faqs, keepIds: true },
    { id: "home", name: "Micro-Founders &amp; how we start", items: home, from: [P.home + "#faq", "Home"] },
    { id: "services", name: "Choosing a service", items: svcFaqs, from: [P.services + "#faq", "Services"] },
    ...FAQ_SOURCES.map((s) => ({ id: slugify(s.name), name: amp(s.name), items: s.items, from: [s.file + "#faq", amp(s.name)], sub: s.sub })),
  ];
  const seen = new Set();
  for (const g of groups) g.items = g.items.filter(([q]) => { const k = strip(q).toLowerCase(); if (seen.has(k)) return false; seen.add(k); return true; });
  const live = groups.filter((g) => g.items.length);
  const total = live.reduce((n, g) => n + g.items.length, 0);
  let first = true;
  return page({
  file: P.faqs, active: "faqs", title: "FAQs",
  description: `Every question we get asked, in one place: working with Inoveys, Micro-Founders, choosing a service, and each of our AI, software, cloud and data services. ${total} answers.`,
  body: hero({
    crumb: `<span>Resources</span><span aria-hidden="true">/</span><span>FAQs</span>`, eyebrow: "Resources · FAQ",
    title: "Straight answers, <em>before you commit.</em>",
    lead: `Every question from across the site, in one place: ${total} answers, grouped by topic. Can't find yours? Ayesha reads every message herself.`,
    image: "assets/img/pages/faq-explaining.jpg",
    actions: btn("Ask your own question", P.contact),
  }) + `
    <!-- ============ FAQ LIST (all pages) ============ -->
    <section class="section section--light rounded-top" data-theme="light" id="faq">
      <div class="container faq-page faq-page--all">
        <div class="faq-page__aside">
          ${label("", "Frequently asked")}
          <h2 class="h2">Every question, <em>one place.</em></h2>
          <span class="faq-page__counter mono" data-faq-counter aria-live="polite">Question 01 of ${n2(total)}</span>
          <nav class="faq-topics" aria-label="FAQ topics">
${live.map((g) => `            <a href="#${g.id}"${g.sub ? ' class="is-sub"' : ""}><span>${g.name}</span><b class="mono">${n2(g.items.length)}</b></a>`).join("\n")}
          </nav>
        </div>
        <div class="faq-groups">
${live.map((g) => `          <div class="faq-group" id="${g.id}">
            <div class="faq-group__head"><h3>${g.name}</h3>${g.from ? `<a class="faq-group__from mono" href="${g.from[0]}">From the ${g.from[1]} page <svg aria-hidden="true"><use href="#i-arrow"/></svg></a>` : ""}</div>
            <div class="faq__list">
${g.items.map(([q, a], i) => {
  const id = g.keepIds ? "q" + n2(i + 1) : `${g.id}-q${n2(i + 1)}`;
  const open = first; first = false;
  return `              <div class="faq__item${open ? " is-open" : ""}" id="${id}">
                <button class="faq__q" type="button" aria-expanded="${open}"><span class="mono faq__n">${n2(i + 1)}</span><span class="faq__qt">${q}</span><span class="faq__icon" aria-hidden="true"></span></button>
                <div class="faq__a"><div><p>${a}</p><button class="faq__copy" type="button" data-copy="https://inoveys.com/resources/faqs#${id}"><svg aria-hidden="true"><use href="#i-link"/></svg><span class="copy-label">Copy link to this answer</span></button></div></div>
              </div>`;
}).join("\n")}
            </div>
          </div>`).join("\n")}
        </div>
      </div>
    </section>
` + endCta({
    title: "Heard enough? <em>Skip to the conversation.</em>",
    text: "Ayesha reads and replies to every message herself.",
    actions: btn("Message Ayesha directly", P.contact, "btn--lime btn--xl magnetic"),
    image: "assets/img/pages/cta-conversation.jpg",
  }),
  });
}

/* ================================================================
   BLOG
   ================================================================ */
const blog = page({
  file: P.blog, active: "blog", title: "Blog",
  description: "Perspectives from Inoveys: unfiltered writing on AI, distributed systems and the hard engineering decisions that keep software standing.",
  body: hero({
    crumb: `<span>Resources</span><span aria-hidden="true">/</span><span>Blog</span>`, eyebrow: "Perspectives",
    title: "What we think about, <em>before we build it.</em>",
    lead: "Unfiltered writing on AI, distributed systems, and the hard engineering decisions that keep software standing.",
    image: IMG.writing,
  }) + `
    <!-- ============ POSTS ============ -->
    <section class="section section--light rounded-top" data-theme="light" id="posts">
      <div class="container">
        <div class="empty" data-reveal>
          <span class="empty__num" aria-hidden="true">00</span>
          <div>
            ${label("", "Posts published")}
            <h2>The first post is being written.</h2>
            <p>We'd rather publish one useful piece than ten filler ones. In the meantime, the fastest way to hear how we think is to start a conversation.</p>
            ${btn("Start the conversation directly", P.contact, "btn--ink btn--md")}
          </div>
        </div>
        <div class="section-head--split" style="margin-top:clamp(64px,8vw,110px)">
          <div>
            ${label("", "Coming up")}
            <h2 class="h2" data-split>What we'll be <em>writing about.</em></h2>
          </div>
          <p class="body-lg muted" data-reveal>The questions we answer for clients every week, written down properly.</p>
        </div>
        <div class="topics">
          <article class="topic" data-reveal><span class="mono">01 · AI</span><h3>AI, without the hype</h3><p>Where AI actually earns its place in a product, and where it only adds cost and risk.</p><span class="topic__soon">Coming soon</span></article>
          <article class="topic" data-reveal><span class="mono">02 · Systems</span><h3>Distributed systems</h3><p>Concurrency, data and the architecture decisions that decide whether software stays standing.</p><span class="topic__soon">Coming soon</span></article>
          <article class="topic" data-reveal><span class="mono">03 · Product</span><h3>Hard product decisions</h3><p>Scope, MVPs and the discipline of deciding what not to build, from real engagements.</p><span class="topic__soon">Coming soon</span></article>
        </div>
      </div>
    </section>
`,
});

/* ================================================================
   CAREERS
   ================================================================ */
const careers = page({
  file: P.careers, active: "careers", title: "Careers",
  description: "Inoveys doesn't build headcount. We hand-pick micro-founders. Tell us the hardest problem you've solved.",
  body: hero({
    crumb: `<span>Resources</span><span aria-hidden="true">/</span><span>Careers</span>`, eyebrow: "Join the work",
    title: "We don't build headcount. We hand-pick <em>micro-founders.</em>",
    lead: "There's no open-roles board, because that's not how people join us. We want to hear from people who build like founders, own outcomes, and have solved hard distributed-systems or AI problems.",
    image: img("assets/img/svc-embedded-micro-founders.jpg"),
    actions: btn("Tell us what you've solved", "#reach-out"),
  }) + `
    <!-- ============ HOW PEOPLE JOIN ============ -->
    <section class="section section--light rounded-top" data-theme="light" id="how-people-join">
      <div class="container">
        <div class="section-head--split">
          <div>
            ${label("", "How people actually join")}
            <h2 class="h2" data-split>Three steps. <em>No job board.</em></h2>
          </div>
          <p class="body-lg muted" data-reveal>We match people to problems, not to vacancies.</p>
        </div>
        <div class="steps3">
          <article class="step3" data-reveal><span class="step3__num mono">Step 01 / 03</span><h3>You tell us what you've already solved.</h3><p>Not a job title or a list of frameworks. Describe the hardest real problem you owned, what broke, and what you did about it.</p></article>
          <article class="step3" data-reveal><span class="step3__num mono">Step 02 / 03</span><h3>We match you to a problem, not a vacancy.</h3><p>When a client brings a problem you've solved before, you're the person we call. That's how <a href="${P.people}">our people</a> join.</p></article>
          <article class="step3" data-reveal><span class="step3__num mono">Step 03 / 03</span><h3>You own that piece, end to end.</h3><p>Direct access to the founder, no ticket queue, and you stay invested after launch, exactly as described in <a href="${P.how}">How We Work</a>.</p></article>
        </div>
      </div>
    </section>

    <!-- ============ ALWAYS OPEN ============ -->
    <section class="section section--dark rounded-top" data-theme="dark" id="reach-out">
      <div class="container apply">
        <div>
          ${label("", "Always open")}
          <h2 class="h2" data-split>Tell us what you've <em>solved before.</em></h2>
          <p class="body-lg muted" data-reveal>No résumé upload. A few honest sentences about real work say more than two pages of bullet points.</p>
          <ul class="apply__list" data-reveal>
            <li><svg aria-hidden="true"><use href="#i-check"/></svg>Name the system, the constraint, and what broke.</li>
            <li><svg aria-hidden="true"><use href="#i-check"/></svg>Say what you decided, not only what you built.</li>
            <li><svg aria-hidden="true"><use href="#i-check"/></svg>Link to anything we can look at, if you have it.</li>
          </ul>
        </div>
        <div class="form-card" data-reveal>
          <h2>Send it over.</h2>
          <p>Specifics beat summaries.</p>
          <form class="form" data-mailto="${EMAIL}" data-subject="Careers: what I've solved" novalidate>
            <div class="field"><label for="k-name">Name</label><input id="k-name" name="name" data-label="Name" autocomplete="name" required /></div>
            <div class="field"><label for="k-email">Email</label><input id="k-email" name="email" type="email" data-label="Email" autocomplete="email" required /></div>
            <fieldset class="field field--full">
              <legend>Where you go deepest</legend>
              <div class="chips">
                ${chip("deepest", "Distributed systems", "Distributed systems", "Deepest in", true)}
                ${chip("deepest", "AI / ML", "AI / ML", "Deepest in")}
                ${chip("deepest", "Product engineering", "Product engineering", "Deepest in")}
                ${chip("deepest", "Something else", "Something else", "Deepest in")}
              </div>
            </fieldset>
            <div class="field field--full"><label for="k-problem">The hardest problem you've solved</label><textarea id="k-problem" name="problem" data-label="Hardest problem solved" placeholder="The system, the constraint, what broke, and what you decided." required></textarea><span class="field__hint">Specifics beat summaries.</span></div>
            <div class="field field--full"><label for="k-link">Somewhere we can see it <small>(optional)</small></label><input id="k-link" name="link" type="url" data-label="Link" placeholder="https://" /></div>
            <div class="form__foot">
              <p class="form__note">We read every one. If there's a match, you'll hear from a founder, not a recruiter.</p>
              <button class="btn btn--lime btn--lg" type="submit"><span class="btn__label">Send it over</span>${ARROW}</button>
            </div>
            <p class="form__sent" hidden>Your email app should open with everything filled in. If it doesn't, email <a href="mailto:${EMAIL}">${EMAIL}</a> directly.</p>
          </form>
        </div>
      </div>
    </section>
`,
});

/* ================================================================
   SERVICES
   ================================================================ */
const plans = [
  { name: "Discovery Sprint", tag: "Not sure yet", best: "Founders with a real problem who need clarity before committing a build budget.",
    inc: ["Five-question workshop", "Scoped feature map", "Architecture outline", "Fixed build estimate"], time: "1–2 weeks", cta: "Book a discovery call", href: CALENDLY },
  { name: "Build My Product", tag: "Most chosen", best: "Teams who need a product designed, built and launched end to end by one accountable team.",
    inc: ["Dedicated micro-founder lead", "Design, build, QA & launch", "Sprint demos every two weeks", "Full code & IP ownership"], time: "Scoped per project", cta: "Start a project", href: P.contact, featured: true },
  { name: "Embed a Micro-Founder", tag: "Have a team", best: "Companies with an in-house team that needs senior judgment, not just more hands.",
    inc: ["Senior engineer or AI expert", "Joins your standups & tools", "Shapes scope, owns outcomes", "Flexible monthly arrangement"], time: "Monthly", cta: "Talk about embedding", href: P.contact },
];
/* ---------- Services hub content (copy: "Inoveys Services Page" doc) ---------- */
const SM = (id) => SERVICE_MENU.find((c) => c.id === id);
const FREE_DESIGN = "Get a free architecture design";
/* the five service areas; "inside" items with a SUB_DESC entry link to their page */
const areas = [
  { id: "ai", menu: "ai-development", title: "AI Development", short: "AI that does a job inside your product or your business.", badge: ["8", "services"],
    icon: '<rect x="7" y="7" width="10" height="10" rx="2"/><path d="M10 3.5V7M14 3.5V7M10 17v3.5M14 17v3.5M3.5 10H7M3.5 14H7M17 10h3.5M17 14h3.5"/>', img: "assets/img/svc-ai-products.jpg",
    text: "Choose this when the product needs to read, answer, listen or act, or when your team repeats work a system could do. Before we pick a model, we check whether AI improves that job at all. Where it only adds complexity, we say so.",
    tools: ["LLM integrations", "AI agents", "RAG", "Vector databases", "Evaluation"],
    actions: [["Explore AI Development", "ai-development.html"], ["See AI agent development", "sub:AI Agent Development"]] },
  { id: "web", menu: "software-development", title: "Software Development", short: "Software built around how your business runs.", badge: ["8", "services"],
    icon: '<rect x="3" y="4" width="18" height="16" rx="2.5"/><path d="M3 8.5h18M6.5 6.2h.01M9 6.2h.01M9.5 13.5 7.5 15.5l2 2M14.5 13.5l2 2-2 2"/>', img: "assets/img/svc-saas-products.jpg",
    text: "Choose this when you are building something new, connecting systems that do not talk to each other, or replacing software that holds the business back. For an existing product, we map what carries weight before we touch any code.",
    tools: ["React", "Next.js", "TypeScript", "Python", "PostgreSQL"],
    actions: [["Explore Software Development", "software-development.html"], ["See MVP development", "sub:MVP Development"]] },
  { id: "cloud", menu: "cloud-data-devops", title: "Cloud, Data &amp; DevOps", short: "The foundations a product runs on.", badge: ["8", "services"],
    icon: '<path d="M7 18.5a4.5 4.5 0 0 1-.6-8.96A6 6 0 0 1 18 9.5a4.5 4.5 0 0 1-.5 9z"/><path d="m10 14 2-2 2 2M12 12v5"/>', img: "assets/img/services/cloud-datacenter.jpg",
    text: "Choose this when the product works but what sits under it does not: releases are manual, data is stuck in separate places, access and cost need control, or models have to run in production.",
    tools: ["AWS", "Google Cloud", "Microsoft Azure", "Docker", "Kubernetes"],
    actions: [["Explore Cloud, Data &amp; DevOps", "cloud-data-devops.html"], ["Talk about your infrastructure", P.contact]] },
  { id: "micro-founders", title: "Embedded Micro-Founders", short: "The same Micro-Founder, working inside your team.", badge: ["Joins", "your team"],
    icon: '<circle cx="12" cy="7.5" r="3.6"/><path d="M5 20c.7-3.9 3.5-6.2 7-6.2s6.3 2.3 7 6.2"/><path d="m15.5 4.2 1.6 1.6 3-3"/>', img: "assets/img/svc-embedded-micro-founders.jpg",
    text: "Every Inoveys project is led by a Micro-Founder. Choose this when you already have a team and want that person inside it, not leading a build from outside. They work to your roadmap, say what can wait, and answer for the result alongside your engineers.",
    inside: ["Works inside your meetings and tools", "Accountable for a result, not a list of tickets", "Adds delivery without waiting on a slow hire", "Keeps the product thinking in-house"],
    tools: ["Python", "TypeScript", "LangGraph", "AWS", "Docker"],
    actions: [["Embed a Micro-Founder", "micro-founders.html"], ["Meet the people", P.people]] },
  { id: "beyond", menu: "others", title: "Beyond the build", short: "Help people find, buy and understand what you built.", badge: ["3", "services"],
    icon: '<path d="M4 10v4h3l5 4V6L7 10z"/><path d="M15.5 9a4 4 0 0 1 0 6M18.5 6.5a7.5 7.5 0 0 1 0 11"/>', img: "assets/img/services/os-marketing.jpg",
    text: "Choose this when the product is built, or close, and the next problem is getting it noticed, sold or explained. Ask about any of them, and we will tell you plainly if someone else would serve you better.",
    tools: [],
    actions: [["Explore Beyond the build", "other-services.html"], ["Ask about marketing, sales or video", P.contact]] },
];
const hubHref = (h) => (h.startsWith("sub:") ? subHref(SERVICE_MENU.find((c) => c.subs.includes(h.slice(4))), h.slice(4)) : h);
const subLink = (name) => { const c = SERVICE_MENU.find((m) => m.subs.includes(name)); return `<a href="${subHref(c, name)}">${amp(name)}</a>`; };
const SUB_TOTAL = areas.filter((a) => a.menu).reduce((n, a) => n + (a.menu === "others" ? 0 : SM(a.menu).subs.length), 0);

const stages = [
  ["Discover", "Who your users are, and what problem you are solving.", "Users and problem named"],
  ["Decide", "How success is measured, what to build now and what can wait.", "A scope with a “now” and a “later”"],
  ["Design", "The product’s structure and main technical choices, drawn up before any code.", "Architecture design"],
  ["Build", "A right-sized team under your Micro-Founder, with updates you can see.", "Working product"],
  ["Launch", "Release, then stay with it. We do not disappear after launch.", "Live product"],
];
const begin = [
  { name: "Free architecture design", tag: "Not sure yet", time: "Free",
    best: "Founders and teams with an idea or an existing product who need to know how it should be built, and what to build first.",
    inc: ["The structure of your product", "Its main technical choices", "What to build first", "Done before any code is written"], cta: FREE_DESIGN, href: P.contact },
  { name: "Build my product", tag: "Ready to build", time: "Priced per project", featured: true,
    best: "Teams who need a product decided, designed and built, led by one Micro-Founder.",
    inc: ["A Micro-Founder leading the project", "A team right-sized to what the product needs now", "Direct access, no layers between you and the builders", "Inoveys answers for the quality, and stays after launch"],
    note: "Priced after the five questions. No hidden charges.", cta: "Talk to Ayesha", href: P.contact },
  { name: "Embed a Micro-Founder", tag: "Have a team", time: "Inside your team",
    best: "Companies with an in-house team that need senior judgement, not just more hands.",
    inc: ["Works inside your team and its tools", "Accountable for a result alongside your team", "Keeps product thinking in-house"], cta: "Work with a Micro-Founder", href: "micro-founders.html" },
];
/* industries: image comes from the matching home-page card (by its eyebrow); work = has a case study */
const hubInd = [
  ["Healthcare &amp; HealthTech", "Staff lose time to repetitive records and admin work.", ["AI Workflow Automation", "Document AI & OCR", "Software Modernization"], true],
  ["FinTech &amp; Financial Services", "Money moves through manual steps or older systems.", ["Third-Party API Integrations", "Software Modernization", "Cloud Security & Monitoring"], true],
  ["E-commerce &amp; Retail", "Customers ask the same questions across several channels.", ["AI Chatbot Development", "AI Agent Development", "Third-Party API Integrations"], true],
  ["Recruitment &amp; HRTech", "Screening and matching take up the recruiters’ day.", ["AI Workflow Automation", "Document AI & OCR"], true],
  ["SaaS &amp; Enterprise", "You are building a multi-tenant product, or adding AI to business software you already run.", ["SaaS Product Development", "AI Agent Development", "Cloud Architecture & Deployment"], true],
  ["Real Estate &amp; PropTech", "Listings, buyers and agents live in separate tools.", ["Third-Party API Integrations", "Web Application Development", "Data Engineering & ETL"], false],
  ["Oil &amp; Gas, Construction &amp; Automobile", "Data sits with equipment, projects and field teams in different places.", ["Data Engineering & ETL", "Data Analytics & BI"], false],
];
function hubIndGrid() {
  const home = fs.readFileSync(path.join(ROOT, P.home), "utf8");
  const imgs = new Map();
  for (const m of home.matchAll(/<article class="ind-card"[\s\S]*?<\/article>/g)) {
    const eb = (m[0].match(/ind-card__eyebrow">([^<]+)</) || [])[1];
    const im = m[0].match(/<img src="([^"]+)" alt="([^"]*)"/);
    if (eb && im) imgs.set(eb, [im[1], im[2]]);
  }
  const flip = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12a8 8 0 0 1 13.7-5.6L20 8.7M20 4v4.7h-4.7M20 12a8 8 0 0 1-13.7 5.6L4 15.3M4 20v-4.7h4.7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const cards = hubInd.map(([name, when, svcs, work], i) => {
    const [src, alt] = imgs.get(name) || (() => { throw new Error("index.html: no industry card for " + name); })();
    const n = n2(i + 1);
    return `<article class="ind-card ind-card--hub" data-industry-reveal data-flip>
            <div class="ind-card__inner">
              <div class="ind-card__face ind-card__front">
                <div class="ind-card__media"><img src="${src}" alt="${alt}" width="800" height="600" loading="lazy" decoding="async" /><span class="ind-card__num">${n}</span></div>
                <div class="ind-card__body">
                  <span class="ind-card__eyebrow">Start here if</span>
                  <h3>${name}</h3>
                  <p>${when}</p>
                </div>
                <button class="ind-card__toggle" type="button" aria-expanded="false" aria-label="Show services for ${name}">${flip}<span>Services</span></button>
              </div>
              <div class="ind-card__face ind-card__back" aria-hidden="true">
                <div class="ind-card__back-head"><span class="ind-card__num ind-card__num--dark">${n}</span><button class="ind-card__close" type="button" tabindex="-1" aria-label="Back to ${name} card">${flip}</button></div>
                <p class="ind-card__back-label mono">Open first</p>
                <h3>${name}</h3>
                <ul class="ind-card__svcs">${svcs.map((s) => `<li>${subLink(s).replace("<a ", '<a tabindex="-1" ')}</li>`).join("")}</ul>
                <a class="ind-card__cta" href="${work ? P.work : P.contact}" tabindex="-1">${work ? "See the work" : "Talk about it"} <svg aria-hidden="true"><use href="#i-arrow"/></svg></a>
              </div>
            </div>
          </article>`;
  });
  cards.push(`<a class="ind-card ind-card--ask" href="${P.contact}" data-industry-reveal>
            <span class="ind-card__eyebrow mono">Not listed?</span>
            <h3>Your industry has its own rules. <em>Tell us about them.</em></h3>
            <span class="ind-card__cta">Talk about your industry <svg aria-hidden="true"><use href="#i-arrow"/></svg></span>
          </a>`);
  return `        <div class="ind-grid ind-grid--svc ind-grid--hub">\n          ${cards.join("\n          ")}\n        </div>`;
}
const HUB_TOOLS = ["OpenAI", "Claude", "LangChain", "LangGraph", "Model Context Protocol", "PyTorch", "React", "Next.js", "TypeScript", "Tailwind CSS", "React Native", "Flutter", "Python (FastAPI, Django)", "Node.js", "NestJS", "Express.js", "Temporal", "LiveKit", "PostgreSQL", "MongoDB", "Redis", "MySQL", "Supabase", "AWS", "Google Cloud", "Microsoft Azure", "Docker", "Kubernetes", "Vercel"];
const situations = [
  ["You have an idea.", ["MVP Development", "SaaS Product Development"]],
  ["Your team repeats the same work by hand.", ["AI Workflow Automation", "AI Agent Development"]],
  ["Your software is holding the business back.", ["Software Modernization", "Custom Software Development"]],
  ["It works, but not reliably.", ["DevOps & CI/CD", "Cloud Architecture & Deployment"]],
];
const svcFaqs = [
  ["Which service should I start with?", "If you are not sure, start with the free architecture design. It sets out how your product should be built and what to build first, before any code is written. If you already know the problem, the starting points above show which area fits."],
  ["Can you work on a product that already exists?", "Yes. We map what carries weight before we touch any code, so we know what to protect. Software Modernization covers moving an older system to a newer stack. Either way, the architecture design comes first."],
  ["Do you only build AI products?", "No. AI Development is one of our core areas, and the others stand on their own. Where AI is part of a product, we use it where it earns its place, and say so where it does not."],
  ["Can I add a Micro-Founder to my own team?", "Yes. An embedded Micro-Founder works inside your team, joins your standups and is accountable for a result alongside you. Ayesha can tell you how it would fit your setup."],
  ["Do you also do marketing, sales and video?", "Yes. Marketing, Sales and Video Editing Services make up Beyond the build: campaigns and content, outreach and pipeline, and demos, explainers and social video to support a launch. If we are not the right fit, we will tell you plainly."],
];

const SVC_URL = "https://inoveys.com/services";
const svcPage = page({
  file: P.services, active: "services", title: "Services",
  description: "Inoveys services: AI development, software development, cloud, data and DevOps, embedded Micro-Founders and launch support. Every project led by a Micro-Founder.",
  body: hero({
    crumb: "<span>Services</span>", eyebrow: "Services",
    title: "AI, software, cloud, data and DevOps, <em>led by Micro-Founders.</em>",
    lead: "Five core areas, each with the services inside it. Find the one that matches the problem in front of you, then open it for the detail.",
    image: IMG.servers,
    actions: btn(FREE_DESIGN, P.contact) + btn("See our work", P.work, "btn--ghost btn--lg"),
    meta: `<span><b>${areas.length}</b> core service areas</span><span><b>${SUB_TOTAL}</b> engineering services</span><span><b>5</b> questions before any code</span><span><b>1</b> Micro-Founder on every project</span>`,
  }) + `
    <!-- ============ OVERVIEW ============ -->
    <section class="svc-intro section--white rounded-top" data-theme="light" id="overview" aria-label="Overview">
      <div class="container svc-intro__grid">
        <div class="svc-intro__label">${label("", "Overview")}</div>
          <ul class="svc-intro__points svc-intro__points--links">
${[["capabilities", "The core service areas"], ["process", "How a project runs"], ["engage", "Three ways to begin"], ["industries", "Industries"], ["where-to-start", "Where to start"], ["faq", "Questions"]].map(([id, t], i) => `            <li><a href="#${id}"><span class="mono">${n2(i + 1)}</span>${t}<svg aria-hidden="true"><use href="#i-arrow"/></svg></a></li>`).join("\n")}
          </ul>
        <div class="svc-intro__copy">
          <h2 class="svc-intro__lead">Start from the problem. <em>Then open the service that fits it.</em></h2>
          <p class="svc-intro__text">Every project here is led by a Micro-Founder. Three areas cover what gets built: AI Development, Software Development, and Cloud, Data &amp; DevOps. For teams that need senior judgement more than extra hands, we put a Micro-Founder inside your team. Beyond the build covers marketing, sales and video editing.</p>
          <p class="svc-intro__note">Not sure which one fits? Start with the free architecture design and we will work it out with you.</p>
          ${linkArrow(FREE_DESIGN, P.contact)}
        </div>
      </div>
    </section>

    <!-- ============ SERVICE AREAS ============ -->
    <section class="section section--light rounded-top" data-theme="light" id="capabilities">
      <div class="container">
        <div class="section-head--split">
          <div>
            ${label("01", "What we do")}
            <h2 class="h2" data-split>Core service areas, <em>and what sits inside each.</em></h2>
          </div>
          <p class="body-lg muted" data-reveal>Open a service for the detail. If two seem to fit, the free architecture design settles it.</p>
        </div>
        <div class="sx-stack" data-sx-stack>
${areas.map((c, i) => {
  const inside = c.inside ? c.inside.map((t) => `<li><svg aria-hidden="true"><use href="#i-check"/></svg><span>${t}</span></li>`)
    : SM(c.menu).subs.map((s) => `<li><svg aria-hidden="true"><use href="#i-check"/></svg><span>${subLink(s)}<small>${SUB_DESC[s]}</small></span></li>`);
  const [a1, a2] = c.actions;
  return `          <article class="sx sx--hub" id="${c.id}" style="--i:${i}" aria-labelledby="sx-${c.id}-title">
            <header class="sx__head">
              <span class="sx__num mono">${n2(i + 1)} / ${n2(areas.length)}</span>
              <span class="sx__icon" aria-hidden="true"><svg viewBox="0 0 24 24">${c.icon}</svg></span>
              <h3 class="sx__title" id="sx-${c.id}-title">${c.title}</h3>
              <p class="sx__short">${c.short}</p>
            </header>
            <div class="sx__inner">
              <div class="sx__media"><img src="${c.img}" alt="" loading="lazy" /><span class="sx__time mono"><b>${c.badge[0]}</b> ${c.badge[1]}</span></div>
              <div class="sx__body">
                <p class="sx__text">${c.text}</p>
                <div class="sx__cols${c.tools.length ? "" : " sx__cols--one"}">
                  <div>
                    <h4 class="mono">What’s inside</h4>
                    <ul class="sx__gets${c.inside ? "" : " sx__gets--subs"}">${inside.join("")}</ul>
                  </div>
${c.tools.length ? `                  <div>
                    <h4 class="mono">Tools</h4>
                    <ul class="sx__stack">${c.tools.map((s) => `<li>${s}</li>`).join("")}</ul>
                  </div>\n` : ""}                </div>
                <div class="sx__actions">${btn(a1[0], hubHref(a1[1]), "btn--ink btn--md")}${linkArrow(a2[0], hubHref(a2[1]))}</div>
              </div>
            </div>
          </article>`;
}).join("\n")}
        </div>
      </div>
    </section>

    <!-- ============ PROCESS TIMELINE ============ -->
    <section class="section section--dark rounded-top" data-theme="dark" id="process">
      <div class="container">
        <div class="section-head--split">
          <div>
            ${label("02", "How it runs")}
            <h2 class="h2" data-split>Five stages, <em>whichever service you start with.</em></h2>
          </div>
          <p class="body-lg muted" data-reveal>The stages stay the same across every service. What changes is what gets built inside them.</p>
        </div>
        <ol class="tl" data-tl>
          <span class="tl__track" aria-hidden="true"><span class="tl__fill"></span></span>
${stages.map(([t, d, out], i) => `          <li class="tl__step" data-reveal>
            <span class="tl__dot" aria-hidden="true"></span>
            <span class="tl__when mono">Stage ${n2(i + 1)}</span>
            <h3>${t}</h3>
            <p>${d}</p>
            <span class="tl__out"><svg aria-hidden="true"><use href="#i-check"/></svg>${out}</span>
          </li>`).join("\n")}
        </ol>
        <div class="tl__more" data-reveal>${linkArrow("Read the full method", P.how)}</div>
      </div>
    </section>

    <!-- ============ WAYS TO BEGIN ============ -->
    <section class="section section--light rounded-top" data-theme="light" id="engage">
      <div class="container">
        <div class="section-head--split">
          <div>
            ${label("03", "Ways to begin")}
            <h2 class="h2" data-split>Three ways <em>to begin.</em></h2>
          </div>
          <p class="body-lg muted" data-reveal>Start with a design, hand us the build, or add a Micro-Founder to the team you already have.</p>
        </div>
        <div class="plans">
${begin.map((p) => `          <article class="plan${p.featured ? " plan--featured" : ""}" data-reveal>
            <div class="plan__top"><span class="plan__tag mono">${p.tag}</span><span class="plan__time mono">${p.time}</span></div>
            <h3>${p.name}</h3>
            <p class="plan__best"><b>Best for</b> ${p.best}</p>
            <ul class="plan__list">${p.inc.map((x) => `<li><svg aria-hidden="true"><use href="#i-check"/></svg>${x}</li>`).join("")}</ul>
            ${p.note ? `<p class="plan__note">${p.note}</p>` : ""}
            ${btn(p.cta, p.href, `${p.featured ? "btn--lime" : "btn--ink"} btn--md`)}
          </article>`).join("\n")}
        </div>
      </div>
    </section>

    <!-- ============ INDUSTRIES ============ -->
    <section class="industries industries--grid section section--dark rounded-top" data-theme="dark" id="industries" aria-labelledby="industries-title">
      <div class="container">
        <div class="industries__head">
          <div>
            ${label("04", "Industries")}
            <h2 class="h2" id="industries-title" data-split>Industries <em>we build for.</em></h2>
          </div>
          <div class="industries__aside">
            <p class="industries__lead" data-reveal>Find your industry to see which services to open first. Turn a card over for the list.</p>
            ${btn("Talk about your industry", P.contact, "btn--lime btn--md industries__cta")}
          </div>
        </div>
${hubIndGrid()}
      </div>
      <p class="svc-marquee__label mono">Technologies we build with</p>
      <div class="marquee svc-marquee" data-marquee data-marquee-speed="0.45" aria-label="Technologies we build with">
        <div class="marquee__track">
${[0, 1].map((k) => `          <div class="marquee__group"${k ? ' aria-hidden="true"' : ""}>${HUB_TOOLS.map((t) => `<span class="svc-marquee__item">${t}</span>`).join("")}</div>`).join("\n")}
        </div>
      </div>
    </section>

    <!-- ============ WHERE TO START + FAQ ============ -->
    <section class="section section--light rounded-top" data-theme="light" id="faq">
      <div class="container">
        <div class="start-head" id="where-to-start">
          ${label("", "Where to start")}
          <h2 class="h2" data-split>Not sure which area? <em>Start from your situation.</em></h2>
        </div>
        <div class="promises promises--start">
${situations.map(([t, subs], i) => `          <div class="promise" data-reveal><span class="promise__n mono">${n2(i + 1)}</span><h3>${t}</h3><ul class="promise__links">${subs.map((s) => `<li>${subLink(s)}<span>${SUB_DESC[s]}</span></li>`).join("")}</ul></div>`).join("\n")}
        </div>
        <div class="faq-page svc-faq">
          <div class="faq-page__aside">
            ${label("05", "Questions")}
            <h2 class="h2" data-split>Questions before you <em>pick a service.</em></h2>
            <span class="faq-page__counter mono" data-faq-counter aria-live="polite">Question 01 of ${n2(svcFaqs.length)}</span>
            ${linkArrow("All FAQs", P.faqs)}
          </div>
          <div class="faq__list">
${svcFaqs.map(([q, a], i) => {
  const id = "sq" + n2(i + 1);
  return `            <div class="faq__item${i === 0 ? " is-open" : ""}" id="${id}">
              <button class="faq__q" type="button" aria-expanded="${i === 0}"><span class="mono faq__n">${n2(i + 1)}</span><span class="faq__qt">${q}</span><span class="faq__icon" aria-hidden="true"></span></button>
              <div class="faq__a"><div><p>${a}</p><button class="faq__copy" type="button" data-copy="${SVC_URL}#${id}"><svg aria-hidden="true"><use href="#i-link"/></svg><span class="copy-label">Copy link to this answer</span></button></div></div>
            </div>`;
}).join("\n")}
          </div>
        </div>
      </div>
    </section>
` + endCta({
    title: "Not sure which service you need? <em>That is a normal place to start.</em>",
    text: "Describe the product or the problem. Ayesha answers every message herself, usually within one business day.",
    actions: btn(FREE_DESIGN, P.contact, "btn--lime btn--xl magnetic") + linkArrow("Or book a 30-minute call", CALENDLY),
    image: IMG.rebar,
  }),
});

/* ================================================================
   MAIN SERVICE PAGES (ai-development.html, software-development.html,
   cloud-data-devops.html, micro-founders.html, other-services.html)
   One template, one config per page. Card ids are slugify(title), so the
   mega-menu sub links (category.html#sub-slug) land on the right card.
   ================================================================ */
/* Tech logos live in the home page sprite; copy only the symbols a page uses. */
const HOME_HTML = fs.readFileSync(path.join(ROOT, P.home), "utf8");
function homeSymbols(ids) {
  return ids.map((id) => {
    const m = HOME_HTML.match(new RegExp(`<symbol id="${id}"[\\s\\S]*?</symbol>`));
    if (!m) throw new Error("index.html: no sprite symbol " + id);
    return "    " + m[0];
  }).join("\n");
}
const pad2 = (n) => String(n).padStart(2, "0");
const initials = (n) => n.replace(/[^A-Za-z0-9 ]/g, "").split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]).join("").toUpperCase();

/* ---------- service-page sections shared by svcDetail (main services) and docPage (doc pages) ---------- */
function sdHero(c, crumbs, eyebrow, target) {
  return `    <!-- ============ PAGE HERO ============ -->
    <section class="page-hero sd-hero section--dark" data-theme="dark">
      <div class="page-hero__media" aria-hidden="true"><img class="page-hero__img" src="${c.image}" alt="" /></div>
      <div class="page-hero__shade" aria-hidden="true"></div>
      <div class="page-hero__grid" aria-hidden="true"></div>
      <div class="container sd-hero__grid">
        <div class="sd-hero__copy">
          <nav class="crumbs mono" aria-label="Breadcrumb"><a href="${P.home}">Home</a><span aria-hidden="true">/</span>${crumbs}</nav>
          <div class="hero__eyebrow"><span class="sq"></span>${eyebrow}</div>
          <h1 class="page-hero__title">${c.heroTitle}</h1>
          <p class="page-hero__lead">${c.lead}</p>
          <div class="page-hero__actions">${btn(c.heroCta2, target, "btn--white btn--lg sd-hero__btn")}${linkArrow("Book a 30-min call", "#book")}</div>
          <div class="page-hero__meta mono">${c.meta}</div>
        </div>
        <aside class="sd-form-card" aria-labelledby="sd-form-title">
          <span class="sd-form-card__kicker mono"><i></i>${c.formKicker || "Free · No obligation"}</span>
          <h2 id="sd-form-title">${c.heroCta || "Get a free architecture design"}</h2>
          <form class="sd-form" data-mailto="${EMAIL}" data-subject="${amp(c.name)} enquiry from inoveys.com" novalidate>
            <input type="hidden" name="service" data-label="Service" value="${amp(c.name)}" />
            <label class="sd-form__field"><span>Name</span><input name="name" data-label="Name" autocomplete="name" required /></label>
            <label class="sd-form__field"><span>Work email</span><input name="email" type="email" data-label="Email" autocomplete="email" required /></label>
            <label class="sd-form__field"><span>${c.formQ || "What are you building?"}</span><textarea name="building" rows="3" data-label="What are you building" placeholder="The problem, who it’s for, where you are today." required></textarea></label>
            <button class="btn btn--lime btn--lg sd-form__btn" type="submit"><span class="btn__label">Send to Ayesha</span>${ARROW}</button>
            <p class="form__sent" hidden>Your email app should open with everything filled in. If it doesn’t, email <a href="mailto:${EMAIL}">${EMAIL}</a>.</p>
          </form>
          <p class="sd-form-card__note">${c.formNote || "A real reply from a real person, usually within one business day. NDA on request."}</p>
        </aside>
      </div>
    </section>
`;
}

function sdProcess(c, idx) {
  return `
    <!-- ============ PROCESS ============ -->
    <section class="section section--dark rounded-top" data-theme="dark" id="process">
      <div class="container">
        <div class="section-head--split">
          <div>
            ${label(idx(), c.proc.label)}
            <h2 class="h2">${c.proc.h2}</h2>
          </div>
          <p class="body-lg muted">${c.proc.p}</p>
        </div>
${c.proc.lead || ""}        <ol class="tl" data-tl>
          <span class="tl__track" aria-hidden="true"><span class="tl__fill"></span></span>
${c.proc.steps.map(([t, w, d, o], i) => `          <li class="tl__step">
            <span class="tl__dot" aria-hidden="true"></span>
            <span class="tl__when mono">${pad2(i + 1)} · ${w}</span>
            <h3>${t}</h3>
            <p>${d}</p>
            <span class="tl__out"><svg aria-hidden="true"><use href="#i-check"/></svg>${o}</span>
          </li>`).join("\n")}
        </ol>
      </div>
    </section>
`;
}

function sdStack(c, idx) {
  return `
    <!-- ============ STACK ============ -->
    <section class="section section--white rounded-top ai-stack" data-theme="light" id="stack">
      <div class="container">
        <div class="section-head--split">
          <div>
            ${label(idx(), c.stack.label || "Technology")}
            <h2 class="h2">${c.stack.h2}</h2>
          </div>
          <p class="body-lg muted">${c.stack.p}</p>
        </div>
        <div class="ai-stack__groups">
${c.stack.groups.map(([g, items]) => `          <div class="stack-group">
            <h3 class="stack-group__title mono">${g}</h3>
            <ul class="stack-grid">${items.map(([id, nm, col]) => `<li class="stack-tile"${col ? ` style="--brand:${col}"` : ""}>${id ? `<svg class="stack-tile__logo" aria-hidden="true"><use href="#${id}"/></svg>` : `<span class="stack-tile__mono" aria-hidden="true">${initials(nm)}</span>`}<span>${nm}</span></li>`).join("")}</ul>
          </div>`).join("\n")}
        </div>
      </div>
    </section>
`;
}

function sdBanner(c) {
  return `
    <!-- ============ IMAGE BANNER ============ -->
    <section class="sd-banner section--dark rounded-top" data-theme="dark" aria-label="Talk to us">
      <div class="sd-banner__media" aria-hidden="true"><img src="${c.banner.img}" alt="" loading="lazy" /></div>
      <div class="sd-banner__shade" aria-hidden="true"></div>
      <div class="container sd-banner__inner">
        <h2 class="h2">${c.banner.h2}</h2>
        <p class="body-lg">${c.banner.p}</p>
        <div class="sd-banner__actions">${btn("Get a free architecture design", P.contact)}${btn("Book a 30-min call", "#book", "btn--ghost btn--lg")}</div>
      </div>
    </section>
`;
}

function sdFaq(c, idx, url) {
  return `
    <!-- ============ FAQ ============ -->
    <section class="section section--light rounded-top" data-theme="light" id="faq">
      <div class="container">
        <div class="faq-page svc-faq">
          <div class="faq-page__aside">
            ${label(idx(), c.faq.label)}
            <h2 class="h2">${c.faq.h2}</h2>
            <span class="faq-page__counter mono" data-faq-counter aria-live="polite">Question 01 of ${pad2(c.faq.items.length)}</span>
            ${linkArrow("All FAQs", P.faqs)}
          </div>
          <div class="faq__list">
${c.faq.items.map(([q, a], i) => {
  const id = "q" + pad2(i + 1);
  return `            <div class="faq__item${i === 0 ? " is-open" : ""}" id="${id}">
              <button class="faq__q" type="button" aria-expanded="${i === 0}"><span class="mono faq__n">${pad2(i + 1)}</span><span class="faq__qt">${q}</span><span class="faq__icon" aria-hidden="true"></span></button>
              <div class="faq__a"><div><p>${a}</p><button class="faq__copy" type="button" data-copy="${url}#${id}"><svg aria-hidden="true"><use href="#i-link"/></svg><span class="copy-label">Copy link to this answer</span></button></div></div>
            </div>`;
}).join("\n")}
          </div>
        </div>
      </div>
    </section>
`;
}

function sdBook(c) {
  return `
    <!-- ============ BOOK A CALL ============ -->
    <section class="book section--dark rounded-top" data-theme="dark" id="book">
      <div class="book__media" aria-hidden="true"><img src="${c.book.image || IMG.rebar}" alt="" loading="lazy" /></div>
      <div class="book__shade" aria-hidden="true"></div>
      <div class="container book__grid">
        <div class="book__copy">
          ${label("", "Next step")}
          <h2 class="h2">${c.book.h2}</h2>
          <p class="body-lg">${c.book.p}</p>
          <ol class="book__steps">
${c.book.steps.map(([b, t], i) => `            <li><span class="mono">${pad2(i + 1)}</span><div><b>${b}</b>${t}</div></li>`).join("\n")}
          </ol>
        </div>
        <aside class="book__card" aria-label="Book a call">
          <div class="book__card-top">
            <span class="book__live mono"><i></i>Free · 30 minutes</span>
            <span class="book__via mono">Google Meet or Zoom</span>
          </div>
          <h3>${c.book.card}</h3>
          <p class="book__who"><span class="book__avatar" aria-hidden="true"><img src="assets/img/pages/ayesha-avatar.jpg" alt="" width="44" height="44" loading="lazy" /></span><span><b>Ayesha Maryam</b>${c.book.who || "Chief Revenue Officer. Replies to every message herself."}</span></p>
          <ul class="book__list">
${(c.book.list || ["NDA signed before details, if you need one", "A Micro-Founder joins, not a sales rep", "No obligation to build with us"]).map((x) => `            <li><svg aria-hidden="true"><use href="#i-check"/></svg>${x}</li>`).join("\n")}
          </ul>
          <a class="btn btn--lime btn--lg book__btn" href="${CALENDLY}" target="_blank" rel="noopener"><span class="btn__label">${c.book.btn || "Pick a time"}</span>${ARROW}</a>
          <div class="book__alt">
            <a href="mailto:${EMAIL}">${EMAIL}</a>
            <a href="tel:${PHONE_TEL}">${PHONE}</a>
          </div>
        </aside>
      </div>
    </section>
`;
}

function svcDetail(c) {
  const logoIds = c.stack ? [...new Set(c.stack.groups.flatMap(([, items]) => items.map(([id]) => id).filter(Boolean)))] : [];
  const sprite = logoIds.length ? `  <svg width="0" height="0" style="position:absolute" aria-hidden="true">\n${homeSymbols(logoIds)}\n  </svg>\n` : "";
  let n = 0;
  const idx = () => pad2(++n);
  const svcCount = c.services.length;
  if (c.faq) FAQ_SOURCES.push({ name: c.name, file: c.file, items: c.faq.items });
  const sec = [];

  sec.push(`
    <!-- ============ OVERVIEW: logos + challenges ============ -->
    <section class="sd-chal section--white rounded-top" data-theme="light" id="overview" aria-label="Overview">
      <div class="container">
        <div class="sd-chal__grid">
          <figure class="sd-chal__media">
            <img src="${c.chal.img}" alt="" loading="lazy" />
            <figcaption class="sd-chal__badge"><b>${c.chal.stat[0]}</b><span>${c.chal.stat[1]}</span></figcaption>
          </figure>
          <div class="sd-chal__copy">
            ${label("", "The problem we solve")}
            <h2 class="h2">${c.chal.h2}</h2>
            <p class="sd-chal__text">${c.introText}</p>
            <ul class="sd-chal__list">
${c.chal.items.map(([t, d], i) => `              <li><span class="sd-chal__n mono">${pad2(i + 1)}</span><div><h3>${t}</h3><p>${d}</p></div></li>`).join("\n")}
            </ul>
          </div>
        </div>
      </div>
    </section>
`);

  sec.push(`
    <!-- ============ SERVICES ============ -->
    <section class="section section--light rounded-top" data-theme="light" id="services-list">
      <div class="container">
        <div class="section-head--split">
          <div>
            ${label(idx(), c.svcLabel || "What’s inside")}
            <h2 class="h2">${c.svcH2}</h2>
          </div>
          <p class="body-lg muted">${c.svcP}</p>
        </div>
        <div class="ai-grid${svcCount === 3 ? " ai-grid--3" : ""}">
${c.services.map((s, i) => {
  const more = c.subDir ? `${c.subDir}/${subSlug(s.t)}.html` : pageOr(slugify(s.t) + ".html", "");
  return `          <article class="ai-card" id="${slugify(s.t)}">
            <header class="ai-card__head">
              <span class="ai-card__icon" aria-hidden="true"><svg viewBox="0 0 24 24">${s.icon}</svg></span>
              <div>
                <span class="ai-card__num mono">${pad2(i + 1)} / ${pad2(svcCount)}</span>
                <h3 class="ai-card__title">${amp(s.t)}</h3>
              </div>
            </header>
            <p class="ai-card__text">${s.text}</p>
            <div class="ai-card__cols">
              <div>
                <h4 class="ai-card__label mono">${c.usesLabel || "Use cases"}</h4>
                <ul class="ai-card__uses">${s.uses.map((u) => `<li>${u}</li>`).join("")}</ul>
              </div>
              <div>
                <h4 class="ai-card__label mono">${c.tagsLabel || "Built with"}</h4>
                <ul class="ai-card__tags">${s.tags.map((t) => `<li>${t}</li>`).join("")}</ul>
              </div>
            </div>
            <a class="ai-card__link" href="${more || P.contact}">${more ? "Learn more" : c.cardCta || "Discuss this service"}<span class="visually-hidden">: ${amp(s.t)}</span> <svg aria-hidden="true"><use href="#i-arrow"/></svg></a>
          </article>`;
}).join("\n")}
        </div>
        <div class="sd-pill">
          <p>${c.pill}</p>
          ${btn("Get a free architecture design", P.contact, "btn--ink btn--md")}
        </div>
      </div>
    </section>
`);

  if (c.compare) sec.push(`
    <!-- ============ COMPARE ============ -->
    <section class="section section--white rounded-top" data-theme="light" id="compare">
      <div class="container">
        <div class="section-head--split">
          <div>
            ${label(idx(), c.compare.label)}
            <h2 class="h2">${c.compare.h2}</h2>
          </div>
          <p class="body-lg muted">${c.compare.p}</p>
        </div>
        ${compareTable(c.compare.head, c.compare.rows)}
      </div>
    </section>
`);

  sec.push(`
    <!-- ============ BENEFITS ============ -->
    <section class="section section--white rounded-top" data-theme="light" id="benefits">
      <div class="container">
        <div class="section-head--split">
          <div>
            ${label(idx(), "What it changes")}
            <h2 class="h2">${c.ben.h2}</h2>
          </div>
          <p class="body-lg muted">${c.ben.p}</p>
        </div>
        <div class="sd-ben">
${c.ben.items.map(([ic, t, d]) => `          <article class="sd-ben__item">
            <span class="sd-ben__icon" aria-hidden="true"><svg viewBox="0 0 24 24">${IC[ic]}</svg></span>
            <h3>${t}</h3>
            <p>${d}</p>
          </article>`).join("\n")}
        </div>
      </div>
    </section>
`);

  sec.push(sdProcess(c, idx));
  if (c.stack) sec.push(sdStack(c, idx));
  sec.push(sdBanner(c));

  if (c.work) sec.push(`
    <!-- ============ WORK ============ -->
    <section class="section section--light rounded-top" data-theme="light" id="work">
      <div class="container">
        <div class="section-head--split">
          <div>
            ${label(idx(), c.work.label)}
            <h2 class="h2">${c.work.h2}</h2>
          </div>
          <div class="ai-work__aside">
            <p class="body-lg muted">${c.work.p}</p>
            ${linkArrow("All case studies", P.work)}
          </div>
        </div>
        <div class="sd-cases">
${c.work.items.map(([nm, k, h, d, im]) => `          <article class="sd-case">
            <div class="sd-case__body">
              <span class="sd-case__kind mono">${k}</span>
              <h3>${h}</h3>
              <p>${d}</p>
              <div class="sd-case__foot"><span class="sd-case__brand">${nm}</span>${linkArrow("Read the case study", P.work)}</div>
            </div>
            <div class="sd-case__img"><img src="${im}" alt="" loading="lazy" /></div>
          </article>`).join("\n")}
        </div>
      </div>
    </section>
`);

  if (c.plans !== false) sec.push(`
    <!-- ============ ENGAGEMENT MODELS ============ -->
    <section class="section section--white rounded-top" data-theme="light" id="engage">
      <div class="container">
        <div class="section-head--split">
          <div>
            ${label(idx(), "Ways to engage")}
            <h2 class="h2">Three ways to <em>work together.</em></h2>
          </div>
          <p class="body-lg muted">Start small and prove the fit, hand us the whole product, or add one Micro-Founder to the team you already have.</p>
        </div>
        <div class="plans">
${plans.map((p) => `          <article class="plan${p.featured ? " plan--featured" : ""}">
            <div class="plan__top"><span class="plan__tag mono">${p.tag}</span><span class="plan__time mono">${p.time}</span></div>
            <h3>${p.name}</h3>
            <p class="plan__best"><b>Best for</b> ${p.best}</p>
            <ul class="plan__list">${p.inc.map((x) => `<li><svg aria-hidden="true"><use href="#i-check"/></svg>${x}</li>`).join("")}</ul>
            ${p.href.startsWith("http") ? `<a class="btn ${p.featured ? "btn--lime" : "btn--ink"} btn--md" href="${p.href}" target="_blank" rel="noopener"><span class="btn__label">${p.cta}</span>${ARROW}</a>` : btn(p.cta, p.href, `${p.featured ? "btn--lime" : "btn--ink"} btn--md`)}
          </article>`).join("\n")}
        </div>
      </div>
    </section>
`);

  const url = "https://inoveys.com/" + c.file.replace(/\.html$/, "");
  sec.push(sdFaq(c, idx, url));
  sec.push(sdBook(c));

  const heroHtml = sdHero(c, `<a href="${P.services}">Services</a><span aria-hidden="true">/</span><span>${amp(c.name)}</span>`, amp(c.name), "#services-list");
  return page({
    file: c.file, active: "services", bodyClass: "page--sd", title: c.title, description: c.desc,
    body: sprite + heroHtml + sec.join(""),
  });
}


/* ---------- icons (24px stroke) ---------- */
const IC = {
  agent: '<rect x="5" y="7" width="14" height="11" rx="3"/><path d="M12 3.5V7M9 12h.01M15 12h.01M9.5 15h5M3 11.5v3M21 11.5v3"/>',
  spark: '<path d="M12 3.5 14 9l5.5 2-5.5 2-2 5.5-2-5.5-5.5-2L10 9z"/><path d="M18.5 3.5v3M17 5h3"/>',
  doc: '<path d="M5 4.5h10.5L19 8v11.5H5z"/><path d="M15 4.5V8h4M8.5 12h7M8.5 15.5h4.5"/>',
  chat: '<path d="M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v7a2.5 2.5 0 0 1-2.5 2.5H10l-4.5 4v-4h0A1.5 1.5 0 0 1 4 14.5z"/><path d="M8.5 10h.01M12 10h.01M15.5 10h.01"/>',
  mic: '<rect x="9" y="3.5" width="6" height="10.5" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5v3M8.5 20.5h7"/>',
  flow: '<circle cx="6" cy="6.5" r="2.5"/><circle cx="18" cy="17.5" r="2.5"/><path d="M8.5 6.5H14a3 3 0 0 1 3 3v5.5M6 9v5.5a3 3 0 0 0 3 3h6.5"/>',
  scan: '<path d="M6 3.5h8l4 4V20.5H6z"/><path d="M14 3.5v4h4M9 12.5h6M9 16h4"/><path d="M3.5 9V5.5M3.5 15v3.5M20.5 15v3.5"/>',
  eye: '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/>',
  blocks: '<rect x="3.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.5"/><path d="M17 13.5v7M13.5 17h7"/>',
  browser: '<rect x="3" y="4" width="18" height="16" rx="2.5"/><path d="M3 8.5h18M6.5 6.2h.01M9 6.2h.01M9.5 13.5 7.5 15.5l2 2M14.5 13.5l2 2-2 2"/>',
  layers: '<path d="M12 3.5 21 8l-9 4.5L3 8z"/><path d="m3 12 9 4.5 9-4.5M3 16l9 4.5 9-4.5"/>',
  rocket: '<path d="M13.5 4.5c3-1.2 5.5-1 6-.5s.7 3-.5 6l-5.5 5.5-5-5z"/><path d="M8.5 10.5 5 10l-1.5 2.5 4 1M13.5 15.5l.5 3.5-2.5 1.5-1-4M5.5 18.5c0-1.5 1-2.5 2.5-2.5"/><circle cx="15" cy="9" r="1.3"/>',
  screen: '<rect x="3" y="4.5" width="18" height="12" rx="2"/><path d="M8.5 20h7M12 16.5V20M7 8.5h6M7 11.5h10"/>',
  server: '<rect x="4" y="4" width="16" height="6.5" rx="1.8"/><rect x="4" y="13.5" width="16" height="6.5" rx="1.8"/><path d="M7.5 7.25h.01M7.5 16.75h.01M11 7.25h5.5M11 16.75h5.5"/>',
  plug: '<path d="M9 3.5V8M15 3.5V8M6.5 8h11v3a5.5 5.5 0 0 1-11 0zM12 16.5v4"/>',
  refresh: '<path d="M19.5 8.5A8 8 0 0 0 5 7M4.5 15.5A8 8 0 0 0 19 17"/><path d="M19.5 4v4.5H15M4.5 20v-4.5H9"/>',
  cloud: '<path d="M7 18.5a4.5 4.5 0 0 1-.6-8.96A6 6 0 0 1 18 9.5a4.5 4.5 0 0 1-.5 9z"/><path d="m10 14 2-2 2 2M12 12v5"/>',
  pipeline: '<circle cx="5" cy="12" r="2"/><circle cx="12" cy="6" r="2"/><circle cx="12" cy="18" r="2"/><circle cx="19" cy="12" r="2"/><path d="m6.6 10.8 3.8-3.6M6.6 13.2l3.8 3.6M13.6 7.2l3.8 3.6M13.6 16.8l3.8-3.6"/>',
  globe: '<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.5 2.6 3.5 5.5 3.5 8.5s-1 5.9-3.5 8.5c-2.5-2.6-3.5-5.5-3.5-8.5s1-5.9 3.5-8.5z"/>',
  db: '<ellipse cx="12" cy="6" rx="7.5" ry="2.8"/><path d="M4.5 6v6c0 1.55 3.36 2.8 7.5 2.8s7.5-1.25 7.5-2.8V6M4.5 12v6c0 1.55 3.36 2.8 7.5 2.8s7.5-1.25 7.5-2.8v-6"/>',
  chart: '<path d="M4 20V4M4 20h16"/><path d="m7.5 15 3.5-4 3 2.5 5-6.5"/>',
  gauge: '<path d="M4.5 17a8 8 0 1 1 15 0"/><path d="m12 13 3.5-4.5"/><circle cx="12" cy="13.5" r="1.3"/>',
  box: '<path d="m12 3.5 8 4.25v8.5L12 20.5l-8-4.25v-8.5z"/><path d="m4 7.75 8 4.25 8-4.25M12 12v8.5"/>',
  shield: '<path d="M12 3 4.5 6v5.5c0 4.6 3.2 8.3 7.5 9.5 4.3-1.2 7.5-4.9 7.5-9.5V6z"/><path d="m8.8 12.2 2.3 2.3 4.4-4.6"/>',
  people: '<circle cx="9" cy="8" r="3.2"/><path d="M3 19.5c.5-3.3 3-5.3 6-5.3s5.5 2 6 5.3"/><circle cx="17" cy="9" r="2.4"/><path d="M16.5 14.3c2.4.2 4 1.8 4.5 4.6"/>',
  target: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="1"/>',
  bolt: '<path d="M13 3 5 13.5h6L10 21l8-10.5h-6z"/>',
  compass: '<circle cx="12" cy="12" r="8.5"/><path d="m15.5 8.5-2 5-5 2 2-5z"/>',
  megaphone: '<path d="M4 10v4a1 1 0 0 0 1 1h2l6 4V5L7 9H5a1 1 0 0 0-1 1zM16.5 9a4 4 0 0 1 0 6M19 6.5a7.5 7.5 0 0 1 0 11"/>',
  handshake: '<path d="m3 11 4-4 3.5 1.5L13 7l4 1 4 3"/><path d="m3 11 6.5 6.5a1.5 1.5 0 0 0 2.1 0L18 11M10 14l2 2M12.5 12.5l2 2"/>',
  film: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M7 5v14M17 5v14M3 9.5h4M3 14.5h4M17 9.5h4M17 14.5h4"/><path d="m10.5 10 3.5 2-3.5 2z"/>',
};

/* Per-page content for the Cubix-style sections: challenges, benefits, banner, pill. */
const SIMG = (n) => `assets/img/services/${n}.jpg`;
const SD_EXTRA = {
  mf: {
    chal: { img: SIMG("mf-team"), stat: ["1", "project at a time for every Micro-Founder"],
      h2: "Hiring adds capacity. <em>It rarely adds judgment.</em>",
      items: [["Senior hires take months", "By the time the right person starts, the roadmap has already moved on."],
        ["Contractors wait for tickets", "Work gets done, but nobody asks whether it is the right work."],
        ["Decisions without an owner", "Scope, architecture and trade-offs decided by whoever is in the meeting."]] },
    pill: "Need someone to <span>own</span> the outcome? Let’s find the right Micro-Founder.",
    ben: { h2: "What a Micro-Founder <em>brings to your team.</em>", p: "Founder judgment inside your team, on terms that flex with your roadmap.",
      items: [["compass", "Senior judgment from week one", "Someone who has made these calls on their own products, in your standups."],
        ["target", "Clear ownership", "One person accountable for an agreed outcome, reporting against it openly."],
        ["bolt", "Flexible capacity", "Scale up or down month to month as the roadmap changes."],
        ["gauge", "No recruitment cost", "No agency fees, no notice periods, no months of interviews."],
        ["doc", "Knowledge stays with you", "Decisions written down and your engineers mentored along the way."],
        ["chat", "Direct access", "You talk to the person doing the work, not an account manager."]] },
    banner: { img: SIMG("mf-workshop"), h2: "Need judgment, not just hands? <em>Meet a Micro-Founder.</em>", p: "Tell us about your product and team. We will suggest a match, and you meet them before deciding anything." },
  },
  os: {
    chal: { img: SIMG("os-meeting"), stat: ["1", "team that already knows what your product does"],
      h2: "A good product still needs <em>people to hear about it.</em>",
      items: [["Launches nobody notices", "Months of building, then a quiet launch post and silence."],
        ["Sales without a clear story", "Every pitch explains the product differently, and prospects notice."],
        ["Demos that confuse", "Recordings that show every button instead of the one thing that matters."]] },
    pill: "Launching <span>soon</span>? Let’s plan how people will find it.",
    ben: { h2: "What changes when the story <em>matches the product.</em>", p: "Marketing, sales and video made by people who know exactly what was built and why.",
      items: [["megaphone", "A clear launch message", "One way of explaining the product, used everywhere."],
        ["rocket", "Assets ready on time", "Copy, decks and videos lined up with your launch date, not after it."],
        ["people", "One team that knows the product", "No briefing a new agency from scratch."],
        ["handshake", "Early customers", "Outreach aimed at the people most likely to say yes first."],
        ["film", "Content you can reuse", "Demos and explainers cut for your site, sales calls and social."],
        ["chart", "Results you can measure", "Simple reporting on what worked, so the next round is better."]] },
    banner: { img: SIMG("os-video"), h2: "Launching something new? <em>Let’s get it seen.</em>", p: "Tell us about the product and the launch date. We will tell you honestly what would help." },
  },
};

/* ================= MICRO-FOUNDERS ================= */
const microFounders = svcDetail({
  file: "micro-founders.html", ...SD_EXTRA.mf, name: "Micro-Founders", title: "Hire Micro-Founders",
  desc: "Embed a Micro-Founder in your team: an experienced builder who runs their own products, joins your standups and owns outcomes like a co-founder, on a flexible monthly arrangement.",
  heroTitle: "Capacity is easy to add. <em>Judgment is not.</em>",
  lead: "Experienced builders who run their own products join your team and think like product owners from day one. They weigh in on scope when it matters and own outcomes the way the rest of your team does.",
  image: IMG.towers, heroCta: "Talk about a Micro-Founder", heroCta2: "What they do",
  meta: `<span><b>1</b> project at a time</span><span><b>Week 1</b> in your standups</span><span><b>Monthly</b> arrangement</span><span><b>Direct</b> access</span>`,
  points: ["Founders who still build", "One project at a time", "Accountable for outcomes"],
  introLead: "A Micro-Founder is an experienced builder who runs their own products and <em>brings that judgment into yours.</em>",
  introText: "Most of our Micro-Founders run their own companies. They have faced the choices you face: what to build first, what to leave out, how far the runway goes. Embedded in your team, a Micro-Founder joins your standups and tools, shapes scope with you and stays accountable for the result, so you add judgment, not just another pair of hands.",
  svcLabel: "What they do", usesLabel: "In practice", tagsLabel: "Skills",
  svcH2: "Four things a Micro-Founder <em>adds to your team.</em>", cardCta: "Talk about this",
  svcP: "Not a contractor working through a ticket queue. A senior builder who treats your product the way they treat their own.",
  services: [
    { t: "Join your standups and workflows", icon: IC.people, text: "They work in your tools, your rituals and your repository from the first week, so there is no parallel process to manage.", uses: ["Your Slack, Jira or Linear", "Your sprint rituals", "Your code review rules"], tags: ["Onboarded in week 1", "Same tools"] },
    { t: "Own an outcome, not a ticket queue", icon: IC.target, text: "Each Micro-Founder is given a result to own, such as a launch, a metric or a system, and reports against it openly.", uses: ["Agreed success metric", "Weekly progress in the open", "Flags risks early"], tags: ["Outcome-led", "Open updates"] },
    { t: "Add delivery without a slow internal hire", icon: IC.bolt, text: "Senior capacity in weeks instead of a months-long hiring cycle, on a monthly arrangement you can scale up or down.", uses: ["Start within weeks", "Scale up or down monthly", "No recruitment fees"], tags: ["Monthly", "Flexible"] },
    { t: "Keep product judgment inside your team", icon: IC.compass, text: "They weigh in on scope, architecture and trade-offs, and leave your team stronger, with decisions written down.", uses: ["Scope and roadmap input", "Architecture decisions recorded", "Mentoring your engineers"], tags: ["Python", "TypeScript", "AWS"] },
  ],
  compare: { label: "The difference", h2: "Not another hire. <em>A builder on your side.</em>", p: "How an embedded Micro-Founder compares with the usual ways of adding people to a product team.",
    head: ["", "The usual contractor", "A Micro-Founder"],
    rows: [
      ["How they work", "Picks up tickets and waits for the next brief", "Shapes scope with you and owns the result"],
      ["Experience", "Strong in one layer of the stack", "Has shipped and run products end to end"],
      ["Time to impact", "Months of hiring, then ramp-up", "In your standups within the first week"],
      ["Commitment", "Spread across several clients", "One project at a time"],
      ["When things change", "Re-quote and renegotiate", "Re-plan with you, inside the monthly arrangement"],
    ] },
  proc: { label: "How it works", h2: "From first call to <em>embedded in your team.</em>",
    p: "A short, clear path from your first conversation to a Micro-Founder working inside your product team.",
    steps: [
      ["Intro call", "Day 1", "You tell us about the product, the team and the outcome you need owned.", "Clear brief"],
      ["Match", "Week 1", "We pick a Micro-Founder whose own products fit your problem, and you meet them before deciding.", "Your Micro-Founder"],
      ["Onboard", "Week 1–2", "They join your tools, standups and repository, and agree the first outcome with you.", "First outcome agreed"],
      ["Own", "Ongoing", "They deliver against that outcome, share progress openly and flag risks early.", "Weekly progress"],
      ["Review", "Monthly", "Every month we review results with you and adjust scope or capacity.", "Monthly review"],
    ] },
  stack: { label: "Skills", h2: "Builders across <em>the whole stack.</em>", p: "Each Micro-Founder brings depth in their own area. These are the skills our Micro-Founders bring most often.",
    groups: [
      ["AI", [["t-openai", "OpenAI", "#412991"], ["t-claude", "Claude", "#D97757"], ["t-langgraph", "LangGraph", "#1C3C3C"], ["t-agent", "AI agents", "#557000"]]],
      ["Product engineering", [["t-typescript", "TypeScript", "#3178C6"], ["t-python", "Python", "#3776AB"], ["t-react", "React", "#087EA4"], ["t-nodedotjs", "Node.js", "#5FA04E"]]],
      ["Cloud and delivery", [["t-amazonwebservices", "AWS", "#232F3E"], ["t-docker", "Docker", "#2496ED"], ["t-kubernetes", "Kubernetes", "#326CE5"], ["t-githubactions", "GitHub Actions", "#2088FF"]]],
    ] },
  faq: { label: "Micro-Founder questions", h2: "Before you <em>add one to your team.</em>", items: [
    ["What exactly is a Micro-Founder?", "An experienced builder who runs their own products and works on one client project at a time. They bring founder judgment, not just engineering hours."],
    ["How quickly can one start?", "Usually within a few weeks of the first call. You meet the Micro-Founder before deciding, and they are in your standups in the first week."],
    ["How is it priced?", "A flexible monthly arrangement. You can scale capacity up or down each month, with no recruitment fees and no hidden charges."],
    ["Do they replace my team?", "No. They work alongside your team, own an agreed outcome and leave decisions written down, so your team is stronger when they move on."],
  ] },
  book: { h2: "Find the right Micro-Founder <em>for your product.</em>", p: "A free 30-minute call about your product, your team and the outcome you need owned. We tell you honestly whether a Micro-Founder is the right fit.",
    steps: [["You describe the team and the gap", "What is stuck and what needs an owner."], ["We suggest a match", "A Micro-Founder whose own work fits your problem."], ["You meet them first", "No commitment until you have spoken to them."]],
    card: "Book a Micro-Founder call", list: ["NDA signed before details, if you need one", "Meet your Micro-Founder before deciding", "Monthly, with no long lock-in"] },
});

/* ================= OTHER SERVICES ================= */
const otherServices = svcDetail({
  file: "other-services.html", ...SD_EXTRA.os, plans: false, name: "Other Services", title: "Marketing, Sales & Video Services",
  desc: "Beyond the build: marketing, sales and video editing services from Inoveys to help a new product reach its first customers.",
  heroTitle: "Beyond the build: <em>getting it in front of people.</em>",
  lead: "Marketing, sales support and video editing for the products we build and the founders we work with. Tell us what you need and we will tell you honestly whether we are the right fit.",
  image: IMG.strategy, heroCta: "Tell us what you need", heroCta2: "See the services",
  meta: `<span><b>3</b> services</span><span><b>Launch</b> focused</span><span><b>1</b> point of contact</span><span><b>Honest</b> fit check</span>`,
  points: ["Built around your launch", "One point of contact", "We say if we are not the fit"],
  introLead: "A product that nobody hears about does not get the chance to prove itself. <em>We help with the first customers too.</em>",
  introText: "Alongside engineering, we offer marketing, sales and video support for launches and early growth. It works best when it sits next to the product team: the people telling the story know exactly what was built and why. If what you need is outside what we do well, we will say so and point you elsewhere.",
  svcH2: "Three services <em>for after the build.</em>", usesLabel: "What it covers", tagsLabel: "Typical output",
  svcP: "Each one can run alongside a build or on its own. Tell us where you are and we will suggest where to start.",
  services: [
    { t: "Marketing Services", icon: IC.megaphone, text: "Positioning, content and campaigns for a launch or the months after it, built around what the product actually does.", uses: ["Launch positioning and messaging", "Website and landing page copy", "Content and campaign planning"], tags: ["Launch plan", "Copy", "Campaigns"] },
    { t: "Sales Services", icon: IC.handshake, text: "Outreach and pipeline support to win early customers, with the product knowledge to answer real questions.", uses: ["Ideal customer profiles", "Outreach sequences", "Sales decks and demos"], tags: ["Pipeline", "Outreach", "Decks"] },
    { t: "Video Editing Services", icon: IC.film, text: "Product demos, explainers and social video that show the product clearly, edited for where it will be watched.", uses: ["Product demo videos", "Explainers and walkthroughs", "Short social cuts"], tags: ["Demos", "Explainers", "Social"] },
  ],
  proc: { label: "How it runs", h2: "Brief to launch, <em>then measure.</em>",
    p: "A simple, repeatable rhythm whether it is a single video or a full launch campaign.",
    steps: [
      ["Brief", "Day 1", "What the product does, who it is for and what the launch needs to achieve.", "Clear brief"],
      ["Plan", "Week 1", "Messages, channels, formats and dates agreed with you up front.", "Launch plan"],
      ["Produce", "Week 1–3", "Copy, decks, outreach and video produced and reviewed with you.", "Ready assets"],
      ["Launch", "Go-live", "Campaigns, outreach and videos go out on the agreed dates.", "Live campaign"],
      ["Measure", "Ongoing", "We report on what worked and adjust the next round.", "Results report"],
    ] },
  faq: { label: "Questions", h2: "Before you <em>ask for help.</em>", items: [
    ["Do I need to build the product with you to use these?", "No. They work best next to a build, but each one can run on its own."],
    ["What if you are not the right fit?", "We will tell you in the first conversation and, where we can, point you to someone who is."],
    ["How is it priced?", "Per project or monthly, depending on the work. You get a clear quote before anything starts."],
  ] },
  book: { h2: "Tell us what your launch <em>needs.</em>", p: "A free 30-minute call about your product and your launch. We tell you honestly what we can help with.",
    steps: [["You describe the product and the goal", "Who it is for and what success looks like."], ["We suggest what would help", "And what you can skip."], ["You get a clear quote", "Before anything starts."]],
    card: "Book a call", list: ["One point of contact throughout", "A clear quote before any work", "No obligation"] },
});

/* ================================================================
   SUB-SERVICE PAGES (third level), one folder per main service:
   ai-development/<slug>.html  ->  inoveys.com/ai-development/<slug>
   Section order follows the reference: hero + form, what it is, what we build,
   use cases by industry, process, what you get, stack, proof, banner, related, FAQ, book.
   ================================================================ */
Object.assign(IC, {
  search: '<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/>',
  lock: '<rect x="5" y="10.5" width="14" height="10" rx="2.2"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5M12 14.5v2.5"/>',
  phone: '<path d="M6.5 3.5h3l1.5 4.5-2 1.3a11 11 0 0 0 5.7 5.7l1.3-2 4.5 1.5v3a2 2 0 0 1-2 2A16.5 16.5 0 0 1 4.5 5.5a2 2 0 0 1 2-2z"/>',
  clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
  translate: '<path d="M4 5.5h9M8.5 3.5v2M6 5.5c.6 3 2.6 5.6 5.5 7M11 5.5c-.8 3.6-3.3 6.4-6.5 8"/><path d="m12.5 20.5 3.8-9 3.7 9M13.8 17.5h5"/>',
  check: '<circle cx="12" cy="12" r="8.5"/><path d="m8.5 12.3 2.4 2.4 4.6-4.9"/>',
  image: '<rect x="3.5" y="4.5" width="17" height="15" rx="2.5"/><circle cx="9" cy="9.5" r="1.8"/><path d="m4 17.5 5-4.5 4 3.5 3-2.5 4.5 3.5"/>',
  route: '<circle cx="6" cy="18" r="2.3"/><circle cx="18" cy="6" r="2.3"/><path d="M8.3 18H15a3 3 0 0 0 0-6H9a3 3 0 0 1 0-6h6.7"/>',
  tag: '<path d="M3.5 12.6V4.5a1 1 0 0 1 1-1h8.1l8 8a1.5 1.5 0 0 1 0 2.1l-6.9 6.9a1.5 1.5 0 0 1-2.1 0z"/><circle cx="8" cy="8" r="1.4"/>',
});

/* Make a page that lives one folder down work: every relative href/src gets the prefix. */
const rebase = (html, pre) => html
  .replace(/(\s(?:href|src|poster)=")(?!https?:|mailto:|tel:|#|\/|data:|\.\.\/)([^"]+)"/g, `$1${pre}$2"`)
  .replace('<html lang="en">', `<html lang="en" data-root="${pre}">`);

/* ================================================================
   DOC PAGES: service pages written from the content docs (Google Drive, "Inoveys Website Sitemap").
   One template for a service hub and its sub-pages. Content lives in tools/content/<dir>/*.mjs and
   uses the docs' own URLs (/our-work/, /services/.../); route() maps them to the local files.
   ================================================================ */
const ROUTES = {
  "/": P.home, "/services/": P.services, "/our-work/": P.work, "/methodology/": P.how, "/resources/faqs/": P.faqs,
  "/contact/": P.contact, "/hire-micro-founders/": "micro-founders.html",
  "/services/ai-development/": "ai-development.html", "/services/software-development/": "software-development.html",
  "/services/cloud-data-devops/": "cloud-data-devops.html",
};
function route(u) {
  const [p, hash] = u.split("#");
  if (ROUTES[p]) return ROUTES[p] + (hash ? "#" + hash : "");
  const m = p.match(/^\/services\/(?:[a-z0-9-]+\/)?([a-z0-9-]+)\/$/);
  if (m) for (const cat of SERVICE_MENU) for (const s of cat.subs) {
    const label = Array.isArray(s) ? s[0] : s;
    if (subSlug(label) === m[1]) return subHref(cat, label);
  }
  throw new Error("content links to an unknown page: " + u);
}
const resolveLinks = (html) => html.replace(/href="(\/[^"]*)"/g, (_, u) => `href="${route(u)}"`);

/* tool chips from the docs -> logo tiles (sprite id from index.html, brand colour); unknown names get initials */
const TECH = {
  "OpenAI": ["t-openai", "#412991"], "Claude": ["t-claude", "#D97757"], "Gemini": ["t-gemini", "#4285F4"], "Anthropic": ["t-anthropic", "#191919"],
  "PyTorch": ["t-pytorch", "#EE4C2C"], "TensorFlow": ["t-tensorflow", "#FF6F00"], "scikit-learn": ["t-scikitlearn", "#F7931E"], "Hugging Face": ["t-huggingface", "#FF9D00"],
  "LangChain": ["t-langchain", "#1C3C3C"], "LangGraph": ["t-langgraph", "#1C3C3C"], "Model Context Protocol (MCP)": ["t-mcp", "#191919"], "MCP": ["t-mcp", "#191919"], "Temporal": ["t-temporal", "#141414"],
  "RAG": ["t-rag", "#6366F1"], "Vector databases": ["t-vector", "#0EA5E9"], "PostgreSQL": ["t-postgresql", "#4169E1"], "Redis": ["t-redis", "#FF4438"],
  "MongoDB": ["t-mongodb", "#47A248"], "Supabase": ["t-supabase", "#3ECF8E"], "Elasticsearch": ["t-elasticsearch", "#005571"], "Snowflake": ["t-snowflake", "#29B5E8"],
  "LiveKit": ["t-livekit", "#1F1F1F"], "Python (FastAPI, Django)": ["t-python", "#3776AB"], "Python": ["t-python", "#3776AB"], "Node.js": ["t-nodedotjs", "#5FA04E"],
  "NestJS": [null, "#E0234E"], "AWS": ["t-amazonwebservices", "#232F3E"], "Google Cloud": ["t-googlecloud", "#4285F4"], "Azure": ["t-azure", "#0078D4"],
  "Docker": ["t-docker", "#2496ED"], "Kubernetes": ["t-kubernetes", "#326CE5"], "React": ["t-react", "#61DAFB"], "Next.js": ["t-nextdotjs", "#000000"],
};
const techGroups = (groups) => groups.map(([g, items]) => [g, items.map((nm) => { const [id, col] = TECH[nm] || [null, undefined]; return [id, nm, col]; })]);

/* "8 AI services" -> <b>8</b> AI services; the first word is bold, like the other service pages */
const stripHtml = (items) => items.map((s) => { const [a, ...b] = s.split(" "); return `<span><b>${a}</b>${b.length ? " " + b.join(" ") : ""}</span>`; }).join("");

/* "Read the case study" jumps to that client's section on Our Work; clients without one land on the case list */
const CASE_ANCHOR = { Cloaked: "cloaked", "Gratefully AI": "gratefully", Suuvo: "suuvo", Revora: "revora", Bloomstack: "bloomstack" };
const caseHref = (client) => `${P.work}#${CASE_ANCHOR[client.replace(/ \(.*\)$/, "")] || "cases"}`;
/* The photo each case uses on Our Work; clients without a case there get the closest match */
const CASE_IMG = { Cloaked: "assets/img/pages/case-cloaked-privacy.jpg", "Gratefully AI": "assets/img/services/gratefully-data-ai.jpg", Suuvo: "assets/img/pages/case-suuvo-camera.jpg", Revora: "assets/img/industries/ecommerce.jpg", Bloomstack: "assets/img/pages/tech-strategy-session.jpg", PuppyPad: "assets/img/pages/work-product-dashboard.jpg", Lemmata: "assets/img/svc-internal-business-products.jpg", InfosecAgent: "assets/img/work-kyc.jpg" };
const caseImg = (client) => CASE_IMG[client.replace(/ \(.*\)$/, "")];

function docPage(parent, c) {
  const hub = !c.parentName;                       // the hub page has no parent service
  const file = hub ? catPage(parent) : `${parent.dir}/${c.slug}.html`;
  if (c.faq) FAQ_SOURCES.push({ name: c.name, file, items: c.faq.items, sub: !hub });
  const proc = { ...c.how, lead: `        <div class="sub-lead">
          <div class="sub-lead__copy">
            <span class="sub-lead__label mono">Who leads it</span>
            <h3>${c.how.lead.h3}</h3>
            <p>${c.how.lead.p}</p>
          </div>
          <ol class="sub-lead__qs">
${c.how.lead.qs.map(([q, a], i) => `            <li><span class="mono">${pad2(i + 1)}</span><div><b>${q}</b>${a}</div></li>`).join("\n")}
          </ol>
        </div>
`, label: "How we build" };
  const stack = { label: "Technology", h2: c.tech.h2, p: c.tech.p, groups: techGroups(c.tech.groups) };
  const page_c = { ...c, proc, stack, faq: { label: "Questions", ...c.faq }, book: { card: "Pick a time", btn: "Book a discovery call", who: "Chief Revenue Officer. Reads every message herself.", list: ["No hidden charges", "You talk to the people building it"], ...c.book },
    formKicker: "Start here", formNote: "Ayesha reads every message herself.", meta: stripHtml(c.strip) };
  const logoIds = [...new Set(stack.groups.flatMap(([, items]) => items.map(([id]) => id).filter(Boolean)))];
  const sprite = `  <svg width="0" height="0" style="position:absolute" aria-hidden="true">\n${homeSymbols(logoIds)}\n  </svg>\n`;
  let n = 0;
  const idx = () => pad2(++n);
  const sec = [];

  sec.push(`
    <!-- ============ WHAT IT IS ============ -->
    <section class="sub-def section--light rounded-top" data-theme="light" id="overview">
      <div class="container">
        <div class="sub-def__grid">
          <div class="sub-def__copy">
            ${label("", "What it is")}
            <h2 class="h2">${c.def.h2}</h2>
${c.def.p.map((t) => `            <p class="sub-def__text">${t}</p>`).join("\n")}
          </div>
          <aside class="sub-fit" aria-label="Is it a fit?">
            <div class="sub-fit__yes">
              <h3 class="sub-fit__title mono">A good fit when</h3>
              <ul>${c.def.fit.map((x) => `<li><svg aria-hidden="true"><use href="#i-check"/></svg><span>${x}</span></li>`).join("")}</ul>
            </div>
            <div class="sub-fit__no">
              <h3 class="sub-fit__title mono">Probably not, if</h3>
              <ul>${c.def.notFit.map((x) => `<li><span class="sub-fit__x" aria-hidden="true">×</span><span>${x}</span></li>`).join("")}</ul>
            </div>
          </aside>
        </div>
        <div class="sub-stats">
${c.def.stats.map(([v, t, src]) => `          <div class="sub-stat"><b>${v}</b><p>${t}</p><small class="mono">Source: ${src}</small></div>`).join("\n")}
        </div>
        <p class="sub-stats__note">${c.def.note}</p>
      </div>
    </section>
`);

  sec.push(`
    <!-- ============ 01 WHAT WE BUILD ============ -->
    <section class="section section--white rounded-top" data-theme="light" id="capabilities">
      <div class="container">
        <div class="section-head--split">
          <div>
            ${label(idx(), "What we build")}
            <h2 class="h2">${c.build.h2}</h2>
          </div>
          <p class="body-lg muted">${c.build.p}</p>
        </div>
        <div class="sd-ben${c.build.items.length === 8 ? " sd-ben--4" : ""}">
${c.build.items.map(([ic, t, d, href, tag]) => `          <article class="sd-ben__item">
            <span class="sd-ben__icon" aria-hidden="true"><svg viewBox="0 0 24 24">${IC[ic]}</svg></span>
            ${tag ? `<span class="sd-ben__tag mono">${tag}</span>` : ""}
            <h3>${href ? `<a class="sd-ben__link" href="${href}">${amp(t)}</a>` : amp(t)}</h3>
            <p>${d}</p>
            ${href ? `<span class="sd-ben__more" aria-hidden="true">${amp(t)} <svg><use href="#i-arrow"/></svg></span>` : ""}
          </article>`).join("\n")}
        </div>
        ${c.build.note ? `<p class="sub-note">${c.build.note}</p>` : ""}
        ${c.build.cta ? `<div class="sd-pill">
          <p>${c.build.cta}</p>
          ${btn("Get a free architecture design", "/contact/", "btn--ink btn--md")}
        </div>` : ""}
      </div>
    </section>
`);

  sec.push(`
    <!-- ============ 02 WHERE IT WORKS ============ -->
    <section class="section section--light rounded-top" data-theme="light" id="use-cases">
      <div class="container">
        <div class="section-head--split">
          <div>
            ${label(idx(), "Where it works")}
            <h2 class="h2">${c.uses.h2}</h2>
          </div>
          <p class="body-lg muted">${c.uses.p}</p>
        </div>
        <div class="sub-uses">
${c.uses.items.map(([im, tag, t, d]) => `          <article class="sub-use">
            <div class="sub-use__img"><img src="${im}" alt="" loading="lazy" /><span class="sub-use__ind mono">${tag}</span></div>
            <div class="sub-use__body">
              <h3>${t}</h3>
              <p>${d}</p>
            </div>
          </article>`).join("\n")}
        </div>
      </div>
    </section>
`);

  sec.push(sdProcess(page_c, idx));

  sec.push(`
    <!-- ============ 04 WHAT YOU GET ============ -->
    <section class="section section--light rounded-top" data-theme="light" id="deliverables">
      <div class="container sub-get">
        <div class="sub-get__head">
          ${label(idx(), "What you get")}
          <h2 class="h2">${c.get.h2}</h2>
          <p class="body-lg muted">${c.get.p}</p>
          ${linkArrow(c.get.link || "How we work", "/methodology/")}
        </div>
        <ul class="sub-get__list">
${c.get.items.map(([t, d], i) => `          <li><span class="sub-get__n mono">${pad2(i + 1)}</span><div><h3>${t}</h3><p>${d}</p></div></li>`).join("\n")}
        </ul>
      </div>
    </section>
`);

  sec.push(sdStack(page_c, idx));

  sec.push(`
    <!-- ============ 06 FROM OUR WORK ============ -->
    <section class="section section--light rounded-top" data-theme="light" id="work">
      <div class="container">
        <div class="section-head--split">
          <div>
            ${label(idx(), "From our work")}
            <h2 class="h2">${c.work.h2}</h2>
          </div>
          <div class="ai-work__aside">
            <p class="body-lg muted">${c.work.p}</p>
            ${linkArrow("All case studies", "/our-work/")}
          </div>
        </div>
        <div class="sub-cases">
${c.work.items.map(([tag, t, d, client]) => `          <article class="sub-case">
            ${caseImg(client) ? `<div class="sub-case__img"><img src="${caseImg(client)}" alt="" loading="lazy" /></div>` : ""}
            <span class="sub-case__tag mono">${tag}</span>
            <h3>${t}</h3>
            <p>${d}</p>
            <div class="sub-case__foot"><span class="sd-case__brand">${client}</span>${linkArrow("Read the case study", caseHref(client))}</div>
          </article>`).join("\n")}
        </div>
      </div>
    </section>
`);

  sec.push(sdBanner(page_c));

  const m = c.more;
  sec.push(`
    <!-- ============ 07 ${hub ? "BEYOND AI" : "MORE FROM " + amp(parent.title).toUpperCase()} ============ -->
    <section class="section section--white rounded-top" data-theme="light" id="related">
      <div class="container">
        <div class="section-head--split">
          <div>
            ${label(idx(), m.label)}
            <h2 class="h2">${m.h2}</h2>
          </div>
          <p class="body-lg muted">${m.p}</p>
        </div>
        <div class="sub-rel">
${m.items.map(([ic, t, d, href]) => `          <a class="sub-rel__card" href="${href}">
            <span class="sub-rel__icon" aria-hidden="true"><svg viewBox="0 0 24 24">${IC[ic]}</svg></span>
            <h3>${amp(t)}</h3>
            <p>${d}</p>
            <span class="sub-rel__go" aria-hidden="true"><svg><use href="#i-arrow"/></svg></span>
          </a>`).join("\n")}
          <a class="sub-rel__card sub-rel__card--all" href="${m.dark.href}">
            <span class="sub-rel__kicker mono">Overview</span>
            <h3>${m.dark.h3}</h3>
            ${m.dark.p ? `<p>${m.dark.p}</p>` : ""}
            <span class="sub-rel__go" aria-hidden="true"><svg><use href="#i-arrow"/></svg></span>
          </a>
        </div>
        ${m.note ? `<p class="sub-note">${m.note}</p>` : ""}
      </div>
    </section>
`);

  sec.push(sdFaq(page_c, idx, "https://inoveys.com" + (hub ? `/services/${parent.dir}/` : `/services/${parent.dir}/${c.slug}/`)));
  sec.push(sdBook(page_c));

  const crumbs = hub
    ? `<a href="${P.services}">Services</a><span aria-hidden="true">/</span><span>${amp(c.name)}</span>`
    : `<a href="${P.services}">Services</a><span aria-hidden="true">/</span><a href="${catPage(parent)}">${amp(parent.title)}</a><span aria-hidden="true">/</span><span>${amp(c.name)}</span>`;
  const heroHtml = sdHero(page_c, crumbs, amp(c.name), "#capabilities");
  const html = resolveLinks(page({ file, active: "services", bodyClass: "page--sd page--sub", title: c.title, description: c.desc, body: sprite + heroHtml + sec.join("") }));
  return [file, hub ? html : rebase(html, "../")];
}

/* Every category with a "dir" reads tools/content/<dir>/*.mjs: hub.mjs is its main page, the rest its sub-pages. */
const loadDocs = async (dir) => {
  const docs = {}, base = path.join(ROOT, "tools/content", dir);
  if (fs.existsSync(base)) for (const f of fs.readdirSync(base).filter((x) => x.endsWith(".mjs")))
    docs[f.slice(0, -4)] = (await import(pathToFileURL(path.join(base, f)).href)).default;
  return docs;
};
const DOCS = {};
for (const cat of SERVICE_MENU.filter((c) => c.dir)) DOCS[cat.id] = await loadDocs(cat.dir);
/* hub first, then its sub-pages; each one's FAQs go to the FAQ page in that order, ahead of the other services */
const otherFaqs = FAQ_SOURCES.splice(0);
const hubs = {}, subPages = [];
for (const cat of SERVICE_MENU.filter((c) => c.dir)) {
  const docs = DOCS[cat.id];
  if (!docs.hub) throw new Error(`missing tools/content/${cat.dir}/hub.mjs`);
  hubs[cat.id] = docPage(cat, docs.hub)[1];
  for (const label of cat.subs) {
    const doc = docs[subSlug(label)];
    if (!doc) throw new Error(`missing tools/content/${cat.dir}/${subSlug(label)}.mjs`);
    subPages.push(docPage(cat, doc));
  }
}
FAQ_SOURCES.push(...otherFaqs);

/* ---------------- write pages ---------------- */
const out = { [P.services]: svcPage, [P.who]: who, [P.build]: build, [P.how]: how, [P.work]: work, [P.people]: people, [P.contact]: contact, [P.faqs]: resolveLinks(faqPageBuild()), [P.blog]: blog, [P.careers]: careers, "ai-development.html": hubs["ai-development"], "software-development.html": hubs["software-development"], "cloud-data-devops.html": hubs["cloud-data-devops"], "micro-founders.html": microFounders, "other-services.html": otherServices };
for (const [file, html] of Object.entries(out)) fs.writeFileSync(path.join(ROOT, file), html);
for (const [file] of subPages) fs.mkdirSync(path.join(ROOT, path.dirname(file)), { recursive: true });
for (const [file, html] of subPages) fs.writeFileSync(path.join(ROOT, file), html);

/* ---------------- sync the home page ---------------- */
const homeFile = path.join(ROOT, P.home);
let home = fs.readFileSync(homeFile, "utf8");
const swap = (start, end, replacement) => {
  const a = home.indexOf(start), b = home.indexOf(end, a);
  if (a < 0 || b < 0) throw new Error("marker not found: " + start);
  home = home.slice(0, a) + replacement + home.slice(b);
};
swap("  <!-- Header -->", "  <main id=\"top\">", header("home") + "\n");
swap("  <!-- ============ FOOTER ============ -->", "  <script src=\"js/vendor/gsap.min.js\">", footer() + "\n");
// live-site links inside the home body -> local pages
const map = [
  [/https:\/\/inoveys\.com\/what-we-build\?service=([a-z-]+)#\1/g, `${P.build}#$1`],
  [/https:\/\/inoveys\.com\/resources\/faqs/g, P.faqs], [/https:\/\/inoveys\.com\/resources\/blog/g, P.blog], [/https:\/\/inoveys\.com\/resources\/careers/g, P.careers],
  [/https:\/\/inoveys\.com\/who-we-are/g, P.who], [/https:\/\/inoveys\.com\/what-we-build/g, P.build], [/https:\/\/inoveys\.com\/how-we-work/g, P.how],
  [/https:\/\/inoveys\.com\/our-work/g, P.work], [/https:\/\/inoveys\.com\/the-people/g, P.people], [/https:\/\/inoveys\.com\/contact/g, P.contact],
];
for (const [re, to] of map) home = home.replace(re, to);
fs.writeFileSync(homeFile, home);

console.log("built:", Object.keys(out).join(", "), "+", subPages.map(([f]) => f).join(", "), "+ synced", P.home);
console.log("images:", JSON.stringify(IMG, null, 1));
