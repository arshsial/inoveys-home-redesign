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
import { fileURLToPath } from "node:url";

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

/* ---------------- shared chrome ---------------- */

/* Services mega-menu: main services -> sub-services.
   Sub-service pages don't exist yet, so each sub links to its category's `href`.
   When a page is built, write the sub as [label, "page.html"] instead of a plain string. */
const SERVICE_MENU = [
  { id: "ai-development", title: "AI Development", short: "Intelligent agents, LLM applications and AI-powered automation.", href: "services.html#ai",
    icon: '<path fill-rule="evenodd" d="M9 2.5a1 1 0 0 1 1 1V5h4V3.5a1 1 0 1 1 2 0V5h1a2 2 0 0 1 2 2v1h1.5a1 1 0 1 1 0 2H19v4h1.5a1 1 0 1 1 0 2H19v1a2 2 0 0 1-2 2h-1v1.5a1 1 0 1 1-2 0V19h-4v1.5a1 1 0 1 1-2 0V19H7a2 2 0 0 1-2-2v-1H3.5a1 1 0 1 1 0-2H5v-4H3.5a1 1 0 1 1 0-2H5V7a2 2 0 0 1 2-2h1V3.5a1 1 0 0 1 1-1zM9.5 9.5v5h5v-5h-5z"/>',
    subs: ["AI Agent Development", "Generative AI & LLM Development", "RAG & Knowledge Systems", "AI Chatbot Development", "Voice AI & Conversational AI", "AI Workflow Automation", "Document AI & OCR", "Computer Vision & Machine Learning"] },
  { id: "software-development", title: "Software Development", short: "Custom, scalable software built around real business needs.", href: "services.html#web",
    icon: '<path fill-rule="evenodd" d="M3 6a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v12a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3V6zm2 3v9a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V9H5z"/><path d="M10.3 11.3a1 1 0 0 1 0 1.4L9 14l1.3 1.3a1 1 0 1 1-1.4 1.4l-2-2a1 1 0 0 1 0-1.4l2-2a1 1 0 0 1 1.4 0zm3.4 0a1 1 0 0 1 1.4 0l2 2a1 1 0 0 1 0 1.4l-2 2a1 1 0 1 1-1.4-1.4L15 14l-1.3-1.3a1 1 0 0 1 0-1.4z"/>',
    subs: ["Custom Software Development", "Web Application Development", "SaaS Product Development", "MVP Development", "Frontend Development", "Backend & API Development", "Third-Party API Integrations", "Software Modernization"] },
  { id: "cloud-data-devops", title: "Cloud, Data & DevOps", short: "Reliable infrastructure, data pipelines and production-ready systems.", href: "services.html#cloud",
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
const subHref = (c, label) => pageOr(slugify(label) + ".html", catHref(c));

function header(active) {
  const nav = [["who", "Who We Are"], ["services", "Services"], ["build", "What We Build"], ["how", "How We Work"], ["work", "Our Work"], ["people", "The People"]];
  const res = [["faqs", "FAQs", "Answers to what founders ask first", '<path fill-rule="evenodd" d="M12 2a10 10 0 1 1 0 20 10 10 0 0 1 0-20zm-.1 4.8c-1.7 0-3.1 1-3.4 2.6a1 1 0 0 0 2 .4c.1-.6.7-1 1.4-1 .9 0 1.5.6 1.5 1.3 0 .5-.2.8-.9 1.3-.9.6-1.6 1.4-1.6 2.6v.2a1 1 0 0 0 2 0V14c0-.4.2-.6.8-1 .9-.6 1.7-1.4 1.7-2.8 0-1.9-1.6-3.4-3.5-3.4zM12 16.2a1.25 1.25 0 1 0 0 2.5 1.25 1.25 0 0 0 0-2.5z"/>'],
               ["blog", "Blog", "Notes on building AI products", '<path fill-rule="evenodd" d="M6 2h7.2c.5 0 1 .2 1.4.6l4.8 4.8c.4.4.6.9.6 1.4V20a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zm2 11a1 1 0 1 0 0 2h8a1 1 0 1 0 0-2H8zm0 4a1 1 0 1 0 0 2h5a1 1 0 1 0 0-2H8zm5-13.2V8a1 1 0 0 0 1 1h4.2L13 3.8z"/>'],
               ["careers", "Careers", "Join a senior, founder-led team", '<path fill-rule="evenodd" d="M9 3h6a2 2 0 0 1 2 2v1h3a2 2 0 0 1 2 2v3a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V8a2 2 0 0 1 2-2h3V5a2 2 0 0 1 2-2zm0 2v1h6V5H9z"/><path d="M2 14.6c0-.3.3-.6.6-.6H10v.8c0 .7.5 1.2 1.2 1.2h1.6c.7 0 1.2-.5 1.2-1.2V14h7.4c.3 0 .6.3.6.6V19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-4.4z"/>']];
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
        <div class="nav__drop" data-dropdown>
          <button class="nav__link nav__drop-btn${isRes ? " is-active" : ""}" type="button" aria-expanded="false" aria-controls="nav-resources" aria-haspopup="true">
            <span data-text="Resources">Resources</span>
            <svg class="nav__chev" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
          </button>
          <div class="nav__menu" id="nav-resources">
${res.map(([k, t, d, icon]) => `            <a class="nav__menu-item" href="${P[k]}"${k === active ? ' aria-current="page"' : ""}>
              <span class="nav__menu-icon" aria-hidden="true"><svg viewBox="0 0 24 24">${icon}</svg></span>
              <span class="nav__menu-text"><b>${t}</b><small>${d}</small></span>
              <svg class="nav__menu-arrow" aria-hidden="true"><use href="#i-arrow"/></svg>
            </a>`).join("\n")}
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

function page({ file, active, title, description, body }) {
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
<body class="page page--${active}">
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
  bridge: "assets/img/pages/tech-laptop-code.jpg",
  blueprint: "assets/img/pages/tech-server-room.jpg",
  whoHero: "assets/img/pages/tech-team-office.jpg",
  buildHero: "assets/img/pages/tech-dark-workstation.jpg",
  roadFork: "assets/img/pages/tech-circuit-board.jpg",
  rebar: "assets/img/pages/tech-team-planning.jpg",
  bolts: "assets/img/pages/tech-code-editor.jpg",
  servers: "assets/img/pages/tech-server-racks.jpg",
  viaduct: "assets/img/pages/tech-code-screen.jpg",
  towers: "assets/img/pages/tech-team-collab.jpg",
  strategy: "assets/img/pages/tech-strategy-session.jpg",
  table: img("assets/img/pages/contact-hero-table-two-chairs.png", "assets/img/pages/tech-laptop-code.jpg"),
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
    image: IMG.bridge,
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
    image: IMG.roadFork,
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
    image: IMG.bolts,
  }),
});

