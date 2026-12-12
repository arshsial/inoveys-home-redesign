
(function () {
  "use strict";

  var html = document.documentElement;
  var body = document.body;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var finePointer = window.matchMedia("(pointer: fine)").matches;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  if (typeof window.gsap === "undefined") {
    html.classList.add("is-ready");
    return;
  }
  gsap.registerPlugin(ScrollTrigger, SplitText);
  gsap.defaults({ ease: "expo.out" });

  /* ---------- Smooth scroll ---------- */
  var lenis = null;
  if (!reduce && typeof window.Lenis !== "undefined") {
    lenis = new Lenis({ lerp: 0.085, smoothWheel: true, wheelMultiplier: 1 });
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add(function (t) { lenis.raf(t * 1000); });
    gsap.ticker.lagSmoothing(0);
    lenis.stop();
  }

  /* ---------- Hero video: respect reduced motion, pause when off-screen ---------- */
  var heroVideo = $(".hero__video-el");
  if (heroVideo) {
    if (reduce) {
      heroVideo.removeAttribute("autoplay");
      heroVideo.pause();
    } else if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (en) {
        if (en[0].isIntersecting) { var p = heroVideo.play(); if (p && p.catch) p.catch(function () {}); }
        else heroVideo.pause();
      }).observe(heroVideo);
    }
  }

  /* ---------- Small DOM prep ---------- */
  $$(".nav__link > span").forEach(function (s) {
    s.innerHTML = '<span class="roll">' + s.textContent + "</span>";
  });

  /* ---------- Header, progress, theme ---------- */
  var header = $("[data-header]");
  var themed = $$("[data-theme]");
  var progress = $(".scroll-progress span");
  var ask = $(".ask");
  var ticking = false;
  var heroStage = $(".hero__stage");
  var isHome = body.classList.contains("home");
  // Every page keeps text still: no entrance animation, split-line, word-scrub or fade-up reveals on headings and copy.
  var calmText = true;
  var lastScrollY = window.scrollY;
  var scrollStopTimer = null;

  function setHeaderCompact(compact) {
    if (!isHome || !header) return;
    header.classList.toggle("is-compact", compact);
    if (compact) {
      $$("[data-dropdown].is-open", header).forEach(function (drop) {
        drop.classList.remove("is-open");
        var btn = $(".nav__drop-btn", drop);
        if (btn) btn.setAttribute("aria-expanded", "false");
      });
    }
  }

  function updateScrollUI() {
    var y = window.scrollY;
    header.classList.toggle("is-scrolled", y > 30);
    // Transparent over the hero on every page; solid white once the hero has scrolled past
    var stage = heroStage || document.querySelector(".hero__stage");
    header.classList.toggle("is-solid", stage ? stage.getBoundingClientRect().bottom <= 90 : y > 30);

    if (isHome) {
      var dy = y - lastScrollY;
      lastScrollY = y;
      clearTimeout(scrollStopTimer);
      if (y <= 30 || body.classList.contains("menu-open") || dy < -2) {
        setHeaderCompact(false);
      } else if (dy > 2) {
        setHeaderCompact(true);
        scrollStopTimer = setTimeout(function () { setHeaderCompact(false); }, 550);
      } else if (header.classList.contains("is-compact")) {
        scrollStopTimer = setTimeout(function () { setHeaderCompact(false); }, 550);
      }
    }

    var probe = 44, theme = "dark";
    for (var i = 0; i < themed.length; i++) {
      var r = themed[i].getBoundingClientRect();
      if (r.top <= probe && r.bottom > probe) theme = themed[i].getAttribute("data-theme");
    }
    header.setAttribute("data-theme-current", theme);

    var cursorTheme = "dark", mid = window.innerHeight / 2;
    for (var j = 0; j < themed.length; j++) {
      var rr = themed[j].getBoundingClientRect();
      if (rr.top <= mid && rr.bottom > mid) cursorTheme = themed[j].getAttribute("data-theme");
    }
    body.setAttribute("data-theme", cursorTheme);

    var max = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.transform = "scaleX(" + (max > 0 ? y / max : 0) + ")";
    if (ask) ask.classList.toggle("is-visible", y > window.innerHeight * 0.8);
    ticking = false;
  }
  window.addEventListener("scroll", function () {
    if (!ticking) { ticking = true; requestAnimationFrame(updateScrollUI); }
  }, { passive: true });
  updateScrollUI();

  /* ---------- Mobile menu ---------- */
  var toggle = $(".menu-toggle");
  function setMenu(open) {
    body.classList.toggle("menu-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    $(".mobile-menu").setAttribute("aria-hidden", String(!open));
    if (lenis) { open ? lenis.stop() : lenis.start(); }
  }
  toggle.addEventListener("click", function () { setMenu(!body.classList.contains("menu-open")); });
  window.addEventListener("keydown", function (e) { if (e.key === "Escape" && body.classList.contains("menu-open")) setMenu(false); });

  /* ---------- Anchor links ---------- */
  $$('a[href^="#"]').forEach(function (a) {
    a.addEventListener("click", function (e) {
      var id = a.getAttribute("href");
      if (id === "#") return;
      var target = id === "#top" ? 0 : $(id);
      if (target === null) return;
      e.preventDefault();
      if (body.classList.contains("menu-open")) setMenu(false);
      if (lenis) lenis.scrollTo(target, { duration: 1.6, easing: function (t) { return 1 - Math.pow(1 - t, 4); } });
      else if (target === 0) window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
      else target.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
    });
  });

  /* ---------- FAQ ---------- */
  $$(".faq__item").forEach(function (item) {
    var btn = $(".faq__q", item);
    btn.addEventListener("click", function () {
      var open = !item.classList.contains("is-open");
      $$(".faq__item.is-open").forEach(function (o) {
        if (o !== item) { o.classList.remove("is-open"); $(".faq__q", o).setAttribute("aria-expanded", "false"); }
      });
      item.classList.toggle("is-open", open);
      btn.setAttribute("aria-expanded", String(open));
      setTimeout(function () { ScrollTrigger.refresh(); }, 650);
    });
  });

  /* ---------- Inner-page helpers: copy buttons, FAQ counter, chip pickers, forms ---------- */
  $$("[data-copy]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var text = btn.getAttribute("data-copy");
      var label = $(".copy-label", btn);
      var prev = label ? label.textContent : "";
      var done = function () {
        btn.classList.add("is-copied");
        if (label) label.textContent = "Copied";
        setTimeout(function () { btn.classList.remove("is-copied"); if (label) label.textContent = prev; }, 1600);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done, done); else done();
    });
  });

  // FAQ page: "Question 03 of 10" follows whichever answer is open; faqs.html#q05 opens that answer
  var faqCounter = $("[data-faq-counter]");
  if (faqCounter) {
    var faqItems = $$(".faq__item");
    var syncCounter = function () {
      var i = faqItems.findIndex(function (it) { return it.classList.contains("is-open"); });
      faqCounter.textContent = "Question " + String(Math.max(i, 0) + 1).padStart(2, "0") + " of " + String(faqItems.length).padStart(2, "0");
    };
    faqItems.forEach(function (it) { $(".faq__q", it).addEventListener("click", function () { setTimeout(syncCounter, 0); }); });
    var hashItem = location.hash ? document.getElementById(location.hash.slice(1)) : null;
    if (hashItem && hashItem.classList.contains("faq__item")) {
      faqItems.forEach(function (it) {
        it.classList.toggle("is-open", it === hashItem);
        $(".faq__q", it).setAttribute("aria-expanded", String(it === hashItem));
      });
    }
    syncCounter();
  }

  // FAQ page: highlight the topic whose group is on screen
  var faqTopics = $$(".faq-topics a");
  if (faqTopics.length && "IntersectionObserver" in window) {
    var topicIo = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        faqTopics.forEach(function (a) { a.classList.toggle("is-active", a.getAttribute("href") === "#" + en.target.id); });
      });
    }, { rootMargin: "-30% 0px -60% 0px" });
    $$(".faq-group").forEach(function (g) { topicIo.observe(g); });
  }

  // Services: process timeline fills as you scroll, lighting each phase
  var tl = $("[data-tl]");
  if (tl) {
    var tlSteps = $$(".tl__step", tl);
    var setTl = function (p) {
      tl.style.setProperty("--p", p.toFixed(3));
      tlSteps.forEach(function (s, i) { s.classList.toggle("is-on", p >= (i / tlSteps.length) - 0.001); });
    };
    if (reduce) setTl(1);
    else ScrollTrigger.create({ trigger: tl, start: "top 80%", end: "bottom 45%", onUpdate: function (self) { setTl(self.progress); }, onLeave: function () { setTl(1); } });
  }

  // Tap/click toggles a reveal (e.g. the logo-mark explainer on Who We Are)
  $$("[data-tap-on]").forEach(function (el) {
    el.addEventListener("click", function () { el.classList.toggle("is-on"); });
    el.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); el.classList.toggle("is-on"); } });
  });

  // Contact: ?path=build-my-product preselects the engagement-model chip
  var pathParam = new URLSearchParams(location.search).get("path");
  if (pathParam) {
    $$('input[name="path"]').forEach(function (inp) { if (inp.value === pathParam) inp.checked = true; });
  }

  // Forms without a backend yet: open the visitor's mail app with everything filled in
  $$("form[data-mailto]").forEach(function (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!form.reportValidity()) return;
      var lines = [];
      $$("[name]", form).forEach(function (fld) {
        if ((fld.type === "radio" || fld.type === "checkbox") && !fld.checked) return;
        if (!fld.value) return;
        lines.push((fld.getAttribute("data-label") || fld.name) + ": " + fld.value);
      });
      var subject = form.getAttribute("data-subject") || "New message from inoveys.com";
      location.href = "mailto:" + form.getAttribute("data-mailto") + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(lines.join("\n\n"));
      var ok = $(".form__sent", form);
      if (ok) ok.hidden = false;
    });
  });

  /* ---------- Header dropdown (Resources) — hover on desktop, click/tap + keyboard everywhere ---------- */
  $$("[data-dropdown]").forEach(function (drop) {
    var btn = $(".nav__drop-btn", drop);
    var setOpen = function (open) { drop.classList.toggle("is-open", open); btn.setAttribute("aria-expanded", String(open)); };
    var canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    btn.addEventListener("click", function (e) {
      e.stopPropagation();
      // A link trigger (Services) navigates on click with a mouse; on touch the first tap opens the menu.
      if (btn.tagName === "A") {
        if (canHover || drop.classList.contains("is-open")) return;
        e.preventDefault(); setOpen(true); return;
      }
      setOpen(!drop.classList.contains("is-open"));
    });
    btn.addEventListener("keydown", function (e) {
      if (btn.tagName === "A" && (e.key === "ArrowDown" || e.key === " ")) { e.preventDefault(); setOpen(true); var first = $(".nav__menu a", drop); if (first) first.focus(); }
    });
    drop.addEventListener("mouseenter", function () { btn.setAttribute("aria-expanded", "true"); });
    drop.addEventListener("mouseleave", function () { setOpen(false); });
    drop.addEventListener("keydown", function (e) { if (e.key === "Escape") { setOpen(false); btn.focus(); } });
    drop.addEventListener("focusout", function (e) { if (!drop.contains(e.relatedTarget)) setOpen(false); });
    document.addEventListener("click", function (e) { if (!drop.contains(e.target)) setOpen(false); });
  });

  /* ---------- Capabilities tabs (What we build) ---------- */
  var capTabs = $$(".cap-tab");
  function selectCap(tab, focus) {
    capTabs.forEach(function (t) {
      var on = t === tab;
      t.classList.toggle("is-active", on);
      t.setAttribute("aria-selected", String(on));
      t.tabIndex = on ? 0 : -1;
      var panel = document.getElementById(t.getAttribute("aria-controls"));
      panel.hidden = !on;
      panel.classList.toggle("is-active", on);
    });
    if (focus) tab.focus();
    // keep the active pill visible in the horizontal (mobile) tab row
    var row = tab.parentElement;
    if (row.scrollWidth > row.clientWidth) {
      row.scrollTo({ left: tab.offsetLeft - row.clientWidth / 2 + tab.offsetWidth / 2, behavior: reduce ? "auto" : "smooth" });
    }
  }
  capTabs.forEach(function (tab, i) {
    tab.addEventListener("click", function () { if (!tab.classList.contains("is-active")) selectCap(tab); });
    tab.addEventListener("keydown", function (e) {
      var n = capTabs.length, j = null;
      if (e.key === "ArrowDown" || e.key === "ArrowRight") j = (i + 1) % n;
      else if (e.key === "ArrowUp" || e.key === "ArrowLeft") j = (i - 1 + n) % n;
      else if (e.key === "Home") j = 0;
      else if (e.key === "End") j = n - 1;
      if (j !== null) { e.preventDefault(); selectCap(capTabs[j], true); }
    });
  });

  /* ---------- Technologies tabs ---------- */
  var stackTabs = $$(".stack-tab");
  function selectStack(tab, focus) {
    stackTabs.forEach(function (t) {
      var on = t === tab;
      t.classList.toggle("is-active", on);
      t.setAttribute("aria-selected", String(on));
      t.tabIndex = on ? 0 : -1;
      var panel = document.getElementById(t.getAttribute("aria-controls"));
      panel.hidden = !on;
      panel.classList.toggle("is-active", on);
    });
    if (focus) tab.focus();
    var row = tab.parentElement;
    if (row.scrollWidth > row.clientWidth) {
      row.scrollTo({ left: tab.offsetLeft - row.clientWidth / 2 + tab.offsetWidth / 2, behavior: reduce ? "auto" : "smooth" });
    }
  }
  stackTabs.forEach(function (tab, i) {
    tab.addEventListener("click", function () { if (!tab.classList.contains("is-active")) selectStack(tab); });
    tab.addEventListener("keydown", function (e) {
      var n = stackTabs.length, j = null;
      if (e.key === "ArrowRight" || e.key === "ArrowDown") j = (i + 1) % n;
      else if (e.key === "ArrowLeft" || e.key === "ArrowUp") j = (i - 1 + n) % n;
      else if (e.key === "Home") j = 0;
      else if (e.key === "End") j = n - 1;
      if (j !== null) { e.preventDefault(); selectStack(stackTabs[j], true); }
    });
  });

  /* ---------- Marquees (scroll-velocity aware) ---------- */
  function initMarquees() {
    $$("[data-marquee]").forEach(function (m) {
      var track = $(".marquee__track", m);
      var group = $(".marquee__group", m);
      var base = parseFloat(m.getAttribute("data-marquee-speed") || "0.5");
      var w = group.offsetWidth;
      var x = base < 0 ? -w : 0;
      var boost = 0;
      var visible = true;
      var hoverK = 1, hoverTarget = 1;
      function measure() { w = group.offsetWidth; }
      window.addEventListener("resize", measure);
      // logo images change the group width once they load
      Array.prototype.forEach.call(group.querySelectorAll("img"), function (im) { if (!im.complete) im.addEventListener("load", measure); });
      window.addEventListener("load", measure);
      // slow to a stop while hovered so a logo can be inspected
      m.addEventListener("mouseenter", function () { hoverTarget = 0; });
      m.addEventListener("mouseleave", function () { hoverTarget = 1; });
      if ("IntersectionObserver" in window) {
        new IntersectionObserver(function (en) { visible = en[0].isIntersecting; }).observe(m);
      }
      if (reduce) return;
      gsap.ticker.add(function (time, dt) {
        if (!visible || !w) return;
        var v = lenis ? Math.abs(lenis.velocity) : 0;
        boost += (Math.min(v, 60) * 0.18 - boost) * 0.08;
        hoverK += (hoverTarget - hoverK) * 0.08;
        x -= base * (1 + boost) * hoverK * (dt / 16.67);
        if (x <= -w) x += w;
        if (x > 0) x -= w;
        track.style.transform = "translate3d(" + x.toFixed(2) + "px,0,0)";
      });
    });
  }

  /* ---------- Pointer effects ---------- */
  function initPointer() {
    if (!finePointer || reduce) return;

    var c = $(".cursor");
    var xTo = gsap.quickTo(c, "x", { duration: 0.35, ease: "power3" });
    var yTo = gsap.quickTo(c, "y", { duration: 0.35, ease: "power3" });
    // Read the background actually under the pointer so the square never blends in
    // (dark on lime surfaces, outlined on very light ones, plain lime on dark).
    var bgCache = new WeakMap();
    function surfaceUnder(x, y) {
      var el = document.elementFromPoint(x, y);
      while (el && el !== document.documentElement) {
        var tone = bgCache.get(el);
        if (tone === undefined) {
          tone = null;
          var m = getComputedStyle(el).backgroundColor.match(/[\d.]+/g);
          if (m && (m[3] === undefined || +m[3] > 0.5)) {
            var r = +m[0], g = +m[1], b = +m[2];
            var lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
            tone = (g > 200 && r > 150 && b < 120) ? "lime" : lum > 0.7 ? "light" : "dark";
          }
          bgCache.set(el, tone);
        }
        if (tone) return tone;
        el = el.parentElement;
      }
      return "dark";
    }
    var px = 0, py = 0, toneQueued = false;
    function updateTone() {
      toneQueued = false;
      var t = surfaceUnder(px, py);
      c.classList.toggle("on-lime", t === "lime");
      c.classList.toggle("on-light", t === "light");
    }
    window.addEventListener("mousemove", function (e) {
      xTo(e.clientX); yTo(e.clientY); c.classList.add("is-active");
      px = e.clientX; py = e.clientY;
      if (!toneQueued) { toneQueued = true; requestAnimationFrame(updateTone); }
    }, { passive: true });
    window.addEventListener("scroll", function () { if (!toneQueued) { toneQueued = true; requestAnimationFrame(updateTone); } }, { passive: true });
    document.addEventListener("mouseleave", function () { c.classList.remove("is-active"); });

    $$(".magnetic").forEach(function (el) {
      var mx = gsap.quickTo(el, "x", { duration: 0.6, ease: "power3" });
      var my = gsap.quickTo(el, "y", { duration: 0.6, ease: "power3" });
      el.addEventListener("mousemove", function (e) {
        var r = el.getBoundingClientRect();
        mx((e.clientX - r.left - r.width / 2) * 0.22);
        my((e.clientY - r.top - r.height / 2) * 0.32);
      });
      el.addEventListener("mouseleave", function () { mx(0); my(0); });
    });

    $$(".spotlight").forEach(function (el) {
      el.addEventListener("mousemove", function (e) {
        var r = el.getBoundingClientRect();
        el.style.setProperty("--mx", e.clientX - r.left + "px");
        el.style.setProperty("--my", e.clientY - r.top + "px");
      });
    });

    var hero = $(".hero"), glow = $(".hero__glow");
    if (hero && glow) hero.addEventListener("mousemove", function (e) {
      var r = hero.getBoundingClientRect();
      glow.style.setProperty("--gx", e.clientX - r.left + "px");
      glow.style.setProperty("--gy", e.clientY - r.top + "px");
    });
  }

  /* ---------- Bridge: draw it on scroll, then open the two-way traffic ---------- */
  function initBridge() {
    var bridge = $(".bridge");
    if (!bridge) return;
    var stage = $(".bridge__stage", bridge);
    var setConnected = function (on) { bridge.classList.toggle("is-connected", on); };

    if (reduce) { setConnected(true); return; }

    var mm = gsap.matchMedia();
    mm.add({ desktop: "(min-width: 961px) and (min-height: 720px)", other: "(max-width: 960px), (max-height: 719px)" }, function (ctx) {
      var pin = ctx.conditions.desktop;
      var tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: stage,
          start: pin ? "top 100px" : "top 80%", // clear the floating header while pinned
          // the extra length is a "hold": the finished, live bridge stays pinned on screen for a while
          end: pin ? "+=200%" : "bottom 45%",
          pin: pin, scrub: pin ? 0.8 : 0.5, anticipatePin: 1,
          onUpdate: function () { setConnected(tl.time() >= tl.labels.built - 0.01); },
          onLeaveBack: function () { setConnected(false); }
        }
      });

      tl.fromTo(".b-bank", { opacity: 0 }, { opacity: 1, duration: 0.4 }, 0)
        .fromTo(".b-pier", { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.5, stagger: 0.1 }, 0.1)
        .fromTo(".b-tower", { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1, stagger: 0.15 }, 0.2)
        .fromTo(".b-cap", { scale: 0, transformOrigin: "50% 50%" }, { scale: 1, duration: 0.3, stagger: 0.15 }, 1.1)
        .fromTo(".bridge__end--us", { opacity: 0.25, x: -24 }, { opacity: 1, x: 0, duration: 0.5 }, 0.3)
        .fromTo(".bridge__end--you", { opacity: 0.25, x: 24 }, { opacity: 1, x: 0, duration: 0.5 }, 0.45)
        // the two halves of the deck reach for each other…
        .fromTo(".b-deck-half", { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.4 }, 1.2)
        .fromTo(".b-cable", { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.3 }, 1.4)
        .fromTo(".b-hangers", { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.1 }, 1.8)
        .fromTo(".b-truss", { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.1 }, 2.0)
        // …and the stages light up across the deck
        .fromTo(".b-ms", { scale: 0, transformOrigin: "50% 50%" }, { scale: 1, duration: 0.3, stagger: 0.18, ease: "back.out(2)" }, 2.5)
        .fromTo(".bridge__stops li", { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.3, stagger: 0.18 }, 2.5)
        .addLabel("built")
        // hold: nothing animates, the connection stays live and pinned (≈ 40% of the pinned scroll)
        .to({}, { duration: pin ? 2.4 : 0.4 });

      return function () { setConnected(false); };
    });
  }

  /* ---------- Intro (preloader + hero) ---------- */
  function intro() {
    var pre = $(".preloader");
    var tl = gsap.timeline();
    var count = $(".preloader__count");
    var counter = { v: 0 };

    // Home and Services load still: header and hero text are simply there, no entrance animation.
    if (calmText) {
      if (pre) pre.style.display = "none";
      gsap.set(".hero__scribble path", { strokeDashoffset: 0 });
      html.classList.add("is-ready");
      if (lenis) lenis.start();
      return;
    }

    if (pre && !reduce) {
      tl.to(".pm", { scale: 1, duration: 0.7, ease: "back.out(2.2)", stagger: 0.08 })
        .to(".preloader__bar span", { scaleX: 1, duration: 1.1, ease: "power2.inOut" }, 0)
        .to(counter, {
          v: 100, duration: 1.1, ease: "power2.inOut",
          onUpdate: function () { count.textContent = String(Math.round(counter.v)).padStart(3, "0"); }
        }, 0)
        .to(".pm--lime", { rotate: 90, duration: 0.6, ease: "power3.inOut" }, "-=0.25")
        .to(pre, { clipPath: "inset(0% 0% 100% 0%)", duration: 1.05, ease: "expo.inOut" })
        .set(pre, { display: "none" });
    } else if (pre) {
      pre.style.display = "none";
    }

    if (reduce) {
      gsap.set(".hero__scribble path", { strokeDashoffset: 0 });
      html.classList.add("is-ready");
      return;
    }

    if (!$(".hero")) {
      // Inner pages: no preloader, just bring the header and page hero in
      tl.from(".header__inner", { y: -40, opacity: 0, duration: 1.1 })
        .from("[data-hero-fade]", { y: 28, opacity: 0, duration: 1.1, stagger: 0.08 }, "-=0.8")
        .add(function () { html.classList.add("is-ready"); if (lenis) lenis.start(); }, 0.2);
      return;
    }
    tl.from(".header__inner", { y: -40, opacity: 0, duration: 1.1 }, "-=0.45")
      .from(".hero__title .line__inner", { yPercent: 112, rotate: 2.5, duration: 1.5, stagger: 0.12 }, "<")
      .to(".hero__scribble path", { strokeDashoffset: 0, duration: 1.1, ease: "power3.inOut" }, "-=0.85")
      .from("[data-hero-fade]", { y: 28, opacity: 0, duration: 1.1, stagger: 0.07 }, "-=1.25")
      .add(function () {
        html.classList.add("is-ready");
        if (lenis) lenis.start();
      }, 1.6);
  }

  /* ---------- Scroll animations ---------- */
  function initScroll() {
    if (reduce) return;

    if (!isHome) {
      // Split headings — masked line reveal
      if (!calmText) $$("[data-split]").forEach(function (el) {
        SplitText.create(el, {
          type: "lines", mask: "lines", linesClass: "split-line", autoSplit: true,
          onSplit: function (self) {
            return gsap.from(self.lines, {
              yPercent: 115, duration: 1.25, stagger: 0.09,
              scrollTrigger: { trigger: el, start: "top 87%", once: true }
            });
          }
        });
      });

      // Word-by-word scrub
      if (!calmText) $$("[data-scrub-words]").forEach(function (el) {
        SplitText.create(el, {
          type: "words", autoSplit: true,
          onSplit: function (self) {
            return gsap.fromTo(self.words, { opacity: 0.14 }, {
              opacity: 1, ease: "none", stagger: 0.1,
              scrollTrigger: { trigger: el, start: "top 82%", end: "bottom 52%", scrub: true }
            });
          }
        });
      });
      var hl = $(".statement .hl");
      if (hl) {
        gsap.fromTo(hl, { "--hl": 0 }, {
          "--hl": 1, ease: "none",
          scrollTrigger: { trigger: ".statement", start: "top 65%", end: "bottom 50%", scrub: true }
        });
      }

      // Generic reveals
      if (!calmText) gsap.set("[data-reveal]", { y: 44, opacity: 0 });
      if (!calmText) ScrollTrigger.batch("[data-reveal]", {
        start: "top 90%", once: true,
        onEnter: function (batch) { gsap.to(batch, { y: 0, opacity: 1, duration: 1.15, stagger: 0.08, overwrite: true }); }
      });

      // Reveal industries independently so jumping here doesn't queue every earlier reveal.
      if (!calmText) $$("[data-industry-reveal]").forEach(function (el) {
        gsap.from(el, {
          y: 24, opacity: 0, duration: 0.85,
          scrollTrigger: { trigger: el, start: "top 92%", once: true }
        });
      });

      // Inner pages: the page-hero image drifts slower than the page
      $$(".page-hero__img").forEach(function (img) {
        gsap.fromTo(img, { yPercent: 0, scale: 1.08 }, {
          yPercent: 12, scale: 1.08, ease: "none",
          scrollTrigger: { trigger: img.closest(".page-hero"), start: "top top", end: "bottom top", scrub: true }
        });
      });
    } else {
      gsap.set(".statement .hl", { "--hl": 1 });
    }

    if ($(".hero") && !isHome) {
    // Hero — title drifts away, media expands to full bleed
    gsap.fromTo(".hero__video-el", { scale: 1 }, {
      scale: 1.12, yPercent: 8, ease: "none",
      scrollTrigger: { trigger: ".hero__stage", start: "top top", end: "bottom top", scrub: true }
    });
    gsap.to(".hero__top", {
      yPercent: -10, opacity: 0.25, ease: "none",
      scrollTrigger: { trigger: ".hero", start: "top top", end: "+=700", scrub: true }
    });
    gsap.fromTo(".hero-media__frame",
      { clipPath: "inset(0% 4% 0% 4% round 28px)" },
      { clipPath: "inset(0% 0% 0% 0% round 0px)", ease: "none",
        scrollTrigger: { trigger: ".hero-media", start: "top 85%", end: "top 12%", scrub: true } });
    gsap.fromTo(".hero-media__img", { scale: 1.2 }, {
      scale: 1, ease: "none",
      scrollTrigger: { trigger: ".hero-media", start: "top bottom", end: "bottom top", scrub: true }
    });
    $$("[data-speed]").forEach(function (el) {
      var sp = parseFloat(el.getAttribute("data-speed"));
      gsap.fromTo(el, { y: 60 * sp }, {
        y: -110 * sp, ease: "none",
        scrollTrigger: { trigger: ".hero-media", start: "top bottom", end: "bottom top", scrub: true }
      });
    });

    gsap.to(".hero__badge-core svg", {
      rotate: 450, ease: "none",
      scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true }
    });

    }

    // Problem — stacking cards
    if (!isHome) {
      var cards = $$(".stack-card");
      cards.forEach(function (card, i) {
        var next = cards[i + 1];
        if (!next) return;
        gsap.to(card, {
          scale: 0.93, ease: "none",
          scrollTrigger: { trigger: next, start: "top 90%", end: "top 35%", scrub: true }
        });
      });
    }

    // Pillars
    $$(".decide").forEach(function (d) {
      if (isHome) d.classList.add("is-on");
      else ScrollTrigger.create({ trigger: d, start: "top 70%", once: true, onEnter: function () { setTimeout(function () { d.classList.add("is-on"); }, 500); } });
    });
    if ($(".pillar__qs") && !isHome) gsap.from(".pillar__qs li", {
      x: -20, opacity: 0, duration: 0.9, stagger: 0.07,
      scrollTrigger: { trigger: ".pillar__qs", start: "top 85%", once: true }
    });

    // Process — vertical scrolling advances the cards on desktop and mobile.
    var mm = gsap.matchMedia();
    mm.add({ desktop: "(min-width: 961px)", mobile: "(max-width: 960px)" }, function (context) {
      var mobile = context.conditions.mobile;
      var process = $(".process"), pin = $(".process__pin");
      var track = $(".process__track"), vp = $(".process__viewport");
      if (!process || !pin || !track || !vp) return;
      process.classList.add("process--scroll-driven");
      vp.scrollLeft = 0;
      var dist = function () {
        var pad = parseFloat(getComputedStyle(vp).paddingLeft) || 0;
        return Math.max(0, track.scrollWidth - (vp.clientWidth - pad));
      };
      // Let the heading pass above short screens before pinning the full cards.
      var start = function () {
        var offset = mobile ? Math.max(0, pin.offsetHeight - window.innerHeight) : 0;
        return offset ? "top -=" + offset : "top top";
      };
      var tween = gsap.to(track, {
        x: function () { return -dist(); }, ease: "none",
        scrollTrigger: {
          trigger: pin, start: start, end: function () { return "+=" + dist(); },
          pin: true, scrub: mobile ? 0.35 : 1, invalidateOnRefresh: true, anticipatePin: 1
        }
      });
      gsap.to(".process__progress span", {
        scaleX: 1, ease: "none",
        scrollTrigger: { trigger: pin, start: start, end: function () { return "+=" + dist(); }, scrub: true, invalidateOnRefresh: true }
      });
      if (!isHome) {
        $$(".step").forEach(function (step, i) {
          if (i < (mobile ? 1 : 2)) return;
          gsap.from(step, {
            opacity: 0.2, scale: 0.9, rotate: 2, ease: "none",
            scrollTrigger: { trigger: step, containerAnimation: tween, start: "left 100%", end: "left 65%", scrub: true }
          });
        });
      }
      return function () { process.classList.remove("process--scroll-driven"); };
    });

    // Outcomes — counters + ring
    $$("[data-count]").forEach(function (el) {
      var end = parseFloat(el.getAttribute("data-count"));
      var from = parseFloat(el.getAttribute("data-from") || "0");
      var pre = el.getAttribute("data-prefix") || "";
      var suf = el.getAttribute("data-suffix") || "";
      var fmt = function (v) { return pre + Math.round(v).toLocaleString("en-US") + suf; };
      el.textContent = fmt(from);
      ScrollTrigger.create({
        trigger: el, start: "top 90%", once: true,
        onEnter: function () {
          var o = { v: from };
          gsap.to(o, { v: end, duration: 2.2, ease: "power3.out", onUpdate: function () { el.textContent = fmt(o.v); } });
        }
      });
    });
    if ($(".stat__ring")) gsap.fromTo(".stat__ring-fill", { strokeDashoffset: 326.7 }, {
      strokeDashoffset: 16.3, duration: 2.2, ease: "power3.out",
      scrollTrigger: { trigger: ".stat__ring", start: "top 88%", once: true }
    });

    if (!isHome) {
      // Work — clip reveal + inner parallax
      $$(".case").forEach(function (cs) {
        var tl = gsap.timeline({ scrollTrigger: { trigger: cs, start: "top 85%", once: true } });
        if (!$(".case__media", cs) || !$(".case__body", cs)) return;
        tl.from($(".case__media", cs), { clipPath: "inset(100% 0% 0% 0%)", duration: 1.4, ease: "expo.inOut" })
          .from($(".case__body", cs).children, { y: 30, opacity: 0, duration: 1, stagger: 0.07 }, "-=0.7");
      });
      $$("[data-parallax-img]").forEach(function (img) {
        gsap.fromTo(img, { yPercent: -7 }, {
          yPercent: 7, ease: "none",
          scrollTrigger: { trigger: img.parentElement, start: "top bottom", end: "bottom top", scrub: true }
        });
      });

      // Footer wordmark rise
      if ($(".footer__word-inner")) gsap.from(".footer__word-inner", {
        yPercent: 70, ease: "none",
        scrollTrigger: { trigger: ".footer", start: "top bottom", end: "bottom bottom", scrub: true }
      });
    }
  }

  /* ---------- Boot ---------- */
  var fontsReady = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();
  Promise.race([fontsReady, new Promise(function (r) { setTimeout(r, 2500); })]).then(function () {
    initMarquees();
    initPointer();
    initBridge();
    initScroll();
    intro();
    ScrollTrigger.refresh();
    jumpToHash();
  });
  window.addEventListener("load", function () {
    ScrollTrigger.refresh();
    // images above the target may have changed the layout: land on it again, unless the visitor already scrolled away
    if (hashY !== null && Math.abs(window.scrollY - hashY) < 4) jumpToHash();
  });

  /* Arriving with a #hash (e.g. "See all industries" -> index.html#industries): pinned sections and
     Lenis change the layout after the browser's own jump, so land on the target once they're set up. */
  var hashY = null;
  function jumpToHash() {
    var id = location.hash.slice(1);
    var target = id && document.getElementById(id);
    if (!target) return;
    var y = Math.max(0, Math.round(target.getBoundingClientRect().top + window.scrollY - (parseFloat(getComputedStyle(target).scrollMarginTop) || 0)));
    if (lenis) lenis.scrollTo(y, { immediate: true, force: true });
    else window.scrollTo(0, y);
    hashY = window.scrollY;
  }
})();

