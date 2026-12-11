/* ==========================================================================
   Inoveys assistant: client-side chatbot (no backend, no API key)
   - Answers come only from js/chat-kb.js (the knowledge base).
   - Fuzzy matching tolerates typos, plurals, synonyms and Roman Urdu words.
   - Low confidence -> "did you mean" suggestions; no match -> contact hand-off.
   - Rate limiting, input limits and graceful fallbacks at every step.
   - Without JavaScript the launcher is a plain link to contact.html.
   ========================================================================== */
(function (root) {
  "use strict";

  /* ======================================================================
     1. ENGINE (pure functions, no DOM; also runs in Node for testing)
     ====================================================================== */
  var STOP = toSet(
    "a an the is are am was were be been being to of in on at for with and or but if so as by from into " +
    "i me my mine we our ours us you your yours it its this that these those there here " +
    "do does did doing can could would will shall should may might must " +
    "what which how whom whose " +
    "any some all just also very really please pls plz kindly sir madam bro bhai team " +
    "kya kia hai hain hy ho hoga ka ki ke ko se me mein main mai mujhe muje mjhe aap ap apka apki apke " +
    "tum tumhara hum hamara ye yeh wo woh is us karna karte karo krna kr kar chahiye chaiye chahte bata batao btao " +
    "mera meri mere"
  );
  /* Words that carry little meaning on their own: they count, but only a bit. */
  var WEAK = toSet(
    "need want like looking look get got make making build building create develop developing know tell " +
    "about inoveys company project product products provide offer give thing things way help someone " +
    "new good best details info information question questions doing work"
  );
  /* Question words that hint at intent: half weight. */
  var HALF = toSet("where when who why long much many");
  var PHRASES = [
    [/\bhow much\b/g, " cost "], [/\bhow long\b/g, " timeline "], [/\bget in touch\b/g, " contact "],
    [/\bkitna (time|waqt)\b/g, " timeline "], [/\bkab tak\b/g, " timeline "], [/\bkahan\b/g, " location "],
    [/\bcall back\b/g, " contact "], [/\bsource code\b/g, " code "], [/\bhow do you work\b/g, " process "]
  ];

  function toSet(str) { var s = {}; str.split(/\s+/).forEach(function (w) { if (w) s[w] = 1; }); return s; }

  function normalize(text) {
    var t = String(text || "").toLowerCase();
    t = t.replace(/[‘’']/g, "").replace(/&/g, " and ");
    t = t.replace(/[^a-z0-9+.#/\s-]/g, " ").replace(/[./-]+(?=\s|$)/g, " ").replace(/\s+/g, " ").trim();
    return t;
  }

  function stem(w) {
    if (w.length > 4) {
      if (/ies$/.test(w)) return w.slice(0, -3) + "y";
      if (/ing$/.test(w) && w.length > 5) return w.slice(0, -3);
      if (/s$/.test(w) && !/ss$/.test(w)) return w.slice(0, -1);
    }
    return w;
  }

  function lev(a, b, max) {
    if (Math.abs(a.length - b.length) > max) return max + 1;
    var prev = [], pp = [], cur, i, j;
    for (j = 0; j <= b.length; j++) prev[j] = j;
    for (i = 1; i <= a.length; i++) {
      cur = [i];
      var rowMin = i;
      for (j = 1; j <= b.length; j++) {
        cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
        if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) cur[j] = Math.min(cur[j], pp[j - 2] + 1); // swapped letters
        if (cur[j] < rowMin) rowMin = cur[j];
      }
      if (rowMin > max) return max + 1;
      pp = prev; prev = cur;
    }
    return prev[b.length];
  }

  function createEngine(kb) {
    var canon = {};
    Object.keys(kb.synonyms || {}).forEach(function (c) {
      canon[c] = c; canon[stem(c)] = c;
      kb.synonyms[c].forEach(function (s) { canon[s] = c; canon[stem(s)] = c; });
    });

    var canonKeys = Object.keys(canon).filter(function (k) { return k.length >= 5; });
    function tokens(text, keepStop) {
      var t = " " + normalize(text) + " ";
      PHRASES.forEach(function (p) { t = t.replace(p[0], p[1]); });
      var out = [];
      t.trim().split(" ").forEach(function (w) {
        if (!w) return;
        if (!keepStop && STOP[w]) return;
        var c = canon[w] || canon[stem(w)];
        if (!c && w.length >= 5) { // typo in a synonym, e.g. "andriod" -> android -> mobile
          for (var i = 0; i < canonKeys.length; i++) if (lev(w, canonKeys[i], 1) <= 1) { c = canon[canonKeys[i]]; break; }
        }
        c = c || stem(w);
        if (c.length < 2 && !/\d/.test(c)) return;
        out.push(c);
      });
      return out;
    }

    /* ---- index ---- */
    var byId = {};
    var docs = kb.entries.map(function (e) {
      byId[e.id] = e;
      var w = {};
      function add(text, weight) { tokens(text).forEach(function (t) { if (!w[t] || w[t] < weight) w[t] = weight; }); }
      (e.q || []).forEach(function (q) { add(q, 1); });
      (e.k || []).forEach(function (k) { add(k, 1.15); });
      if (e.chip) add(e.chip, 1);
      return { e: e, w: w, list: Object.keys(w), variants: (e.q || []).concat(e.chip ? [e.chip] : []).map(normalize) };
    });
    var N = docs.length, df = {};
    docs.forEach(function (d) { d.list.forEach(function (t) { df[t] = (df[t] || 0) + 1; }); });
    var IDF_MAX = Math.log(1 + N);
    function idf(t) { return df[t] ? Math.log(1 + N / df[t]) : IDF_MAX; }

    function tokenMatch(t, d) {
      if (d.w[t]) return Math.min(d.w[t], 1.1);
      if (t.length < 4) return 0;
      var best = 0;
      for (var i = 0; i < d.list.length; i++) {
        var u = d.list[i];
        if (u.length < 4) continue;
        var s = 0;
        var p = Math.min(t.length, u.length);
        if (p >= 5 && (t.indexOf(u) === 0 || u.indexOf(t) === 0) && Math.abs(t.length - u.length) <= 3) s = 0.8;
        else if (t.length >= 5 && lev(t, u, 1) <= 1) s = 0.75;
        else if (t.length >= 8 && lev(t, u, 2) <= 2) s = 0.6;
        if (s > best) best = s;
        if (best >= 0.8) break;
      }
      return best;
    }

    function search(text) {
      var q = tokens(text);
      var seen = {}, uq = [];
      q.forEach(function (t) { if (!seen[t]) { seen[t] = 1; uq.push(t); } });
      var weights = uq.map(function (t) { return WEAK[t] ? 0.25 : HALF[t] ? 0.5 : 1; });
      var mass = 0;
      uq.forEach(function (t, i) { mass += weights[i] * idf(t); });
      var normQ = normalize(text);
      var results = docs.map(function (d) {
        var got = 0;
        uq.forEach(function (t, i) { got += weights[i] * idf(t) * tokenMatch(t, d); });
        var conf = mass > 0 ? Math.min(1, got / mass) : 0;
        // near-exact phrasing of a known question
        for (var v = 0; v < d.variants.length; v++) {
          var vv = d.variants[v];
          if (vv && (normQ === vv || (vv.split(" ").length >= 3 && normQ.indexOf(vv) >= 0))) { conf = 1; got += 100; break; }
        }
        return { entry: d.e, conf: conf, score: got };
      }).sort(function (a, b) { return b.conf - a.conf || b.score - a.score; });
      return { tokens: uq, mass: mass, results: results };
    }

    return { search: search, tokens: tokens, byId: byId, normalize: normalize };
  }

  /* ---- small talk & intent rules (checked before the knowledge base) ---- */
  var SMALLTALK = [
    { type: "greet", re: /^((as+|a)?s+ala+m\b( \w+){0,3}|hi+|hii+|hello+|helo|hey+|heya|hiya|yo|salam|salaam|slam|assalam\w*|asalam\w*|aoa|as?salamu? ?alaikum|good (morning|afternoon|evening|day)|hola|namaste|adaab)( (there|team|inoveys|sir|bhai|ji))*$/ },
    { type: "thanks", re: /^(ok(ay)? )?(thanks?( a lot| so much| you( so much)?)?|thank u|thx|ty|tysm|shukriya|shukria|jazak ?allah\w*|appreciate it|great thanks|perfect thanks)( (bro|sir|bhai|team))*$/ },
    { type: "bye", re: /^(ok(ay)? )?(bye+|goodbye|good bye|see (you|ya)( later)?|allah hafiz|khuda hafiz|take care|that'?s all|nothing else|no thanks)$/ },
    { type: "ack", re: /^(ok|okay|k|kk|cool|great|nice|good|got it|alright|fine|sure|hmm+|theek|thik|theek hai|thik hai|achha|acha|accha|wow|awesome|yes|yeah|yep|no|nope)$/ },
    { type: "help", re: /^((i )?(need|want) (some )?help|help( me)?( please)?|can (you|u) help( me)?|i have (a|some) questions?|need assistance|madad|mujhe madad chahiye|help chahiye|support)$/ },
    { type: "human", re: /\b(real (person|human)|talk to (a )?(human|person|someone)|speak (to|with) (a )?(human|person|someone)|human agent|live agent|representative|customer care|sales team)\b/ },
    { type: "bot", re: /^(are (you|u) (a )?(bot|robot|ai|human|real|person)|who (are|r) (you|u)|what (are|r) (you|u)|your name)\b/ }
  ];
  function smalltalk(norm) {
    for (var i = 0; i < SMALLTALK.length; i++) if (SMALLTALK[i].re.test(norm)) return SMALLTALK[i].type;
    return null;
  }

  var T_ANSWER = 0.55, T_SUGGEST = 0.28;

  /* Decide what to say. Returns a plain object the UI renders. */
  function respond(engine, kb, text, state) {
    var norm = normalize(text);
    state = state || {};
    if (!/[a-z]/.test(norm)) return { kind: "clarify" };

    var st = smalltalk(norm);
    if (st) return { kind: st };

    var r = engine.search(text);
    if (r.mass === 0) return { kind: "clarify" };
    var top = r.results[0], second = r.results[1];
    if (top.conf >= T_ANSWER) {
      var related = (second && second.conf >= T_ANSWER && top.conf - second.conf < 0.1) ? second.entry.id : null;
      return { kind: "answer", entry: top.entry, related: related, conf: top.conf };
    }
    if (top.conf >= T_SUGGEST) {
      var sug = r.results.filter(function (x) { return x.conf >= T_SUGGEST * 0.8; }).slice(0, 3).map(function (x) { return x.entry.id; });
      return { kind: "suggest", ids: sug, conf: top.conf };
    }
    return { kind: "miss", conf: top.conf };
  }

  var ChatCore = { createEngine: createEngine, respond: respond, normalize: normalize, smalltalk: smalltalk };
  root.InoveysChatCore = ChatCore;
  if (typeof module !== "undefined" && module.exports) module.exports = ChatCore;
  if (typeof document === "undefined") return;

  /* ======================================================================
     2. UI
     ====================================================================== */
  var LIMITS = {
    maxLen: 400,              // characters per message
    minGapMs: 900,            // between two messages
    burst: { n: 10, ms: 30000 },    // max 10 messages in 30 seconds
    hourly: { n: 60, ms: 3600000 }, // max 60 messages per hour (per browser)
    historyMax: 40            // messages kept in this tab
  };
  var STORE_KEY = "inoveys-chat-v1", RL_KEY = "inoveys-chat-rl";
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  /* Pages one folder down (e.g. ai-development/*.html) set <html data-root="../">, so knowledge-base links
     like "contact.html" still resolve from the site root. */
  var SITE_ROOT = document.documentElement.getAttribute("data-root") || "";
  function siteHref(h) { return SITE_ROOT && h && !/^(?:[a-z][a-z0-9+.-]*:|#|\/)/i.test(h) ? SITE_ROOT + h : h; }

  function store(kind) { try { var s = window[kind]; var k = "__t"; s.setItem(k, k); s.removeItem(k); return s; } catch (e) { return null; } }
  var ss = store("sessionStorage"), ls = store("localStorage");
  function readJSON(s, k, d) { if (!s) return d; try { var v = JSON.parse(s.getItem(k)); return v == null ? d : v; } catch (e) { return d; } }
  function writeJSON(s, k, v) { if (!s) return; try { s.setItem(k, JSON.stringify(v)); } catch (e) { /* quota: ignore */ } }

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  /* Safe rich text: **bold**, *italic*, new lines, "• " bullets. Never innerHTML. */
  function renderRich(text) {
    var frag = document.createDocumentFragment(), list = null;
    String(text).split("\n").forEach(function (line) {
      if (/^\s*[•\-]\s+/.test(line)) {
        if (!list) { list = el("ul", "chat__list"); frag.appendChild(list); }
        var li = el("li"); inline(li, line.replace(/^\s*[•\-]\s+/, "")); list.appendChild(li);
        return;
      }
      list = null;
      if (!line.trim()) return;
      var p = el("p"); inline(p, line); frag.appendChild(p);
    });
    return frag;
  }
  function inline(node, s) {
    var re = /\*\*(.+?)\*\*|\*(.+?)\*/g, last = 0, m;
    while ((m = re.exec(s))) {
      if (m.index > last) node.appendChild(document.createTextNode(s.slice(last, m.index)));
      node.appendChild(el(m[1] != null ? "strong" : "em", null, m[1] != null ? m[1] : m[2]));
      last = re.lastIndex;
    }
    if (last < s.length) node.appendChild(document.createTextNode(s.slice(last)));
  }

  function init() {
    var launcher = document.querySelector(".ask");
    var kb = window.INOVEYS_KB;
    if (!launcher) return;
    if (!kb || !kb.entries || !kb.entries.length) return; // keep the plain contact link as fallback

    var engine;
    try { engine = createEngine(kb); } catch (e) { return; }
    var C = kb.contact || {};
    var pageKey = (document.body.className.match(/page--([a-z-]+)/) || [])[1] || (document.body.classList.contains("home") ? "home" : "");

    /* ---------- build panel ---------- */
    var panel = el("section", "chat");
    panel.id = "inoveys-chat";
    panel.setAttribute("role", "dialog");
    panel.setAttribute("aria-label", "Inoveys assistant");
    panel.hidden = true;

    var head = el("header", "chat__head");
    var mark = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    mark.setAttribute("viewBox", "0 0 60 60"); mark.setAttribute("class", "chat__mark"); mark.setAttribute("aria-hidden", "true");
    [[4, 4], [32, 4], [4, 32]].forEach(function (p) {
      var r = document.createElementNS("http://www.w3.org/2000/svg", "rect");
      r.setAttribute("x", p[0]); r.setAttribute("y", p[1]); r.setAttribute("width", 24); r.setAttribute("height", 24); r.setAttribute("rx", 5);
      mark.appendChild(r);
    });
    var lime = document.createElementNS("http://www.w3.org/2000/svg", "rect");
    lime.setAttribute("x", 32); lime.setAttribute("y", 32); lime.setAttribute("width", 24); lime.setAttribute("height", 24); lime.setAttribute("rx", 5); lime.setAttribute("class", "chat__mark-lime");
    mark.appendChild(lime);
    var who = el("div", "chat__who");
    who.appendChild(el("strong", null, "Inoveys assistant"));
    var status = el("span", "chat__status", "Instant answers · replies in seconds");
    who.appendChild(status);
    var btnReset = el("button", "chat__icon-btn"); btnReset.type = "button"; btnReset.setAttribute("aria-label", "Start a new chat"); btnReset.title = "Start a new chat";
    btnReset.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12a9 9 0 1 0 3-6.7L3 8M3 3v5h5"/></svg>';
    var btnClose = el("button", "chat__icon-btn"); btnClose.type = "button"; btnClose.setAttribute("aria-label", "Close chat"); btnClose.title = "Close";
    btnClose.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>';
    head.appendChild(mark); head.appendChild(who); head.appendChild(btnReset); head.appendChild(btnClose);

    var log = el("div", "chat__log");
    log.setAttribute("role", "log"); log.setAttribute("aria-live", "polite"); log.setAttribute("data-lenis-prevent", "");
    log.tabIndex = 0;

    var form = el("form", "chat__form");
    form.setAttribute("autocomplete", "off");
    var input = el("textarea", "chat__input");
    input.rows = 1; input.maxLength = LIMITS.maxLen; input.placeholder = "Ask about services, pricing, timelines…";
    input.setAttribute("aria-label", "Type your question");
    var count = el("span", "chat__count"); count.hidden = true;
    var send = el("button", "chat__send"); send.type = "submit"; send.setAttribute("aria-label", "Send");
    send.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
    form.appendChild(input); form.appendChild(count); form.appendChild(send);

    var note = el("p", "chat__note");
    note.appendChild(document.createTextNode("Answers come from Inoveys' published information. Need a person? "));
    var noteLink = el("a", null, "Contact Ayesha"); noteLink.href = siteHref(C.page || "contact.html");
    note.appendChild(noteLink);

    panel.appendChild(head); panel.appendChild(log); panel.appendChild(form); panel.appendChild(note);
    document.body.appendChild(panel);

    /* ---------- launcher becomes a toggle (link stays as no-JS fallback) ---------- */
    launcher.setAttribute("role", "button");
    launcher.setAttribute("aria-controls", "inoveys-chat");
    launcher.setAttribute("aria-expanded", "false");
    launcher.classList.add("is-chat");
    setTimeout(function () { launcher.classList.add("is-visible", "is-pinned"); }, reduce ? 0 : 1200);
    var askLabel = launcher.querySelector(".ask__label");

    /* ---------- state ---------- */
    var saved = readJSON(ss, STORE_KEY, null);
    var history = (saved && saved.v === kb.version && Array.isArray(saved.messages)) ? saved.messages : [];
    var misses = 0, busy = false, lastUser = { t: 0, text: "" }, isOpen = false, lastFocus = null;

    function persist() {
      if (history.length > LIMITS.historyMax) history = history.slice(-LIMITS.historyMax);
      writeJSON(ss, STORE_KEY, { v: kb.version, messages: history });
    }

    /* ---------- rendering ---------- */
    function scrollEnd() { log.scrollTop = log.scrollHeight; }

    function linkNode(l) {
      var a = el("a", "chat__link", l[0]);
      a.href = siteHref(l[1]);
      if (/^https?:/i.test(l[1])) { a.target = "_blank"; a.rel = "noopener"; }
      return a;
    }

    function drawMessage(m) {
      var row = el("div", "chat__msg chat__msg--" + m.role);
      var bubble = el("div", "chat__bubble");
      if (m.role === "bot") bubble.appendChild(renderRich(m.text)); else bubble.textContent = m.text;
      row.appendChild(bubble);
      if (m.links && m.links.length) {
        var links = el("div", "chat__links");
        m.links.forEach(function (l) { links.appendChild(linkNode(l)); });
        row.appendChild(links);
      }
      log.appendChild(row);
      return row;
    }

    function drawChips(list) {
      clearChips();
      if (!list || !list.length) return;
      var wrap = el("div", "chat__chips");
      wrap.setAttribute("aria-label", "Suggested questions");
      list.forEach(function (c) {
        var b = el("button", "chat__chip", c.label);
        b.type = "button";
        b.addEventListener("click", function () { if (!busy) handle(c.label, c.id); });
        wrap.appendChild(b);
      });
      log.appendChild(wrap);
      scrollEnd();
    }
    function clearChips() { var old = log.querySelectorAll(".chat__chips"); for (var i = 0; i < old.length; i++) old[i].remove(); }

    function chipsFor(ids) {
      var out = [];
      (ids || []).forEach(function (id) {
        if (id === "@help") out.push({ label: "I need help", id: "@help" });
        else if (id === "@contact") out.push({ label: "Talk to a human", id: "contact" });
        else if (engine.byId[id]) out.push({ label: engine.byId[id].chip || engine.byId[id].q[0], id: id });
      });
      return out;
    }
    function starterIds() { var s = kb.starters || {}; return s[pageKey] || s._default || []; }

    function addMessage(m, animate) {
      history.push(m); persist();
      var row = drawMessage(m);
      if (animate && !reduce) row.classList.add("is-new");
      scrollEnd();
    }

    function typing(ms, then) {
      busy = true; setBusy(true);
      var t = el("div", "chat__msg chat__msg--bot chat__typing");
      t.setAttribute("aria-label", "Assistant is typing");
      t.innerHTML = '<div class="chat__bubble"><i></i><i></i><i></i></div>';
      log.appendChild(t); scrollEnd();
      setTimeout(function () {
        t.remove(); busy = false; setBusy(false);
        try { then(); } catch (e) { safeFallback(); }
      }, reduce ? 120 : ms);
    }
    function setBusy(on) { send.disabled = on; status.textContent = on ? "Typing…" : "Instant answers · replies in seconds"; }

    function bot(text, links, chips) {
      addMessage({ role: "bot", text: text, links: links || [] }, true);
      drawChips(chips);
    }

    function contactLinks(question) {
      var body = "Hi Ayesha,\n\nI asked the website assistant:\n\"" + (question || "").slice(0, 300) + "\"\n\nCould you help?\n";
      return [
        ["Book a 30-min call", C.calendly || "contact.html"],
        ["Email Ayesha", "mailto:" + (C.email || "") + "?subject=" + encodeURIComponent("Question from the website chat") + "&body=" + encodeURIComponent(body)],
        ["Contact page", C.page || "contact.html"]
      ];
    }

    function safeFallback() {
      bot("Sorry, something went wrong on my side. You can still reach Ayesha directly. She replies to every message herself.", contactLinks(""), []);
    }

    function welcome() {
      bot("Hi! 👋 I'm the Inoveys assistant. Ask me about our **services, pricing, timelines, process** or how to reach the team. Pick a question below or type your own.", [], chipsFor(starterIds()));
    }

    function answerEntry(entry) {
      misses = 0;
      bot(entry.a, entry.links, []); // starter chips are shown only once, at the start
    }

    function reply(text, forcedId) {
      if (forcedId === "@help") {
        misses = 0;
        bot("Of course. What do you need help with?", [], (kb.helpMenu || []).map(function (h) { return { label: h[0], id: h[1] }; }));
        return;
      }
      if (forcedId && engine.byId[forcedId]) { answerEntry(engine.byId[forcedId]); return; }

      var r = respond(engine, kb, text, {});
      switch (r.kind) {
        case "greet":
          bot("Hello! 👋 How can I help you today? You can ask about our services, pricing, timelines or how we work.", [], []);
          break;
        case "thanks":
          bot("You're welcome! Anything else I can help with?", [], []);
          break;
        case "bye":
          bot("Thanks for stopping by! If you'd like to talk about your project, Ayesha replies to every message herself.", [["Book a 30-min call", C.calendly], ["Contact page", C.page]], []);
          break;
        case "ack":
          bot("Great. Is there anything else you'd like to know?", [], []);
          break;
        case "help":
          reply("", "@help");
          break;
        case "human":
          misses = 0;
          bot("Sure, you can talk to a real person. **Ayesha** reads and replies to every message herself:\n• Email: **" + C.email + "**\n• Phone / WhatsApp: **" + C.phone + "**", contactLinks(text).concat(C.whatsapp ? [["WhatsApp", C.whatsapp]] : []), []);
          break;
        case "bot":
          bot("I'm the **Inoveys assistant**, an automated helper that answers instantly from Inoveys' published information. For anything I can't answer, Ayesha (a real person) replies personally.", [], []);
          break;
        case "clarify":
          bot("Could you tell me a little more? For example: *\"How much does a mobile app cost?\"* or *\"Can you add AI to my product?\"*", [], []);
          break;
        case "answer":
          answerEntry(r.entry, r.related);
          break;
        case "suggest":
          misses = 0;
          var chips = chipsFor(r.ids);
          chips.push({ label: "None of these: talk to a human", id: "contact" });
          bot("I want to get this right. Did you mean one of these?", [], chips);
          break;
        default: // miss
          misses++;
          if (misses >= 2) {
            bot("I still don't have that in my information, so it's best to ask **Ayesha** directly. She can answer anything about your project, and she replies to every message herself.", contactLinks(text), []);
          } else {
            bot("Sorry, I don't have an answer for that yet. You can rephrase it, or contact us and Ayesha will answer personally.", contactLinks(text), []);
          }
      }
    }

    /* ---------- rate limiting ---------- */
    function rateCheck(now) {
      if (now - lastUser.t < LIMITS.minGapMs) return { ok: false, msg: "One moment, please. Send your next question in a second." };
      var stamps = readJSON(ls, RL_KEY, []).filter(function (t) { return now - t < LIMITS.hourly.ms; });
      var recent = stamps.filter(function (t) { return now - t < LIMITS.burst.ms; });
      if (recent.length >= LIMITS.burst.n) {
        var wait = Math.ceil((LIMITS.burst.ms - (now - recent[0])) / 1000);
        return { ok: false, msg: "You're sending messages a little too quickly. Please try again in about " + wait + " seconds.", wait: wait };
      }
      if (stamps.length >= LIMITS.hourly.n) {
        var mins = Math.ceil((LIMITS.hourly.ms - (now - stamps[0])) / 60000);
        return { ok: false, hard: true, msg: "You've reached the chat limit for now (try again in about " + mins + " min). For anything urgent, contact Ayesha directly." };
      }
      stamps.push(now); writeJSON(ls, RL_KEY, stamps);
      return { ok: true };
    }

    var lockTimer = null, lockedUntil = 0, noteRow = null, noteTimer = null;
    function lockInput(seconds) {
      lockedUntil = Date.now() + seconds * 1000;
      input.disabled = true; send.disabled = true;
      clearTimeout(lockTimer);
      lockTimer = setTimeout(function () { lockedUntil = 0; input.disabled = false; send.disabled = false; if (isOpen) input.focus(); }, seconds * 1000);
    }

    /* one notice at a time: a new one replaces the old one */
    function systemNote(text, links) {
      if (noteRow) noteRow.remove();
      clearTimeout(noteTimer);
      noteRow = el("div", "chat__note-wrap");
      noteRow.appendChild(el("div", "chat__system", text));
      if (links) { var l = el("div", "chat__links"); links.forEach(function (x) { l.appendChild(linkNode(x)); }); noteRow.appendChild(l); }
      log.appendChild(noteRow);
      scrollEnd();
      if (!links) noteTimer = setTimeout(function () { if (noteRow) { noteRow.remove(); noteRow = null; } }, 6000);
    }

    /* ---------- main handler ---------- */
    function handle(raw, forcedId) {
      if (busy) return;
      var text = String(raw || "").replace(/\s+/g, " ").trim().slice(0, LIMITS.maxLen);
      if (!text) return;
      var now = Date.now();
      if (now < lockedUntil) { systemNote("Please wait about " + Math.ceil((lockedUntil - now) / 1000) + " seconds before your next message."); return; }
      if (!forcedId && normalize(text) === normalize(lastUser.text) && now - lastUser.t < 4000) return; // double-send
      var rc = rateCheck(now);
      if (!rc.ok) {
        systemNote(rc.msg, rc.hard ? contactLinks(text) : null);
        if (rc.hard) lockInput(60); else if (rc.wait) lockInput(Math.min(rc.wait, 30));
        return;
      }
      lastUser = { t: now, text: text };
      clearChips();
      addMessage({ role: "user", text: text }, true);
      input.value = ""; autosize(); updateCount();
      var delay = 450 + Math.min(700, text.length * 8);
      typing(delay, function () { reply(text, forcedId); });
    }

    /* ---------- input behaviour ---------- */
    function autosize() { input.style.height = "auto"; input.style.height = Math.min(input.scrollHeight, 120) + "px"; }
    function updateCount() {
      var left = LIMITS.maxLen - input.value.length;
      count.hidden = left > 80;
      count.textContent = left;
      count.classList.toggle("is-low", left <= 20);
    }
    input.addEventListener("input", function () { autosize(); updateCount(); });
    input.addEventListener("keydown", function (e) {
      if (e.key === "Enter" && !e.shiftKey && !e.isComposing) { e.preventDefault(); handle(input.value); }
    });
    form.addEventListener("submit", function (e) { e.preventDefault(); handle(input.value); });

    /* ---------- open / close ---------- */
    function open() {
      if (isOpen) return;
      isOpen = true; lastFocus = document.activeElement;
      panel.hidden = false;
      requestAnimationFrame(function () { panel.classList.add("is-open"); });
      document.documentElement.classList.add("chat-open");
      launcher.setAttribute("aria-expanded", "true"); launcher.setAttribute("aria-label", "Close the Inoveys assistant");
      launcher.classList.add("is-open");
      if (askLabel) askLabel.textContent = "Close";
      if (!log.children.length) {
        if (history.length) { history.forEach(drawMessage); var lastBot = history[history.length - 1]; if (history.length === 1 && lastBot && lastBot.role === "bot") drawChips(chipsFor(starterIds())); }
        else welcome();
      }
      scrollEnd();
      setTimeout(function () { if (window.matchMedia("(hover: hover)").matches) input.focus(); }, 250);
    }
    function close() {
      if (!isOpen) return;
      isOpen = false;
      panel.classList.remove("is-open");
      document.documentElement.classList.remove("chat-open");
      launcher.setAttribute("aria-expanded", "false"); launcher.setAttribute("aria-label", "Ask Inoveys");
      launcher.classList.remove("is-open");
      if (askLabel) askLabel.textContent = "Ask Inoveys";
      setTimeout(function () { if (!isOpen) panel.hidden = true; }, reduce ? 0 : 260);
      if (lastFocus && lastFocus.focus) lastFocus.focus();
    }

    launcher.addEventListener("click", function (e) { e.preventDefault(); isOpen ? close() : open(); });
    launcher.addEventListener("keydown", function (e) { if (e.key === " ") { e.preventDefault(); isOpen ? close() : open(); } });
    btnClose.addEventListener("click", close);
    btnReset.addEventListener("click", function () {
      history = []; persist(); misses = 0; log.textContent = ""; welcome(); input.focus();
    });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && isOpen) close(); });

    /* Any link on the page with data-open-chat opens the assistant */
    document.addEventListener("click", function (e) {
      var t = e.target.closest && e.target.closest("[data-open-chat]");
      if (t) { e.preventDefault(); open(); }
    });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})(typeof window !== "undefined" ? window : globalThis);