/* ================================================================
   OUR WORK
   ================================================================ */
const cases = [
  { brand: "Cloaked", feature: true, tagline: "Backend ready ahead of a $400M funding round.",
    challenge: "A privacy and identity platform needed backend infrastructure that would hold up under real production concurrency.",
    built: "A rebuilt backend designed around real load: concurrency, reliability and the data paths that matter most.",
    result: "Infrastructure ready before the company closed a $400M funding round.",
    stat: ["$400M", "funding round closed"], tags: ["Product modernization", "Backend", "Privacy & identity"] },
  { brand: "gratefully<i>.ai</i>", tagline: "Donor outreach built on a data layer fixed first.",
    challenge: "Fundraising teams couldn't trust an AI assistant sitting on messy donor data.",
    built: "We fixed the data layer first, then built the AI assistant and outreach on top of it.",
    result: "An assistant nonprofit teams actually trust for donor outreach.",
    tags: ["AI products", "Nonprofit", "Data"] },
  { brand: "suuvo", tagline: "Computer vision that ships as a native app feature.",
    challenge: "Computer vision had to work inside a consumer app, not as a lab demo.",
    built: "A vision pipeline integrated directly into the native mobile experience.",
    result: "Computer vision shipping as a real feature in users' hands.",
    tags: ["Computer vision", "Mobile", "AI products"] },
  { brand: "REVORA", tagline: "AI agents across thousands of conversations, no duplicate replies.",
    challenge: "Thousands of simultaneous customer conversations across multiple channels.",
    built: "AI agents with shared conversation state, so every customer gets exactly one reply.",
    result: "Conversations at scale without a single duplicate reply.",
    tags: ["SaaS", "AI agents", "Conversational commerce"] },
  { brand: "bloom<i>stack</i>", tagline: "Multi-agent AI working inside the ERP, not beside it.",
    challenge: "An ERP platform without a clear direction for its AI layer.",
    built: "Embedded micro-founders set the direction first, then built the multi-agent system underneath.",
    result: "AI that works inside the ERP's workflows instead of next to them.",
    tags: ["Embedded micro-founders", "Multi-agent", "ERP"] },
];
const work = page({
  file: P.work, active: "work", title: "Our Work",
  description: "Same standard, different problems. Case studies from Inoveys: Cloaked, gratefully.ai, suuvo, REVORA and bloomstack.",
  body: hero({
    crumb: "<span>Our work</span>", eyebrow: "Proof",
    title: "Same standard. <em>Different problems.</em>",
    lead: "Not what we say we do. What we've already done.",
    image: IMG.viaduct,
    actions: btn("Start the conversation", P.contact),
    meta: cases.map((c) => `<span>${c.brand.replace(/<[^>]+>/g, "")}</span>`).join(""),
  }) + `
    <!-- ============ THE SHAPE ============ -->
    <section class="section section--dark rounded-top" data-theme="dark" id="the-shape">
      <div class="container">
        <div class="section-head--split">
          <div>
            ${label("01", "The work")}
            <h2 class="h2" data-split>Every case study has <em>the same shape.</em></h2>
          </div>
          <p class="body-lg muted" data-reveal>Because a claim you can diagram is worth more than one you can only describe.</p>
        </div>
        <ul class="shape">
          <li data-reveal><span class="mono">01</span><b>The problem underneath</b><p>Not the request, the real problem behind it.</p></li>
          <li data-reveal><span class="mono">02</span><b>What we actually built</b><p>The smallest system that solves it properly.</p></li>
          <li data-reveal><span class="mono">03</span><b>What happened</b><p>The outcome, in numbers where we have them.</p></li>
          <li data-reveal><span class="mono">04</span><b>The architecture</b><p>Stated plainly, so you can check our thinking.</p></li>
        </ul>
      </div>
    </section>

    <!-- ============ CASES ============ -->
    <section class="section section--light rounded-top" data-theme="light" id="cases">
      <div class="container">
        <div class="section-head--split">
          <div>
            ${label("02", "Selected projects")}
            <h2 class="h2" data-split>Products in production, <em>not in pitch decks.</em></h2>
          </div>
          <p class="body-lg muted" data-reveal>Five problems, five industries, one standard.</p>
        </div>
        <div class="cases">
${cases.map((c) => `          <article class="cs${c.feature ? " cs--feature" : ""}" data-reveal>
            <div class="cs__top"><span class="cs__brand">${c.brand}</span>${c.stat ? `<span class="cs__stat"><b>${c.stat[0]}</b><span>${c.stat[1]}</span></span>` : ""}</div>
            <p class="cs__tagline">${c.tagline}</p>
            <div class="cs__grid">
              <div><h4>The problem</h4><p>${c.challenge}</p></div>
              <div><h4>What we built</h4><p>${c.built}</p></div>
              <div><h4>What happened</h4><p>${c.result}</p></div>
            </div>
            <ul class="cs__tags">${c.tags.map((t) => `<li>${t}</li>`).join("")}</ul>
          </article>`).join("\n")}
        </div>
      </div>
    </section>
` + endCta({
    title: "Want to be the <em>next one of these?</em>",
    text: "Tell us what you're building. We'll think it through with you before anyone writes a line of code.",
    actions: btn("Start the conversation", P.contact, "btn--lime btn--xl magnetic") + linkArrow("How we work", P.how),
    image: IMG.bridge,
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
    image: IMG.bridge,
  }),
});