/* ---------- Services mega-menu: hovering/focusing a main service shows its sub-services ---------- */
(function () {
  var mega = document.querySelector("[data-mega]");
  if (!mega) return;
  var cats = mega.querySelectorAll("[data-mega-cat]");
  var panels = mega.querySelectorAll("[data-mega-panel]");
  function show(id) {
    for (var i = 0; i < cats.length; i++) cats[i].classList.toggle("is-active", cats[i].getAttribute("data-mega-cat") === id);
    for (var j = 0; j < panels.length; j++) panels[j].classList.toggle("is-active", panels[j].getAttribute("data-mega-panel") === id);
  }
  var timer = null;
  Array.prototype.forEach.call(cats, function (cat) {
    var id = cat.getAttribute("data-mega-cat");
    // short delay so moving the mouse diagonally to the sub-list doesn't switch category
    cat.addEventListener("mouseenter", function () { clearTimeout(timer); timer = setTimeout(function () { show(id); }, 70); });
    cat.addEventListener("mouseleave", function () { clearTimeout(timer); });
    cat.addEventListener("focus", function () { show(id); });
  });
})();

/* Industry cards: click / Enter / Space flips a card to its detail side. One card open at a time. */
(function () {
  var cards = Array.prototype.slice.call(document.querySelectorAll("[data-flip]"));
  if (!cards.length) return;
  var FOCUSABLE = "a, button";

  function setFocusable(face, on) {
    if (!face) return;
    if ("inert" in face) face.inert = !on;
    face.setAttribute("aria-hidden", on ? "false" : "true");
    Array.prototype.forEach.call(face.querySelectorAll(FOCUSABLE), function (el) {
      if (on) el.removeAttribute("tabindex"); else el.setAttribute("tabindex", "-1");
    });
  }

  function flip(card, open, moveFocus) {
    var front = card.querySelector(".ind-card__front");
    var back = card.querySelector(".ind-card__back");
    var toggle = card.querySelector(".ind-card__toggle");
    if (open === card.classList.contains("is-flipped")) return;
    card.classList.toggle("is-flipped", open);
    if (toggle) toggle.setAttribute("aria-expanded", open ? "true" : "false");
    setFocusable(back, open);
    setFocusable(front, !open);
    if (moveFocus) {
      var target = open ? card.querySelector(".ind-card__close") : toggle;
      if (target) target.focus({ preventScroll: true });
    }
  }

  cards.forEach(function (card) {
    setFocusable(card.querySelector(".ind-card__back"), false);
    card.addEventListener("click", function (e) {
      if (e.target.closest("a")) return; // let the back-side CTA navigate
      var open = !card.classList.contains("is-flipped");
      if (open) cards.forEach(function (c) { if (c !== card) flip(c, false, false); });
      var byKeyboard = e.detail === 0; // keyboard-activated button clicks report detail 0
      flip(card, open, byKeyboard);
    });
    card.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && card.classList.contains("is-flipped")) { flip(card, false, true); }
    });
  });
})();

