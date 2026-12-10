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
const subHref = (c, label) => pageOr(slugify(label) + ".html", fs.existsSync(path.join(ROOT, catPage(c))) ? catPage(c) + "#" + slugify(label) : c.href);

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
/* capability card -> its main service page */
const SVC_LINK = { ai: ["Explore AI Development", "ai-development.html"], web: ["Explore Software Development", "software-development.html"], mobile: ["Explore Software Development", "software-development.html"], cloud: ["Explore Cloud &amp; DevOps", "cloud-data-devops.html"], data: ["Explore Cloud, Data &amp; DevOps", "cloud-data-devops.html"] };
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
                <div class="sx__actions">${btn("Discuss this service", P.contact, "btn--ink btn--md")}${SVC_LINK[c.id] ? linkArrow(...SVC_LINK[c.id]) : linkArrow("See related work", P.work)}</div>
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

function svcDetail(c) {
  const logoIds = c.stack ? [...new Set(c.stack.groups.flatMap(([, items]) => items.map(([id]) => id).filter(Boolean)))] : [];
  const sprite = logoIds.length ? `  <svg width="0" height="0" style="position:absolute" aria-hidden="true">\n${homeSymbols(logoIds)}\n  </svg>\n` : "";
  let n = 0;
  const idx = () => pad2(++n);
  const svcCount = c.services.length;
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
  const more = pageOr(slugify(s.t) + ".html", "");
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

  sec.push(`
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
        <ol class="tl" data-tl>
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
`);

  if (c.stack) sec.push(`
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
`);

  sec.push(`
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
`);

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
  sec.push(`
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
`);

  sec.push(`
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
          <p class="book__who"><span class="book__avatar" aria-hidden="true"><img src="assets/img/pages/ayesha-avatar.jpg" alt="" width="44" height="44" loading="lazy" /></span><span><b>Ayesha Maryam</b>Chief Revenue Officer. Replies to every message herself.</span></p>
          <ul class="book__list">
${(c.book.list || ["NDA signed before details, if you need one", "A Micro-Founder joins, not a sales rep", "No obligation to build with us"]).map((x) => `            <li><svg aria-hidden="true"><use href="#i-check"/></svg>${x}</li>`).join("\n")}
          </ul>
          <a class="btn btn--lime btn--lg book__btn" href="${CALENDLY}" target="_blank" rel="noopener"><span class="btn__label">Pick a time</span>${ARROW}</a>
          <div class="book__alt">
            <a href="mailto:${EMAIL}">${EMAIL}</a>
            <a href="tel:${PHONE_TEL}">${PHONE}</a>
          </div>
        </aside>
      </div>
    </section>
`);

  const heroHtml = `    <!-- ============ PAGE HERO ============ -->
    <section class="page-hero sd-hero section--dark" data-theme="dark">
      <div class="page-hero__media" aria-hidden="true"><img class="page-hero__img" src="${c.image}" alt="" /></div>
      <div class="page-hero__shade" aria-hidden="true"></div>
      <div class="page-hero__grid" aria-hidden="true"></div>
      <div class="container sd-hero__grid">
        <div class="sd-hero__copy">
          <nav class="crumbs mono" aria-label="Breadcrumb"><a href="${P.home}">Home</a><span aria-hidden="true">/</span><a href="${P.services}">Services</a><span aria-hidden="true">/</span><span>${amp(c.name)}</span></nav>
          <div class="hero__eyebrow"><span class="sq"></span>${amp(c.name)}</div>
          <h1 class="page-hero__title">${c.heroTitle}</h1>
          <p class="page-hero__lead">${c.lead}</p>
          <div class="page-hero__actions">${btn(c.heroCta2, "#services-list", "btn--white btn--lg sd-hero__btn")}${linkArrow("Book a 30-min call", "#book")}</div>
          <div class="page-hero__meta mono">${c.meta}</div>
        </div>
        <aside class="sd-form-card" aria-labelledby="sd-form-title">
          <span class="sd-form-card__kicker mono"><i></i>Free · No obligation</span>
          <h2 id="sd-form-title">${c.heroCta || "Get a free architecture design"}</h2>
          <form class="sd-form" data-mailto="${EMAIL}" data-subject="${amp(c.name)} enquiry from inoveys.com" novalidate>
            <input type="hidden" name="service" data-label="Service" value="${amp(c.name)}" />
            <label class="sd-form__field"><span>Name</span><input name="name" data-label="Name" autocomplete="name" required /></label>
            <label class="sd-form__field"><span>Work email</span><input name="email" type="email" data-label="Email" autocomplete="email" required /></label>
            <label class="sd-form__field"><span>${c.formQ || "What are you building?"}</span><textarea name="building" rows="3" data-label="What are you building" placeholder="The problem, who it’s for, where you are today." required></textarea></label>
            <button class="btn btn--lime btn--lg sd-form__btn" type="submit"><span class="btn__label">Send to Ayesha</span>${ARROW}</button>
            <p class="form__sent" hidden>Your email app should open with everything filled in. If it doesn’t, email <a href="mailto:${EMAIL}">${EMAIL}</a>.</p>
          </form>
          <p class="sd-form-card__note">A real reply from a real person, usually within one business day. NDA on request.</p>
        </aside>
      </div>
    </section>
`;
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
  ai: {
    chal: { img: SIMG("ai-robot"), stat: ["+47%", "patient satisfaction on an AI-assisted EMR we redesigned"],
      h2: "Most AI projects fail on the decision, <em>not the model.</em>",
      items: [["AI added where rules would do", "Features that cost more to run and explain than the simple logic they replaced."],
        ["Answers nobody can trust", "Models reading messy, scattered data, so every reply has to be checked by hand."],
        ["Demos that never reach production", "Prototypes that impress in a meeting but have no evaluation, guardrails or monitoring."]] },
    pill: "Have an <span>AI</span> idea? Let’s decide where it fits before anyone builds it.",
    ben: { h2: "What AI done properly <em>changes for you.</em>", p: "The point is not to have AI. It is what your team and your customers get from it.",
      items: [["flow", "Less manual work", "Repetitive reading, sorting and updating handled by agents your team can supervise."],
        ["chat", "Faster answers for customers", "Support and sales questions resolved in seconds, with a person one click away."],
        ["chart", "Decisions backed by your data", "Answers grounded in your own documents and records, with sources shown."],
        ["gauge", "Costs you can predict", "Model choice, caching and limits planned up front, so the bill does not surprise you."],
        ["shield", "Risks kept in check", "Guardrails, logging and human review built in before anything reaches users."],
        ["refresh", "Models you can swap", "Built so a better or cheaper model can replace today’s without a rewrite."]] },
    banner: { img: SIMG("ai-team-screen"), h2: "Not sure where AI fits? <em>Ask a Micro-Founder.</em>", p: "Bring the idea as it is today. In one call we will tell you where AI helps, where it does not, and what it would take." },
  },
  sw: {
    chal: { img: SIMG("sw-team-coding"), stat: ["2 months → 2 weeks", "time to hire after we rebuilt a hiring platform"],
      h2: "Most rebuilds start with a foundation <em>nobody chose on purpose.</em>",
      items: [["Legacy systems that slow every change", "Old code nobody wants to touch, so every new feature takes longer than the last."],
        ["Disconnected tools and spreadsheets", "Data copied between systems by hand, with errors that surface at the worst time."],
        ["Products that do not scale", "Auth, billing and data models that worked for ten users and buckle at ten thousand."]] },
    pill: "Have a <span>software</span> idea? Let’s decide what version one needs.",
    ben: { h2: "Software built for <em>how you actually work.</em>", p: "What changes when software is shaped around your business instead of the other way round.",
      items: [["blocks", "Work that fits your process", "Built around your rules and workflows, not the limits of an off-the-shelf tool."],
        ["plug", "Connected systems", "Payments, CRM, ERP and messaging talking to each other, without copy and paste."],
        ["layers", "Room to scale", "Foundations ready for more users, features and teams without a rebuild."],
        ["gauge", "Lower running costs", "Fewer overlapping tools and less manual work to keep things moving."],
        ["shield", "Security built in", "Roles, audit trails and data protection designed in from the first sprint."],
        ["target", "Code you fully own", "Your repository from day one and full IP on hand-over. No lock-in."]] },
    banner: { img: SIMG("sw-developers"), h2: "Have a product in mind? <em>Let’s scope version one.</em>", p: "Tell us what you are building or fixing. We will tell you what belongs in version one and what can wait." },
  },
  cloud: {
    chal: { img: SIMG("cloud-rack"), stat: ["$400M", "round closed by a client whose backend and AI infrastructure we worked on"],
      h2: "Outages and surprise bills trace back to <em>infrastructure nobody designed.</em>",
      items: [["Releases that break things", "Manual deploys and missing tests, so every release is a risk and a late night."],
        ["Cloud bills that keep growing", "Oversized servers and idle resources nobody remembers turning on."],
        ["Data nobody trusts", "Three versions of the same number, and no single place to answer a simple question."]] },
    pill: "Something keeps <span>breaking</span> in production? Let’s find out why.",
    ben: { h2: "Infrastructure that <em>stays out of the way.</em>", p: "What a well-run platform gives your team: more time on the product, less time firefighting.",
      items: [["pipeline", "Boring, frequent releases", "Automated pipelines so shipping becomes a non-event, several times a week."],
        ["server", "Uptime you can promise", "Redundancy, health checks and alerts designed in, not added after an outage."],
        ["gauge", "Predictable spend", "Right-sized resources and monthly cost reviews, with no surprise invoices."],
        ["db", "One source of truth", "Clean pipelines and a warehouse your reports and dashboards agree on."],
        ["shield", "Security reviews ready", "Access control, secrets and audit trails in place before anyone asks."],
        ["spark", "Ready for AI", "Clean, connected data that AI features can actually use."]] },
    banner: { img: SIMG("cloud-datacenter"), h2: "Planning a launch or a migration? <em>Plan the infrastructure first.</em>", p: "Tell us what runs today and what keeps breaking. You get a target setup with cost and uptime estimates." },
  },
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

const BOOK_STEPS = [["You describe the problem", "Users, constraints and what success looks like."], ["We think it through with you", "What to build first, what can wait, what it takes."], ["You get a free architecture design", "Within a few days, before any code is written."]];

/* ================= AI DEVELOPMENT ================= */
const aiDev = svcDetail({
  file: "ai-development.html", ...SD_EXTRA.ai, name: "AI Development", title: "AI Development Services",
  desc: "AI development services from Inoveys: AI agents, LLM apps, RAG, chatbots, voice AI, workflow automation, document AI and computer vision, led by a Micro-Founder who decides where AI fits before building it.",
  heroTitle: "AI where it earns its place, <em>not where it’s fashionable.</em>",
  lead: "Agents, LLM features, intelligent search and automation, designed together with the data they draw from and the guardrails that keep them honest.",
  image: IMG.roadFork, heroCta2: "See AI services",
  meta: `<span><b>8</b> AI services</span><span><b>1</b> Micro-Founder lead</span><span><b>Evals</b> before launch</span><span><b>100%</b> code ownership</span>`,
  points: ["Decide where AI fits", "Data and guardrails first", "Measured, not guessed"],
  introLead: "Most AI projects fail on the decision, not the model. We work out where AI <em>makes your product better</em>, and where it only makes it more complicated.",
  introText: "Your Micro-Founder maps the jobs in your product, checks the data behind each one and prototypes the AI against real examples before anything is built at scale. The AI layer, the data it reads and the limits it works within are designed as one system, so what ships is accurate, affordable to run and easy to explain to your users and your board.",
  svcH2: "Eight AI services, <em>one way of deciding.</em>",
  svcP: "Each one starts with the same question: what should the AI do, and what should it never do? Pick the one closest to your idea, or bring the idea and we will tell you which fits.",
  services: [
    { t: "AI Agent Development", icon: IC.agent, text: "Agents that plan a task, call your tools and APIs, and finish the job, with a person approving the steps that matter.", uses: ["Sales and support agents", "Multi-step back-office tasks", "Agents inside your CRM or ERP"], tags: ["LangGraph", "MCP", "Tool calling"] },
    { t: "Generative AI & LLM Development", icon: IC.spark, text: "LLM features built into your product: drafting, summarising, classifying and reasoning, with prompts, versions and costs under control.", uses: ["Copilots inside your app", "Content and report generation", "Fine-tuning where it pays off"], tags: ["OpenAI", "Claude", "Gemini"] },
    { t: "RAG & Knowledge Systems", icon: IC.doc, text: "Answers grounded in your own documents, policies and data, with sources shown so your team can check every reply.", uses: ["Internal knowledge assistants", "Search across docs and tickets", "Policy and compliance Q&A"], tags: ["Vector DBs", "pgvector", "Citations"] },
    { t: "AI Chatbot Development", icon: IC.chat, text: "Support and sales bots that resolve the question instead of deflecting it, and hand over to a person with the full context.", uses: ["Website and in-app support", "WhatsApp and Instagram sales", "Lead qualification"], tags: ["WhatsApp API", "Handover", "Analytics"] },
    { t: "Voice AI & Conversational AI", icon: IC.mic, text: "Voice agents that answer calls, book appointments and follow up, with natural turn-taking and a clean path to a human.", uses: ["Inbound call handling", "Booking and reminders", "Outbound follow-ups"], tags: ["LiveKit", "Speech-to-text", "Telephony"] },
    { t: "AI Workflow Automation", icon: IC.flow, text: "Repetitive back-office work handled end to end: reading inputs, deciding the next step and updating the systems you already use.", uses: ["Invoice and order processing", "Email triage and routing", "Reporting that writes itself"], tags: ["Temporal", "n8n", "Webhooks"] },
    { t: "Document AI & OCR", icon: IC.scan, text: "Extract, classify and verify data from invoices, IDs, contracts and forms, with confidence scores and review queues.", uses: ["KYC and onboarding checks", "Invoice and receipt capture", "Contract clause extraction"], tags: ["OCR", "Vision LLMs", "Review queue"] },
    { t: "Computer Vision & Machine Learning", icon: IC.eye, text: "Image, video and predictive models trained on your data and run in production, monitored so accuracy does not quietly drift.", uses: ["Visual inspection and counting", "Forecasting and scoring", "Recommendation engines"], tags: ["PyTorch", "scikit-learn", "MLOps"] },
  ],
  proc: { label: "How we build AI", h2: "Prove it on your data, <em>then build it.</em>",
    p: "Five steps on every AI engagement. The first two often change the plan, and that is the point: it is cheaper to change a plan than a model in production.",
    steps: [
      ["Map", "Week 1", "We list the jobs in your product and mark where AI helps, where rules are enough and where it adds risk.", "AI opportunity map"],
      ["Data", "Week 1–2", "We check the data each AI feature would draw from. If it is not ready, fixing it comes first.", "Data readiness check"],
      ["Prototype & evaluate", "Week 2–4", "A working prototype is tested against real examples you give us, so quality is a number, not a feeling.", "Evaluation set + score"],
      ["Build with guardrails", "Sprints", "The AI layer, its data and its limits are built as one system, with logging and a human in the loop.", "Production AI feature"],
      ["Monitor & improve", "Ongoing", "We track answers, cost and drift after launch and improve the model, prompts and data together.", "Monthly quality report"],
    ] },
  stack: { h2: "The AI stack follows <em>the problem.</em>", p: "We pick models and tools for what each feature needs: accuracy, speed, cost and where your data is allowed to go. These are the ones we reach for most.",
    groups: [
      ["Models", [["t-openai", "OpenAI", "#412991"], ["t-claude", "Claude", "#D97757"], ["t-gemini", "Gemini", "#4285F4"], ["t-huggingface", "Open-source models", "#FF9D00"]]],
      ["Agents and orchestration", [["t-langchain", "LangChain", "#1C3C3C"], ["t-langgraph", "LangGraph", "#1C3C3C"], ["t-mcp", "Model Context Protocol", "#191919"], ["t-agent", "AI agents", "#557000"], ["t-temporal", "Temporal", "#141414"]]],
      ["Retrieval and data", [["t-rag", "RAG pipelines", "#6366F1"], ["t-vector", "Vector databases", "#0EA5E9"], ["t-postgresql", "PostgreSQL + pgvector", "#4169E1"], ["t-elasticsearch", "Elasticsearch", "#005571"], ["t-supabase", "Supabase", "#3ECF8E"]]],
      ["Machine learning and voice", [["t-pytorch", "PyTorch", "#EE4C2C"], ["t-tensorflow", "TensorFlow", "#FF6F00"], ["t-scikitlearn", "scikit-learn", "#F7931E"], ["t-livekit", "LiveKit", "#1F1F1F"]]],
      ["Shipping it", [["t-python", "Python", "#3776AB"], ["t-nodedotjs", "Node.js", "#5FA04E"], ["t-docker", "Docker", "#2496ED"], ["t-amazonwebservices", "AWS", "#232F3E"], ["t-googlecloud", "Google Cloud", "#4285F4"]]],
    ] },
  work: { label: "AI we have shipped", h2: "The decision behind <em>each AI product.</em>", p: "Every case started with a question about what the AI should do, before a line of code.",
    items: [
      ["Gratefully AI", "Nonprofit · Donor intelligence", "Fix the data first, then add the AI.", "Donor history was scattered across a CRM, gift records, notes and email. We built the data layer before the assistant, so its advice could be trusted.", "assets/img/services/gratefully-data-ai.jpg"],
      ["Revora", "Conversational commerce · AI agents", "An agent that does not repeat itself.", "AI conversations across WhatsApp, Instagram and online stores, built to hold a brand’s voice and remember what the customer already said.", "assets/img/industries/ecommerce.jpg"],
      ["Bloomstack", "ERP · Multi-agent AI", "From “what should the AI do?” to a working system.", "Multi-agent AI for sales, purchasing, inventory and accounting, built on foundations that can grow.", "assets/img/industries/enterprise.jpg"],
    ] },
  faq: { label: "AI questions", h2: "Before you <em>build with AI.</em>", items: [
    ["How do you decide if my product needs AI at all?", "We start with the job, not the model. In the free architecture design we go through what your users need done and mark each part: AI helps here, simple rules are enough there, AI adds risk here. Sometimes the honest answer is less AI than you planned."],
    ["Which models do you use?", "OpenAI, Claude, Gemini or an open-source model, chosen per task by quality, cost, speed and privacy. We build so the model can be swapped later without rewriting your product."],
    ["Is our data safe?", "An NDA is signed before any real conversation. Your data stays in your own cloud where possible, is never used to train public models, and access is limited to the people who need it."],
    ["How do we know the AI works before launch?", "We build an evaluation set from real examples you give us and score every version against it. Guardrails, logging and a human review step go in before anything reaches your users."],
    ["How long does an AI project take and what does it cost?", "A first working AI feature usually takes 4 to 12 weeks. After the free architecture design you get a fixed scope and estimate. The quote is the price, with no hidden charges."],
  ] },
  book: { h2: "Talk through your AI idea <em>with a Micro-Founder.</em>", p: "A free 30-minute call. Bring the idea as you understand it today. You leave knowing where AI fits, what to build first and roughly what it takes.",
    steps: [["You describe the problem", "Users, data and what success looks like."], ["We map where AI fits", "And where simple rules would do the job better."], ["You get a free architecture design", "Within a few days, before any code is written."]],
    card: "Book an AI discovery call" },
});

/* ================= SOFTWARE DEVELOPMENT ================= */
const softwareDev = svcDetail({
  file: "software-development.html", ...SD_EXTRA.sw, name: "Software Development", title: "Software Development Services",
  desc: "Custom software, web apps, SaaS products and MVPs from Inoveys, built on foundations decided up front and led by a Micro-Founder from first call to launch.",
  heroTitle: "Foundation decisions are <em>the expensive ones to redo.</em>",
  lead: "Custom software, SaaS products and MVPs built for how your business works, not only for a launch date. We settle the foundations first, then build what version one actually needs.",
  image: IMG.bolts, heroCta2: "See software services",
  meta: `<span><b>8</b> software services</span><span><b>2-week</b> sprint demos</span><span><b>1</b> Micro-Founder lead</span><span><b>100%</b> code ownership</span>`,
  points: ["Foundations before features", "Version one, scoped on purpose", "Built to be handed over"],
  introLead: "Most rebuilds start with a foundation nobody chose on purpose. We decide <em>infrastructure, auth, billing and data</em> before the first screen is built.",
  introText: "Your Micro-Founder works out what the product has to do for its first real users, what can leave version one on purpose and which early decisions would be expensive to change later. For products that already exist, we map what is load-bearing before touching any code. You see working software every two weeks, and you own all of it.",
  svcH2: "Eight ways we build software, <em>one set of foundations.</em>",
  svcP: "From a first MVP to a ten-year-old system that needs a new life. Pick the one closest to where your product is today, or tell us and we will point you to it.",
  services: [
    { t: "Custom Software Development", icon: IC.blocks, text: "Software shaped around how your business actually runs, instead of bending your process to fit an off-the-shelf tool.", uses: ["Internal tools and portals", "Operations and workflow systems", "Replacing spreadsheet processes"], tags: ["TypeScript", "Python", "PostgreSQL"] },
    { t: "Web Application Development", icon: IC.browser, text: "Fast, secure web applications, from customer portals to full platforms, with roles, permissions and admin built in.", uses: ["Customer and partner portals", "Marketplaces and booking apps", "Dashboards and admin panels"], tags: ["React", "Next.js", "Node.js"] },
    { t: "SaaS Product Development", icon: IC.layers, text: "Multi-tenant products with sign-up, billing, roles and usage limits designed in from day one, not bolted on at scale.", uses: ["B2B SaaS platforms", "Subscription billing and plans", "Team accounts and permissions"], tags: ["Stripe", "Multi-tenant", "RBAC"] },
    { t: "MVP Development", icon: IC.rocket, text: "A launchable first version scoped to test the real idea, with the foundations ready for what comes after it works.", uses: ["Investor-ready first versions", "Pilot products for early customers", "Validating a new product line"], tags: ["Scoping", "Next.js", "Supabase"] },
    { t: "Frontend Development", icon: IC.screen, text: "Interfaces that feel instant and stay consistent, built from a design system your team can keep extending.", uses: ["Design systems and components", "Complex forms and data tables", "Performance and accessibility fixes"], tags: ["React", "Tailwind", "TypeScript"] },
    { t: "Backend & API Development", icon: IC.server, text: "Secure APIs, business logic and data models that hold up as users, features and integrations grow.", uses: ["REST and GraphQL APIs", "Auth, roles and audit trails", "Background jobs and queues"], tags: ["Node.js", "Python", "GraphQL"] },
    { t: "Third-Party API Integrations", icon: IC.plug, text: "Payments, CRMs, ERPs and messaging wired into one system, with retries and monitoring so data does not quietly go missing.", uses: ["Payment and billing providers", "CRM and ERP sync", "Email, SMS and WhatsApp"], tags: ["Webhooks", "REST", "OAuth"] },
    { t: "Software Modernization", icon: IC.refresh, text: "Legacy systems moved to a modern, AI-ready stack in steps, without stopping the business that depends on them.", uses: ["Codebase audits and rescue", "Monolith to modular services", "Database and hosting migration"], tags: ["Audit", "Refactor", "Migration"] },
  ],
  proc: { label: "How we build software", h2: "Decide the foundations, <em>then ship in sprints.</em>",
    p: "The same five phases on every software engagement, so you always know where you are, what comes next and what you will have in hand.",
    steps: [
      ["Discover", "Week 1–2", "Five questions answered with you: users, problem, success metric, what to build now and what can wait.", "A scope you can defend"],
      ["Foundations", "Week 2–3", "Infrastructure, authentication, billing and data architecture decided before the first feature.", "Architecture design"],
      ["Design", "Week 2–5", "Flows and UI tested with real users before they become expensive code.", "Clickable prototype"],
      ["Build", "2-week sprints", "Working software every sprint, demoed to you live, with code in your repository from day one.", "Working product, every sprint"],
      ["Launch & support", "Go-live", "Testing, security checks and a rehearsed release, then we stay to monitor and improve.", "Production release"],
    ] },
  stack: { h2: "The stack follows <em>the product.</em>", p: "Chosen for what the product needs and what your team can maintain after us, not for what is trending this quarter.",
    groups: [
      ["Frontend", [["t-react", "React", "#087EA4"], ["t-nextdotjs", "Next.js", "#000000"], ["t-typescript", "TypeScript", "#3178C6"], ["t-tailwind", "Tailwind CSS", "#06B6D4"], ["t-angular", "Angular", "#DD0031"], ["t-vuedotjs", "Vue.js", "#4FC08D"]]],
      ["Backend", [["t-nodedotjs", "Node.js", "#5FA04E"], ["t-python", "Python", "#3776AB"], ["t-dotnet", ".NET", "#512BD4"], ["t-graphql", "GraphQL", "#E10098"], ["t-laravel", "Laravel", "#FF2D20"]]],
      ["Mobile", [["t-flutter", "Flutter", "#02569B"], ["t-react", "React Native", "#087EA4"], ["t-swift", "Swift", "#F05138"], ["t-kotlin", "Kotlin", "#7F52FF"]]],
      ["Data", [["t-postgresql", "PostgreSQL", "#4169E1"], ["t-mongodb", "MongoDB", "#47A248"], ["t-redis", "Redis", "#DC382D"], ["t-supabase", "Supabase", "#3ECF8E"], ["t-firebase", "Firebase", "#DD2C00"]]],
    ] },
  work: { label: "Software we have shipped", h2: "Built for the room <em>it is used in.</em>", p: "Each product started with how people actually work, then the software was shaped around it.",
    items: [
      ["Aesthetics EMR", "Healthcare · EMR platform", "Software that fits the room it is used in.", "An EMR platform redesigned around how providers work between patients. Patient satisfaction rose 47%.", "assets/img/work-emr.jpg"],
      ["Accounting software", "Fintech · Accounting", "Finance workflows, rebuilt rather than patched.", "Accounting software rebuilt around its real workflow, with 30% less manual labour for the team using it.", "assets/img/out-accounting.jpg"],
      ["Hiring platform", "HR tech · Recruitment", "Screening built around the recruiter’s first look.", "A matching and screening pipeline rebuilt so time to hire fell from two months to two weeks.", "assets/img/out-hiring.jpg"],
    ] },
  faq: { label: "Software questions", h2: "Before you <em>start building.</em>", items: [
    ["Can you take over a project another team started?", "Yes. We audit what is there, map what is load-bearing and tell you honestly what to keep, what to fix and what to replace, before quoting anything."],
    ["Who owns the code?", "You do, from the first commit. Code lives in your repository, and full IP transfers on hand-over. No lock-in, no buyout fee."],
    ["How long does an MVP take?", "Most MVPs take 6 to 12 weeks once the scope is agreed. The free architecture design tells you what belongs in version one and what can wait."],
    ["How involved do I need to be?", "About an hour a week: a sprint demo every two weeks and quick decisions when they matter. You talk to your Micro-Founder directly throughout."],
    ["How do you price a software project?", "After the architecture design you get a fixed scope and estimate. The quote is the price, with no hidden charges."],
  ] },
  book: { h2: "Talk through your product <em>with a Micro-Founder.</em>", p: "A free 30-minute call about what you are building or fixing. You leave knowing what version one needs, which foundations matter and roughly what it takes.",
    steps: BOOK_STEPS, card: "Book a software discovery call" },
});

/* ================= CLOUD, DATA & DEVOPS ================= */
const cloudDev = svcDetail({
  file: "cloud-data-devops.html", ...SD_EXTRA.cloud, name: "Cloud, Data & DevOps", title: "Cloud, Data & DevOps Services",
  desc: "Cloud architecture, DevOps, data engineering, analytics and MLOps from Inoveys: the infrastructure and pipelines that keep a product reliable once real users arrive.",
  heroTitle: "A product isn’t finished <em>until it runs in production.</em>",
  lead: "The infrastructure, data pipelines and release processes that keep a product running once real users arrive, planned alongside the product instead of rebuilt after launch.",
  image: IMG.blueprint, heroCta2: "See cloud services",
  meta: `<span><b>8</b> cloud &amp; data services</span><span><b>AWS · Azure · GCP</b></span><span><b>Infra</b> as code</span><span><b>Day 1</b> monitoring</span>`,
  points: ["Planned with the product", "Releases that are boring", "Costs you can predict"],
  introLead: "Outages, slow releases and surprise cloud bills usually trace back to infrastructure <em>nobody designed on purpose.</em>",
  introText: "Your Micro-Founder plans hosting, data and delivery alongside the product, so it is ready for production at launch instead of rebuilt for it afterwards. Everything is defined as code, releases go out through automated pipelines, and monitoring tells you about a problem before your users do. When the data is clean and in one place, reporting and AI features become possible too.",
  svcH2: "Eight cloud and data services, <em>one reliable foundation.</em>",
  svcP: "Whether it is a first deployment, a migration off a fragile setup or data your team cannot trust yet. Pick the closest one, or tell us what keeps breaking.",
  services: [
    { t: "Cloud Architecture & Deployment", icon: IC.cloud, text: "Infrastructure designed for the load you will have in eighteen months, with uptime and cost both on the plan from day one.", uses: ["First production deployment", "High-availability setups", "Multi-environment staging"], tags: ["Terraform", "AWS", "Vercel"] },
    { t: "DevOps & CI/CD", icon: IC.pipeline, text: "Automated pipelines that test, build and ship every change safely, so releasing becomes a non-event.", uses: ["Automated test and deploy", "Preview environments per change", "Rollbacks in one step"], tags: ["GitHub Actions", "Jenkins", "Docker"] },
    { t: "AWS, Azure & GCP Solutions", icon: IC.globe, text: "Setup, migration and tuning on the major clouds, matched to your compliance needs and the credits you already have.", uses: ["Cloud-to-cloud migration", "Serverless and managed services", "Credits and cost reviews"], tags: ["AWS", "Azure", "Google Cloud"] },
    { t: "Data Engineering & ETL", icon: IC.db, text: "Clean pipelines that move data from every source into one place your team and your AI features can trust.", uses: ["Warehouse and lake setup", "Source system syncs", "Data quality checks"], tags: ["Snowflake", "dbt", "Airflow"] },
    { t: "Data Analytics & BI", icon: IC.chart, text: "Dashboards and reports your team actually opens, built on agreed metrics instead of three versions of the truth.", uses: ["Executive and ops dashboards", "Self-serve reporting", "Event and product analytics"], tags: ["Metabase", "Power BI", "SQL"] },
    { t: "MLOps & LLMOps", icon: IC.gauge, text: "Deploy, monitor and improve models in production, with versioning, evaluation and cost tracking for every release.", uses: ["Model serving and scaling", "Prompt and model versioning", "Quality and cost monitoring"], tags: ["MLflow", "Evals", "Observability"] },
    { t: "Kubernetes & Containerization", icon: IC.box, text: "Portable, scalable workloads on Docker and Kubernetes, without the operational overhead taking over your team.", uses: ["Containerizing existing apps", "Managed Kubernetes clusters", "Autoscaling and scheduling"], tags: ["Docker", "Kubernetes", "Helm"] },
    { t: "Cloud Security & Monitoring", icon: IC.shield, text: "Access control, secrets, alerts and audit trails from day one, so security reviews and incidents are not a scramble.", uses: ["Logging, metrics and alerts", "Access and secrets management", "Security reviews and fixes"], tags: ["IAM", "Grafana", "OWASP"] },
  ],
  proc: { label: "How we run it", h2: "Design it once, <em>automate the rest.</em>",
    p: "Five steps whether you are launching for the first time or moving off a setup that keeps breaking.",
    steps: [
      ["Audit", "Week 1", "We review what runs today: hosting, data flows, releases, costs and the incidents that keep coming back.", "Infrastructure report"],
      ["Architecture", "Week 1–2", "A target setup sized for your next eighteen months, with cost and uptime estimates attached.", "Architecture design"],
      ["Automate", "Week 2–4", "Infrastructure as code, CI/CD pipelines and environments, so nothing depends on one person’s laptop.", "Pipelines + IaC"],
      ["Migrate & launch", "Planned window", "Data and services moved in rehearsed steps, with rollback ready at every stage.", "Zero-surprise cutover"],
      ["Operate", "Ongoing", "Monitoring, on-call and monthly cost reviews, with fixes made before they become incidents.", "Monthly health report"],
    ] },
  stack: { h2: "Infrastructure chosen for <em>your next 18 months.</em>", p: "We work across the major clouds and pick the tools your team can run after us, matched to your compliance needs and budget.",
    groups: [
      ["Cloud", [["t-amazonwebservices", "AWS", "#232F3E"], ["t-azure", "Microsoft Azure", "#0078D4"], ["t-googlecloud", "Google Cloud", "#4285F4"], ["t-vercel", "Vercel", "#000000"]]],
      ["Delivery", [["t-docker", "Docker", "#2496ED"], ["t-kubernetes", "Kubernetes", "#326CE5"], ["t-terraform", "Terraform", "#844FBA"], ["t-githubactions", "GitHub Actions", "#2088FF"], ["t-jenkins", "Jenkins", "#D24939"], ["t-nginx", "NGINX", "#009639"]]],
      ["Data", [["t-postgresql", "PostgreSQL", "#4169E1"], ["t-snowflake", "Snowflake", "#29B5E8"], ["t-amazondynamodb", "DynamoDB", "#4053D6"], ["t-redis", "Redis", "#DC382D"], ["t-elasticsearch", "Elasticsearch", "#005571"], ["t-mongodb", "MongoDB", "#47A248"]]],
    ] },
  work: { label: "Infrastructure in production", h2: "Ready for <em>what came next.</em>", p: "Foundations that held when the product, the users or the funding grew.",
    items: [
      ["Cloaked", "Consumer privacy · Backend & AI infrastructure", "Infrastructure ready for a $400M round.", "We worked on Cloaked’s backend and AI infrastructure. We do not claim the work caused the round, only that the infrastructure was ready for what came after it.", "assets/img/pages/tech-server-racks.jpg"],
      ["Bloomstack", "ERP · Multi-agent AI", "Foundations that can grow.", "Sales, purchasing, inventory and accounting data brought together, so multi-agent AI had something reliable to work on.", "assets/img/industries/enterprise.jpg"],
      ["Gratefully AI", "Nonprofit · Donor intelligence", "Fix the data first, then add the AI.", "Donor history scattered across a CRM, gift records, notes and email, unified into one data layer before any assistant was built.", "assets/img/services/gratefully-data-ai.jpg"],
    ] },
  faq: { label: "Cloud questions", h2: "Before you <em>move or scale.</em>", items: [
    ["Which cloud should we use?", "The one that fits your compliance needs, your team’s skills and the credits you already have. We work across AWS, Azure and Google Cloud and will tell you honestly if a simpler platform like Vercel is enough."],
    ["Can you migrate us without downtime?", "In most cases, yes. We move data and services in rehearsed steps with rollback ready, and schedule the final cutover for your quietest window."],
    ["Will our cloud bill go down?", "Often. Most setups we audit are oversized or paying for idle resources. You get a cost estimate with the architecture design, and monthly reviews after launch."],
    ["Do you offer ongoing support?", "Yes. Monitoring, on-call and a monthly health and cost report, on a monthly arrangement you can stop at any time."],
  ] },
  book: { h2: "Talk through your infrastructure <em>with a Micro-Founder.</em>", p: "A free 30-minute call about what runs today and what keeps breaking. You leave knowing what to fix first and roughly what it takes.",
    steps: [["You describe the setup", "Where it runs, what breaks and what it costs."], ["We find the weak points", "Releases, data, security and spend."], ["You get a free architecture design", "A target setup with cost and uptime estimates."]],
    card: "Book an infrastructure call", image: IMG.servers },
});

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

/* ---------------- write pages ---------------- */
const out = { [P.services]: svcPage, [P.who]: who, [P.build]: build, [P.how]: how, [P.work]: work, [P.people]: people, [P.contact]: contact, [P.faqs]: faqPage, [P.blog]: blog, [P.careers]: careers, "ai-development.html": aiDev, "software-development.html": softwareDev, "cloud-data-devops.html": cloudDev, "micro-founders.html": microFounders, "other-services.html": otherServices };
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