/* ================================================================
   CONTACT
   ================================================================ */
const chip = (name, value, text, lbl, checked = false, required = false) =>
  `<label><input type="radio" name="${name}" value="${value}" data-label="${lbl}"${checked ? " checked" : ""}${required ? " required" : ""} /><span>${text}</span></label>`;
const contact = page({
  file: P.contact, active: "contact", title: "Contact",
  description: "Great ideas start with one conversation. Message Ayesha directly, book a 30-minute call, or tell us what you're building.",
  body: hero({
    crumb: "<span>Contact</span>", eyebrow: "Let's talk",
    title: "Great ideas start with <em>one conversation.</em>",
    lead: "We're a young company with an old-fashioned belief: the work should speak for the promise, not the other way around. Whether you're validating an idea, building an AI-native product or scaling something that already works, we'll think it through with you before writing any code.",
    image: IMG.table,
  }) + `
    <!-- ============ CONTACT ============ -->
    <section class="section section--light rounded-top" data-theme="light" id="reach-out">
      <div class="container contact-grid">
        <aside class="contact-card" data-reveal>
          <div class="contact-card__who">
            <span class="contact-card__avatar">${IMG.maryam ? `<img src="${IMG.maryam}" alt="" />` : "A"}<i></i></span>
            <div><b>Ayesha Maryam</b><span>Chief Revenue Officer</span></div>
          </div>
          <p>Ayesha reads every message herself. Here's how to reach her directly:</p>
          <div class="reach">
            <div class="reach__item">
              <span class="reach__icon"><svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="m4 7 8 6 8-6"/></svg></span>
              <div><small>Email</small><a href="mailto:${EMAIL}">${EMAIL}</a></div>
              <button class="copy-btn" type="button" data-copy="${EMAIL}"><span class="copy-label">Copy</span></button>
            </div>
            <div class="reach__item">
              <span class="reach__icon"><svg viewBox="0 0 24 24"><path d="M5 4h3l2 5-2.5 1.5a11 11 0 0 0 6 6L15 14l5 2v3a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/></svg></span>
              <div><small>Phone / WhatsApp</small><a href="tel:${PHONE_TEL}">${PHONE}</a></div>
              <button class="copy-btn" type="button" data-copy="${PHONE}"><span class="copy-label">Copy</span></button>
            </div>
          </div>
          <div class="contact-card__book">
            <h3>Rather just pick a time?</h3>
            <p>Book a 30-minute call straight into Ayesha's calendar. No form, no back-and-forth over email.</p>
            <a class="btn btn--ink btn--md" href="${CALENDLY}" target="_blank" rel="noopener"><span class="btn__label">Book a call with Ayesha</span>${ARROW}</a>
          </div>
          <p class="contact-card__li">Prefer LinkedIn? <a href="https://www.linkedin.com/in/ayeshamaryam/" target="_blank" rel="noopener">Drop a message anytime</a>, even if you just want to talk something through. No pitch required.</p>
        </aside>

        <div class="form-card" data-reveal>
          <h2>Tell us what you're building.</h2>
          <p>A few lines is enough. We'll come back with questions, not a sales deck.</p>
          <form class="form" data-mailto="${EMAIL}" data-subject="New project enquiry from inoveys.com" novalidate>
            <fieldset class="field field--full">
              <legend>How would you like to work with us?</legend>
              <div class="chips">
                ${chip("path", "build-my-product", "Build my product", "Path", true)}
                ${chip("path", "embed-a-micro-founder", "Embed a micro-founder", "Path")}
                ${chip("path", "not-sure", "Not sure yet", "Path")}
              </div>
            </fieldset>
            <div class="field"><label for="c-name">Name</label><input id="c-name" name="name" data-label="Name" autocomplete="name" required /></div>
            <div class="field"><label for="c-email">Email</label><input id="c-email" name="email" type="email" data-label="Email" autocomplete="email" required /></div>
            <div class="field field--full"><label for="c-what">What are you building?</label><textarea id="c-what" name="building" data-label="What are you building" placeholder="The problem, who it's for, and where you are today." required></textarea></div>
            <fieldset class="field field--full">
              <legend>Budget range <small>(rough is fine)</small></legend>
              <div class="chips">
                ${chip("budget", "Under $25k", "Under $25k", "Budget")}
                ${chip("budget", "$25k–$75k", "$25k–$75k", "Budget")}
                ${chip("budget", "$75k–$150k", "$75k–$150k", "Budget")}
                ${chip("budget", "$150k+", "$150k+", "Budget")}
                ${chip("budget", "Not sure yet", "Not sure yet", "Budget", true)}
              </div>
            </fieldset>
            <div class="field field--full"><label for="c-site">Website <small>(optional)</small></label><input id="c-site" name="website" type="url" data-label="Website" placeholder="https://" /></div>
            <div class="form__foot">
              <p class="form__note">No sales sequence. No auto-reply drip campaign. A real reply, from a real person, usually within one business day.</p>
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
const faqPage = page({
  file: P.faqs, active: "faqs", title: "FAQs",
  description: "Straight answers before you commit: pricing, code ownership, NDAs, team structure and how an engagement with Inoveys works.",
  body: hero({
    crumb: `<span>Resources</span><span aria-hidden="true">/</span><span>FAQs</span>`, eyebrow: "Resources · FAQ",
    title: "Straight answers, <em>before you commit.</em>",
    lead: "The ten questions founders ask us most, answered plainly. Can't find yours? Ayesha reads every message herself.",
    image: IMG.blueprint,
    actions: btn("Ask your own question", P.contact),
  }) + `
    <!-- ============ FAQ LIST ============ -->
    <section class="section section--light rounded-top" data-theme="light" id="faq">
      <div class="container faq-page">
        <div class="faq-page__aside">
          ${label("", "Frequently asked")}
          <h2 class="h2" data-split>Ten questions founders <em>ask us first.</em></h2>
          <span class="faq-page__counter mono" data-faq-counter aria-live="polite">Question 01 of 10</span>
        </div>
        <div class="faq__list">
${faqs.map(([q, a], i) => {
  const id = "q" + String(i + 1).padStart(2, "0");
  return `          <div class="faq__item${i === 0 ? " is-open" : ""}" id="${id}">
            <button class="faq__q" type="button" aria-expanded="${i === 0}"><span class="mono faq__n">${String(i + 1).padStart(2, "0")}</span><span class="faq__qt">${q}</span><span class="faq__icon" aria-hidden="true"></span></button>
            <div class="faq__a"><div><p>${a}</p><button class="faq__copy" type="button" data-copy="https://inoveys.com/resources/faqs#${id}"><svg aria-hidden="true"><use href="#i-link"/></svg><span class="copy-label">Copy link to this answer</span></button></div></div>
          </div>`;
}).join("\n")}
        </div>
      </div>
    </section>
` + endCta({
    title: "Heard enough? <em>Skip to the conversation.</em>",
    text: "Ayesha reads and replies to every message herself.",
    actions: btn("Message Ayesha directly", P.contact, "btn--lime btn--xl magnetic"),
    image: IMG.bridge,
  }),
});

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
    image: IMG.roadFork,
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
const caps = [
  { id: "discovery", title: "Product Discovery & Strategy", short: "Decide what to build before anyone builds it.",
    icon: '<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5M8.5 11h5M11 8.5v5"/>', img: IMG.strategy,
    text: "Every engagement starts here. We run the five questions with you (users, problem, success metric, what to build now, what can wait) and turn the answers into a scope you can defend to a board or a co-founder.",
    gets: ["User & problem interviews", "Success metrics, agreed upfront", "Scoped feature map (now / later / never)", "Architecture outline", "Fixed estimate and roadmap"],
    stack: ["Figma", "Notion", "Miro", "Linear"], time: "1–2 weeks" },
  { id: "design", title: "UI/UX & Product Design", short: "Interfaces people trust on the first click.",
    icon: '<rect x="3.5" y="4.5" width="17" height="12" rx="2"/><path d="M8 20h8M12 16.5V20M7.5 9h5M7.5 12h8"/>', img: "assets/img/svc-saas-products.jpg",
    text: "Research-led product design: flows, wireframes, high-fidelity UI and a design system your engineers can actually build from. Prototypes are tested with real users before they become expensive code.",
    gets: ["User flows & wireframes", "High-fidelity UI", "Clickable prototypes", "Design system & tokens", "Usability testing"],
    stack: ["Figma", "FigJam", "Framer", "Storybook"], time: "2–4 weeks" },
  { id: "web", title: "Web App Development", short: "Fast, secure web products built to scale.",
    icon: '<rect x="3" y="4" width="18" height="16" rx="2.5"/><path d="M3 8.5h18M6.5 6.2h.01M9 6.2h.01M9.5 13.5 7.5 15.5l2 2M14.5 13.5l2 2-2 2"/>', img: "assets/img/work-kyc.jpg",
    text: "Production-grade web applications and SaaS platforms: front end, back end, APIs, auth, billing and admin. Architecture is planned for the load you'll have in eighteen months, not just launch day.",
    gets: ["Front end & back end", "REST / GraphQL APIs", "Auth, roles & billing", "Admin dashboards", "Third-party integrations"],
    stack: ["React", "Next.js", "Node.js", "Python", "PostgreSQL"], time: "6–16 weeks" },
  { id: "mobile", title: "Mobile App Development", short: "Native-feeling iOS and Android apps.",
    icon: '<rect x="6.5" y="2.5" width="11" height="19" rx="2.5"/><path d="M10.5 18.5h3"/>', img: "assets/img/work-voice.jpg",
    text: "Cross-platform and native mobile apps with offline support, push notifications and smooth performance, shipped to the App Store and Google Play and wired into the same back end as your web product.",
    gets: ["iOS & Android apps", "Offline-first data sync", "Push & in-app messaging", "App Store submission", "Analytics & crash reporting"],
    stack: ["React Native", "Flutter", "Swift", "Kotlin"], time: "8–16 weeks" },
  { id: "ai", title: "AI & Machine Learning", short: "AI only where it earns its place.",
    icon: '<rect x="7" y="7" width="10" height="10" rx="2"/><path d="M10 3.5V7M14 3.5V7M10 17v3.5M14 17v3.5M3.5 10H7M3.5 14H7M17 10h3.5M17 14h3.5"/>', img: "assets/img/svc-ai-products.jpg",
    text: "AI assistants, autonomous agents, RAG search over your own data, document understanding and workflow automation. We design the model layer, the data and the guardrails as one system, with evaluations so you know it works.",
    gets: ["LLM assistants & agents", "RAG over your data", "Document & voice AI", "Evaluations & guardrails", "Model cost optimisation"],
    stack: ["OpenAI", "Claude", "LangChain", "Pinecone", "PyTorch"], time: "4–12 weeks" },
  { id: "cloud", title: "Cloud, DevOps & Infrastructure", short: "Infrastructure that holds up under real users.",
    icon: '<path d="M7 18.5a4.5 4.5 0 0 1-.6-8.96A6 6 0 0 1 18 9.5a4.5 4.5 0 0 1-.5 9z"/><path d="m10 14 2-2 2 2M12 12v5"/>', img: "assets/img/svc-product-modernization.jpg",
    text: "Cloud architecture, CI/CD, containers, monitoring and cost control. Whether it's a first deployment or a migration off a fragile legacy setup, we make releases boring and outages rare.",
    gets: ["Cloud architecture", "CI/CD pipelines", "Containers & orchestration", "Monitoring & alerting", "Cost optimisation"],
    stack: ["AWS", "GCP", "Docker", "Kubernetes", "Terraform"], time: "2–8 weeks" },
  { id: "data", title: "Data Engineering & Analytics", short: "One source of truth your team can trust.",
    icon: '<ellipse cx="12" cy="6" rx="7.5" ry="2.8"/><path d="M4.5 6v6c0 1.55 3.36 2.8 7.5 2.8s7.5-1.25 7.5-2.8V6M4.5 12v6c0 1.55 3.36 2.8 7.5 2.8s7.5-1.25 7.5-2.8v-6"/>', img: "assets/img/svc-internal-business-products.jpg",
    text: "Pipelines, warehouses and dashboards that replace spreadsheets and guesswork. Clean data is usually the first thing an AI feature needs, so we often fix this layer before building anything on top of it.",
    gets: ["Data pipelines (ETL / ELT)", "Warehouse modelling", "BI dashboards", "Data quality checks", "Event tracking"],
    stack: ["BigQuery", "dbt", "Airflow", "Metabase"], time: "3–10 weeks" },
  { id: "qa", title: "QA, Security & Support", short: "We stay invested after launch.",
    icon: '<path d="M12 3 4.5 6v5.5c0 4.6 3.2 8.3 7.5 9.5 4.3-1.2 7.5-4.9 7.5-9.5V6z"/><path d="m8.8 12.2 2.3 2.3 4.4-4.6"/>', img: "assets/img/svc-embedded-micro-founders.jpg",
    text: "Automated testing, security reviews, performance tuning and ongoing support. Launch isn't where our engagement ends: we monitor, fix and improve the product while your team focuses on growth.",
    gets: ["Automated test suites", "Security & pen-test fixes", "Performance tuning", "Monitoring & on-call", "Monthly improvement cycles"],
    stack: ["Playwright", "Jest", "Sentry", "OWASP"], time: "Ongoing" },
];
const phases = [
  ["Discover", "Week 1–2", "Five questions answered with you: users, problem, success, scope.", "A scope you can defend"],
  ["Design", "Week 2–5", "Flows, UI and architecture, validated with real users before code.", "Prototype + architecture"],
  ["Build", "2-week sprints", "Senior engineers ship working software every sprint, demoed to you live.", "Working product, every sprint"],
  ["Launch", "Go-live", "Testing, security checks, deployment and a calm, rehearsed release.", "Production release"],
  ["Grow", "Ongoing", "We measure against the success metric and keep improving what matters.", "Monthly improvement"],
];
const plans = [
  { name: "Discovery Sprint", tag: "Not sure yet", best: "Founders with a real problem who need clarity before committing a build budget.",
    inc: ["Five-question workshop", "Scoped feature map", "Architecture outline", "Fixed build estimate"], time: "1–2 weeks", cta: "Book a discovery call", href: CALENDLY },
  { name: "Build My Product", tag: "Most chosen", best: "Teams who need a product designed, built and launched end to end by one accountable team.",
    inc: ["Dedicated micro-founder lead", "Design, build, QA & launch", "Sprint demos every two weeks", "Full code & IP ownership"], time: "Scoped per project", cta: "Start a project", href: P.contact, featured: true },
  { name: "Embed a Micro-Founder", tag: "Have a team", best: "Companies with an in-house team that needs senior judgment, not just more hands.",
    inc: ["Senior engineer or AI expert", "Joins your standups & tools", "Shapes scope, owns outcomes", "Flexible monthly arrangement"], time: "Monthly", cta: "Talk about embedding", href: P.contact },
];
const promises = [
  ["Senior only", "No bait-and-switch. The people in the pitch are the people building."],
  ["You own the code", "Full IP on hand-over. No lock-in, no buyout fee."],
  ["NDA by default", "Signed before any real conversation about your product."],
  ["No hidden charges", "The quote is the price. Your budget, protected like our own."],
];
const svcFaqs = [
  ["Which service should I start with?", "If you're not sure, start with a Discovery Sprint. It answers what to build, what it will cost and how long it takes, before you commit a full budget."],
  ["Can you take over a project another team started?", "Yes. Rescue and modernization projects are a common way engagements begin. We audit what's there, map what's load-bearing, and tell you honestly what to keep."],
  ["Do you only build AI products?", "No. We build web, mobile, data and cloud products too. We're AI-native in how we work, but we only add AI to your product where it creates real value."],
  ["How do you price a project?", "Build My Product is scoped per project after discovery; Embed a Micro-Founder is a monthly arrangement. No hidden charges: the quote is the price."],
  ["How involved do I need to be?", "About an hour a week: a sprint demo every two weeks and quick decisions when they matter. You have direct access to your micro-founder throughout."],
];
/* ---------- Industries: the services page shows a few of the home page's flip cards ----------
   The cards live in index.html (hand-built); copying them here keeps both pages identical.
   SVC_INDUSTRIES picks which ones (by title) and in what order; "See all" links to the full grid on home. */
const SVC_INDUSTRIES = ["Software that fits the room it is used in", "Finance workflows, rebuilt rather than patched", "Agents that hold a brand’s voice", "Screening built around the recruiter’s first look", "AI inside the way a business runs", "Where software meets heavy operations"];
let IND_TOTAL = 0;
function industryGrid() {
  const home = fs.readFileSync(path.join(ROOT, P.home), "utf8");
  const cards = new Map();
  for (const m of home.matchAll(/<article class="ind-card"[\s\S]*?<\/article>/g)) {
    const title = (m[0].match(/<h3>([^<]+)<\/h3>/) || [])[1];
    if (title) cards.set(title.replace(/&amp;/g, "&"), m[0]);
  }
  IND_TOTAL = cards.size;
  const picked = SVC_INDUSTRIES.map((t, i) => {
    const html = cards.get(t);
    if (!html) throw new Error("index.html: no industry card titled " + t);
    const n = String(i + 1).padStart(2, "0");
    return html.replace(/(<span class="ind-card__num[^"]*">)\d+(<\/span>)/g, `$1${n}$2`);
  });
  return `        <div class="ind-grid ind-grid--svc">\n          ${picked.join("\n          ")}\n        </div>`;
}
const SVC_IND_GRID = industryGrid(); // run once up front so IND_TOTAL is known in the copy above the grid

const SVC_URL = "https://inoveys.com/services";
const svcPage = page({
  file: P.services, active: "services", title: "Services",
  description: "Inoveys services: product discovery, UI/UX design, web and mobile development, AI & machine learning, cloud & DevOps, data engineering and QA, delivered by senior micro-founders.",
  body: hero({
    crumb: "<span>Services</span>", eyebrow: "Services",
    title: "Full-stack product engineering, <em>end to end.</em>",
    lead: "Strategy, design, engineering, AI and support from one senior team that thinks like a co-founder and stays accountable after launch.",
    image: IMG.servers,
    actions: btn("Start a project", P.contact) + btn("See our work", P.work, "btn--ghost btn--lg"),
    meta: `<span><b>${caps.length}</b> core capabilities</span><span><b>100+</b> engineers</span><span><b>1</b> accountable team</span><span><b>0</b> hidden charges</span>`,
  }) + `
    <!-- ============ OVERVIEW ============ -->
    <section class="svc-intro section--white rounded-top" data-theme="light" id="overview" aria-label="Overview">
      <div class="container svc-intro__grid">
        <div class="svc-intro__label">${label("", "Overview")}</div>
          <ul class="svc-intro__points">
            <li><span class="mono">01</span>Discovery before code</li>
            <li><span class="mono">02</span>One accountable lead</li>
            <li><span class="mono">03</span>Support after launch</li>
          </ul>
        <div class="svc-intro__copy">
          <p class="svc-intro__lead">Inoveys is an AI-native product engineering company. We help founders and growing businesses turn an idea, a manual process or an ageing system into <em>software that works in production.</em></p>
          <p class="svc-intro__text">Every engagement is led by a senior micro-founder who owns the outcome the way a co-founder would. Discovery, design, engineering, AI, cloud and QA sit in one team, so nothing gets lost between handovers, and we stay on after launch to monitor, fix and improve what we built. Below is everything we do, the industries we know and how a project runs from first call to live product.</p>
        </div>
      </div>
    </section>

    <!-- ============ CAPABILITIES ============ -->
    <section class="section section--light rounded-top" data-theme="light" id="capabilities">
      <div class="container">
        <div class="section-head--split">
          <div>
            ${label("01", "What we do")}
            <h2 class="h2" data-split>Everything a product needs, <em>under one roof.</em></h2>
          </div>
          <p class="body-lg muted" data-reveal>Eight capabilities, one team. Scroll through them to see exactly what you get, the tools we use and how long each one usually takes.</p>
        </div>
        <div class="sx-stack" data-sx-stack>
${caps.map((c, i) => `          <article class="sx" id="${c.id}" style="--i:${i}" aria-labelledby="sx-${c.id}-title">
            <header class="sx__head">
              <span class="sx__num mono">${String(i + 1).padStart(2, "0")} / ${String(caps.length).padStart(2, "0")}</span>
              <span class="sx__icon" aria-hidden="true"><svg viewBox="0 0 24 24">${c.icon}</svg></span>
              <h3 class="sx__title" id="sx-${c.id}-title">${c.title}</h3>
              <p class="sx__short">${c.short}</p>
            </header>
            <div class="sx__inner">
              <div class="sx__media"><img src="${c.img}" alt="" loading="lazy" /><span class="sx__time mono"><b>Typical</b> ${c.time}</span></div>
              <div class="sx__body">
                <p class="sx__text">${c.text}</p>
                <div class="sx__cols">
                  <div>
                    <h4 class="mono">What you get</h4>
                    <ul class="sx__gets">${c.gets.map((g) => `<li><svg aria-hidden="true"><use href="#i-check"/></svg>${g}</li>`).join("")}</ul>
                  </div>
                  <div>
                    <h4 class="mono">Tools we use</h4>
                    <ul class="sx__stack">${c.stack.map((s) => `<li>${s}</li>`).join("")}</ul>
                  </div>
                </div>
                <div class="sx__actions">${btn("Discuss this service", P.contact, "btn--ink btn--md")}${linkArrow("See related work", P.work)}</div>
              </div>
            </div>
          </article>`).join("\n")}
        </div>
      </div>
    </section>

    <!-- ============ PROCESS TIMELINE ============ -->
    <section class="section section--dark rounded-top" data-theme="dark" id="process">
      <div class="container">
        <div class="section-head--split">
          <div>
            ${label("02", "How it runs")}
            <h2 class="h2" data-split>From first call to <em>live product.</em></h2>
          </div>
          <p class="body-lg muted" data-reveal>Same five phases on every engagement, so you always know where you are, what's next and what you'll have in hand.</p>
        </div>
        <ol class="tl" data-tl>
          <span class="tl__track" aria-hidden="true"><span class="tl__fill"></span></span>
${phases.map(([t, w, d, out], i) => `          <li class="tl__step" data-reveal>
            <span class="tl__dot" aria-hidden="true"></span>
            <span class="tl__when mono">${String(i + 1).padStart(2, "0")} · ${w}</span>
            <h3>${t}</h3>
            <p>${d}</p>
            <span class="tl__out"><svg aria-hidden="true"><use href="#i-check"/></svg>${out}</span>
          </li>`).join("\n")}
        </ol>
      </div>
    </section>

    <!-- ============ ENGAGEMENT MODELS ============ -->
    <section class="section section--light rounded-top" data-theme="light" id="engage">
      <div class="container">
        <div class="section-head--split">
          <div>
            ${label("03", "Ways to engage")}
            <h2 class="h2" data-split>Three ways to <em>work together.</em></h2>
          </div>
          <p class="body-lg muted" data-reveal>Start small and prove the fit, hand us the whole product, or add one senior specialist to the team you already have.</p>
        </div>
        <div class="plans">
${plans.map((p) => `          <article class="plan${p.featured ? " plan--featured" : ""}" data-reveal>
            <div class="plan__top"><span class="plan__tag mono">${p.tag}</span><span class="plan__time mono">${p.time}</span></div>
            <h3>${p.name}</h3>
            <p class="plan__best"><b>Best for</b> ${p.best}</p>
            <ul class="plan__list">${p.inc.map((x) => `<li><svg aria-hidden="true"><use href="#i-check"/></svg>${x}</li>`).join("")}</ul>
            ${p.href.startsWith("http") ? `<a class="btn ${p.featured ? "btn--lime" : "btn--ink"} btn--md" href="${p.href}" target="_blank" rel="noopener"><span class="btn__label">${p.cta}</span>${ARROW}</a>` : btn(p.cta, p.href, `${p.featured ? "btn--lime" : "btn--ink"} btn--md`)}
          </article>`).join("\n")}
        </div>
      </div>
    </section>

    <!-- ============ INDUSTRIES ============ -->
    <section class="industries industries--grid section section--dark rounded-top" data-theme="dark" id="industries" aria-labelledby="industries-title">
      <div class="container">
        <div class="industries__head">
          <div>
            ${label("04", "Industries we serve")}
            <h2 class="h2" id="industries-title" data-split>Different industries.<br>Same <em>product-first thinking.</em></h2>
          </div>
          <div class="industries__aside">
            <p class="industries__lead" data-reveal>${SVC_INDUSTRIES.length} of the ${IND_TOTAL} sectors we build for. Open any card for details. We learn your domain first, then build what it actually needs.</p>
            ${btn("Let's talk about your industry", P.contact, "btn--lime btn--md industries__cta")}
          </div>
        </div>
${SVC_IND_GRID}
        <div class="ind-more">
          <p class="ind-more__text">Don't see your industry? We work across <b>${IND_TOTAL} sectors</b>, from healthcare and fintech to real estate, oil &amp; gas and construction.</p>
          ${btn(`See all ${IND_TOTAL} industries`, P.home + "#industries", "btn--ghost btn--lg")}
        </div>
      </div>
      <div class="marquee svc-marquee" data-marquee data-marquee-speed="0.45" aria-label="Technologies we work with">
        <div class="marquee__track">
${[0, 1].map((k) => `          <div class="marquee__group"${k ? ' aria-hidden="true"' : ""}>${["React", "Next.js", "Node.js", "Python", "React Native", "Flutter", "OpenAI", "Claude", "LangChain", "AWS", "Google Cloud", "Docker", "Kubernetes", "PostgreSQL", "MongoDB", "Figma"].map((t) => `<span class="svc-marquee__item">${t}</span>`).join("")}</div>`).join("\n")}
        </div>
      </div>
    </section>

    <!-- ============ PROMISES + FAQ ============ -->
    <section class="section section--light rounded-top" data-theme="light" id="faq">
      <div class="container">
        <div class="promises">
${promises.map(([t, d], i) => `          <div class="promise" data-reveal><span class="promise__n mono">0${i + 1}</span><h3>${t}</h3><p>${d}</p></div>`).join("\n")}
        </div>
        <div class="faq-page svc-faq">
          <div class="faq-page__aside">
            ${label("05", "Service questions")}
            <h2 class="h2" data-split>Before you <em>pick a service.</em></h2>
            <span class="faq-page__counter mono" data-faq-counter aria-live="polite">Question 01 of 0${svcFaqs.length}</span>
            ${linkArrow("All FAQs", P.faqs)}
          </div>
          <div class="faq__list">
${svcFaqs.map(([q, a], i) => {
  const id = "sq" + String(i + 1).padStart(2, "0");
  return `            <div class="faq__item${i === 0 ? " is-open" : ""}" id="${id}">
              <button class="faq__q" type="button" aria-expanded="${i === 0}"><span class="mono faq__n">${String(i + 1).padStart(2, "0")}</span><span class="faq__qt">${q}</span><span class="faq__icon" aria-hidden="true"></span></button>
              <div class="faq__a"><div><p>${a}</p><button class="faq__copy" type="button" data-copy="${SVC_URL}#${id}"><svg aria-hidden="true"><use href="#i-link"/></svg><span class="copy-label">Copy link to this answer</span></button></div></div>
            </div>`;
}).join("\n")}
          </div>
        </div>
      </div>
    </section>
` + endCta({
    title: "Have a product in mind? <em>Let's scope it.</em>",
    text: "Tell us what you're building. Ayesha replies to every message herself, usually within one business day.",
    actions: btn("Start a project", P.contact, "btn--lime btn--xl magnetic") + linkArrow("Or book a 30-min call", CALENDLY),
    image: IMG.rebar, // team around a table, shaking on a kickoff: fits "let's scope it"
  }),
});

/* ---------------- write pages ---------------- */
const out = { [P.services]: svcPage, [P.who]: who, [P.build]: build, [P.how]: how, [P.work]: work, [P.people]: people, [P.contact]: contact, [P.faqs]: faqPage, [P.blog]: blog, [P.careers]: careers };
for (const [file, html] of Object.entries(out)) fs.writeFileSync(path.join(ROOT, file), html);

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

console.log("built:", Object.keys(out).join(", "), "+ synced", P.home);
console.log("images:", JSON.stringify(IMG, null, 1));