/* ---------- Services: capability cards stack up as you scroll ----------
   Layout is pure CSS (position: sticky), so scrolling itself is never hijacked. JS only:
   - gives a card taller than the screen a negative sticky top, so its bottom is reachable first;
   - shrinks and dims the card underneath while the next one slides over it (scrubbed). */
(function () {
  var stack = document.querySelector("[data-sx-stack]");
  if (!stack) return;
  var cards = Array.prototype.slice.call(stack.querySelectorAll(".sx"));
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function baseTop(card) {
    var cs = getComputedStyle(stack);
    var base = parseFloat(cs.getPropertyValue("--stick-base")) || 100;
    var step = parseFloat(cs.getPropertyValue("--stick-step")) || 0;
    return base + Number(card.style.getPropertyValue("--i") || 0) * step;
  }
  function stickTop(card) {
    var room = window.innerHeight - card.offsetHeight - 16;
    return Math.min(baseTop(card), room);
  }
  function layout() {
    cards.forEach(function (card) {
      var t = stickTop(card);
      card.style.top = t + "px";
      card.style.scrollMarginTop = Math.max(t, 0) + "px";
    });
  }
  layout();
  window.addEventListener("resize", layout);
  window.addEventListener("load", layout);

  if (reduce || !window.gsap || !window.ScrollTrigger) return;
  cards.forEach(function (card, i) {
    var next = cards[i + 1];
    if (!next) return;
    gsap.fromTo(card, { scale: 1, "--dim": 0 }, {
      scale: 0.94, "--dim": 0.1, ease: "none",
      scrollTrigger: {
        trigger: next,
        start: "top bottom",
        end: function () { return "top " + stickTop(next) + "px"; },
        scrub: true, invalidateOnRefresh: true,
        onRefreshInit: layout
      }
    });
  });
})();
