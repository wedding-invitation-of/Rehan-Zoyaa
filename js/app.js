/* app.js — config binding, palace-door intro (GSAP), sky canvas, scratch moon, countdown */
(function () {
  "use strict";
  var C = window.INVITE || {};
  var T = C.text || {};
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var root = document.documentElement;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  /* ---------- date helpers ---------- */
  var MONTHS = ["January","February","March","April","May","June","July","August","September","October","November","December"];
  var DAYS = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
  function ord(n) { var s = ["th","st","nd","rd"], v = n % 100; return n + (s[(v - 20) % 10] || s[v] || s[0]); }
  function parts(d) { return String(d || "2027-01-01").split("-").map(Number); }
  function wd(p) { return DAYS[new Date(Date.UTC(p[0], p[1] - 1, p[2])).getUTCDay()]; }
  function pad(n) { return (n < 10 ? "0" : "") + n; }

  var p = parts(C.date), weekday = wd(p);
  var vals = {
    groom: C.groom, bride: C.bride, hashtag: C.hashtag,
    dateText: weekday + ", " + ord(p[2]) + " " + MONTHS[p[1] - 1] + " " + p[0],
    dateDots: pad(p[2]) + " · " + pad(p[1]) + " · " + p[0],
    dayNum: pad(p[2]), weekday: weekday, monthYear: MONTHS[p[1] - 1] + " " + p[0],
    timeText: C.timeText, venueName: C.venueName, venueAddress: C.venueAddress, mapsUrl: C.mapsUrl,
    venueShort: (C.eventName ? C.eventName + " · " : "") + C.venueName,
    groomFull: C.groomFull, groomParent: C.groomParent, brideFull: C.brideFull, brideParent: C.brideParent
  };
  Object.keys(T).forEach(function (k) { if (!(k in vals)) vals[k] = T[k]; });
  var R = C.rsvp || {};
  vals.rsvpName = R.name; vals.rsvpAddress = R.address;

  /* seal monogram */
  var st = $("#sealText");
  if (C.sealText) st.textContent = C.sealText;
  else st.innerHTML = '<span>' + (C.groom || "R").trim()[0].toUpperCase() + '</span><span class="amp">&amp;</span><span>' + (C.bride || "Z").trim()[0].toUpperCase() + '</span>';

  /* phones + whatsapp */
  var ph = $("#rsvpPhones");
  (R.phones || []).forEach(function (n) {
    var a = document.createElement("a"); a.className = "r-call"; a.href = "tel:" + (R.countryCode || "") + n;
    a.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/></svg><span></span>';
    a.lastChild.textContent = n; ph.appendChild(a);
  });
  if (R.whatsapp) {
    var wa = $("#waBtn");
    wa.href = "https://wa.me/" + String((R.countryCode || "") + R.whatsapp).replace(/\D/g, "") + "?text=" + encodeURIComponent(R.whatsappText || "");
    wa.hidden = false;
  }

  /* events */
  var ICONS = {
    moon: '<path d="M27 7a14 14 0 1 0 6 25A12 12 0 0 1 27 7z"/><path d="M30 13l1.2 2.8 2.8 1.2-2.8 1.2L30 21l-1.2-2.8-2.8-1.2 2.8-1.2z"/>',
    henna: '<path d="M20 36c-6-1-9-6-9-12V14a2 2 0 0 1 4 0v7M15 13V8a2 2 0 0 1 4 0v12M19 9V6a2 2 0 0 1 4 0v14M23 8a2 2 0 0 1 4 0v14l2-4a2 2 0 0 1 3.4 2L28 30c-1.5 4-4.5 6-8 6z"/><circle cx="21" cy="26" r="2.2"/><path d="M21 21.5v1.5M21 29v1.5M16.5 26H18M24 26h1.5"/>',
    lantern: '<path d="M20 4v4M16 8h8l2 4H14zM14 12h12v16H14zM12 28h16l-2 4H14zM20 32v4"/><path d="M20 16c-2 2.5-2 5 0 7.5 2-2.5 2-5 0-7.5z"/><path d="M17 12v16M23 12v16" opacity=".6"/>',
    rings: '<circle cx="15" cy="23" r="8"/><circle cx="25" cy="23" r="8"/><path d="M22 10l3-4 3 4-3 3z"/>'
  };
  var evList = $("#evList");
  (C.events || []).forEach(function (e) {
    var q = parts(e.date), main = e.date === C.date;
    var d = document.createElement("article"); d.className = "ev reveal" + (main ? " main" : "");
    d.innerHTML = (main ? '<span class="ev-tag">Main Event</span>' : "") +
      '<div class="ev-ic"><svg viewBox="0 0 40 40" aria-hidden="true">' + (ICONS[e.icon] || ICONS.rings) + '</svg></div>' +
      '<div><h3 class="ev-name"></h3><p class="ev-meta"></p><p class="ev-venue"></p></div>';
    $(".ev-name", d).textContent = e.name;
    $(".ev-meta", d).textContent = wd(q).slice(0, 3) + ", " + ord(q[2]) + " " + MONTHS[q[1] - 1].slice(0, 3) + " · " + e.time;
    $(".ev-venue", d).textContent = e.venue;
    evList.appendChild(d);
  });

  $$("[data-bind]").forEach(function (el) { var v = vals[el.getAttribute("data-bind")]; if (v != null) el.textContent = v; });
  $$("[data-bind-href]").forEach(function (el) { el.href = vals[el.getAttribute("data-bind-href")] || "#"; });
  document.title = T.pageTitle || (C.groom + " weds " + C.bride);

  /* ---------- countdown target + calendar link ---------- */
  var target = new Date(C.date + "T" + (C.startTime || "00:00") + ":00" + (C.utcOffset || "Z")).getTime();
  (function () {
    if (isNaN(target)) return;
    function f(t) { return new Date(t).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, ""); }
    var url = "https://calendar.google.com/calendar/render?action=TEMPLATE" +
      "&text=" + encodeURIComponent((C.eventName || "Wedding") + " — " + C.groom + " & " + C.bride) +
      "&dates=" + f(target) + "/" + f(target + 4 * 3600e3) +
      "&location=" + encodeURIComponent(C.venueName + ", " + C.venueAddress) +
      "&details=" + encodeURIComponent((T.invited || "") + "\n" + (C.mapsUrl || ""));
    $("#calBtn").href = url;
  })();

  var cdEls = {}, ring = {}, RC = 282.74, initDays = null, cdTimer;
  $$("[data-cd]").forEach(function (e) { cdEls[e.getAttribute("data-cd")] = e; });
  $$("[data-ring]").forEach(function (e) { ring[e.getAttribute("data-ring")] = e; });
  function setRing(k, f) { if (ring[k]) ring[k].style.strokeDashoffset = (RC * (1 - Math.max(0, Math.min(1, f)))).toFixed(1); }
  function tick() {
    var d = target - Date.now();
    if (isNaN(d)) return;
    if (d <= 0) { $("#countdown").hidden = true; $("#cdDone").hidden = false; clearInterval(cdTimer); return; }
    var s = Math.floor(d / 1000), dd = Math.floor(s / 86400);
    cdEls.days.textContent = pad(dd);
    cdEls.hours.textContent = pad(Math.floor(s % 86400 / 3600));
    cdEls.minutes.textContent = pad(Math.floor(s % 3600 / 60));
    cdEls.seconds.textContent = pad(s % 60);
    if (initDays === null) initDays = Math.max(dd, 1);
    setRing("days", dd / Math.max(initDays, 100)); setRing("hours", s % 86400 / 86400);
    setRing("minutes", s % 3600 / 3600); setRing("seconds", s % 60 / 60);
  }
  tick(); cdTimer = setInterval(tick, 1000);

  /* ---------- starfield / firefly canvas ---------- */
  function starfield(cv, opts) {
    var ctx = cv.getContext("2d"), W, H, dpr, stars = [], flies = [], running = true, raf;
    function size() {
      var r = cv.getBoundingClientRect(); dpr = Math.min(window.devicePixelRatio || 1, 1.6);
      W = cv.width = Math.round(r.width * dpr); H = cv.height = Math.round(r.height * dpr);
      stars = []; flies = [];
      for (var i = 0; i < opts.stars; i++) stars.push({ x: Math.random() * W, y: Math.random() * H * opts.skyH, r: (Math.random() * 1.1 + .3) * dpr, p: Math.random() * 6.3, s: .6 + Math.random() * 1.6 });
      for (i = 0; i < opts.flies; i++) flies.push(newFly(true));
    }
    function newFly(any) {
      return { x: Math.random() * W, y: any ? Math.random() * H : H + 10, r: (Math.random() * 1.6 + .6) * dpr,
        vy: -(Math.random() * .25 + .08) * dpr, vx: (Math.random() - .5) * .2 * dpr, p: Math.random() * 6.3, a: Math.random() * .5 + .35 };
    }
    function frame(t) {
      raf = requestAnimationFrame(frame);
      if (!running) return;
      t /= 1000; ctx.clearRect(0, 0, W, H);
      for (var i = 0; i < stars.length; i++) {
        var s = stars[i], a = .35 + .65 * Math.abs(Math.sin(t * s.s + s.p));
        ctx.globalAlpha = a; ctx.fillStyle = "#fffaf0"; ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, 6.283); ctx.fill();
        if (s.r > 1.15 * dpr && a > .9) { ctx.globalAlpha = (a - .9) * 6; ctx.fillRect(s.x - s.r * 3, s.y - .3 * dpr, s.r * 6, .6 * dpr); ctx.fillRect(s.x - .3 * dpr, s.y - s.r * 3, .6 * dpr, s.r * 6); }
      }
      for (i = 0; i < flies.length; i++) {
        var f = flies[i]; f.x += f.vx + Math.sin(t + f.p) * .15 * dpr; f.y += f.vy;
        if (f.y < -10) flies[i] = f = newFly(false);
        var g = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.r * 4);
        g.addColorStop(0, "rgba(255,226,160," + (f.a * (.6 + .4 * Math.sin(t * 2 + f.p))) + ")"); g.addColorStop(1, "rgba(255,210,130,0)");
        ctx.globalAlpha = 1; ctx.fillStyle = g; ctx.beginPath(); ctx.arc(f.x, f.y, f.r * 4, 0, 6.283); ctx.fill();
      }
      ctx.globalAlpha = 1;
    }
    size(); if (!reduce) raf = requestAnimationFrame(frame); else frame(0);
    window.addEventListener("resize", size);
    return { set: function (on) { running = on; }, stop: function () { cancelAnimationFrame(raf); } };
  }
  var sky = starfield($("#sky"), { stars: 70, skyH: .3, flies: 22 });
  var introSky = starfield($("#introStars"), { stars: 120, skyH: 1, flies: 14 });

  /* pause hero ambience when offscreen / tab hidden */
  var hero = $("#hero"), onscreen = true;
  function syncAmbient() { var on = onscreen && !document.hidden; hero.classList.toggle("paused", !on); sky.set(on); }
  if ("IntersectionObserver" in window) new IntersectionObserver(function (e) { onscreen = e[0].isIntersecting; syncAmbient(); }).observe(hero);
  document.addEventListener("visibilitychange", syncAmbient);

  /* ---------- scratch moon ---------- */
  (function () {
    var cv = $("#scratch"), moon = $("#moon"); if (!cv) return;
    var ctx = cv.getContext("2d", { willReadFrequently: true }), W, H, total = 0, drawing = false, moves = 0, done = false, last = null;
    function init() {
      var r = moon.getBoundingClientRect(); if (!r.width || done) return;
      var dpr = Math.min(window.devicePixelRatio || 1, 2); W = cv.width = Math.round(r.width * dpr); H = cv.height = Math.round(r.height * dpr);
      var cx = W / 2, cy = H / 2, R0 = W / 2;
      ctx.globalCompositeOperation = "source-over"; ctx.save();
      ctx.beginPath(); ctx.arc(cx, cy, R0, 0, 6.283); ctx.clip();
      var seed = 7; function rnd() { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }
      var g = ctx.createRadialGradient(cx * .85, cy * .8, R0 * .1, cx, cy, R0);
      g.addColorStop(0, "#f6f3ea"); g.addColorStop(.6, "#d9d5c8"); g.addColorStop(1, "#9d9a90");
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      // maria (dark seas)
      [[.36,.34,.2],[.62,.3,.15],[.5,.52,.22],[.3,.62,.13],[.66,.64,.16],[.46,.2,.1],[.72,.46,.09]].forEach(function (m) {
        var mg = ctx.createRadialGradient(m[0] * W, m[1] * H, 0, m[0] * W, m[1] * H, m[2] * W);
        mg.addColorStop(0, "rgba(96,98,106,.5)"); mg.addColorStop(.6, "rgba(110,112,118,.28)"); mg.addColorStop(1, "rgba(120,120,126,0)");
        ctx.fillStyle = mg; ctx.fillRect(0, 0, W, H);
      });
      // craters
      for (var i = 0; i < 70; i++) {
        var x = rnd() * W, y = rnd() * H, rr = (rnd() * rnd() * .07 + .008) * W;
        var cg = ctx.createRadialGradient(x + rr * .25, y + rr * .25, rr * .1, x, y, rr);
        cg.addColorStop(0, "rgba(80,80,88,.38)"); cg.addColorStop(.75, "rgba(110,110,116,.16)"); cg.addColorStop(.92, "rgba(255,255,250,.45)"); cg.addColorStop(1, "rgba(255,255,250,0)");
        ctx.fillStyle = cg; ctx.beginPath(); ctx.arc(x, y, rr, 0, 6.283); ctx.fill();
      }
      // fine grain
      for (i = 0; i < 1800; i++) { ctx.fillStyle = "rgba(" + (rnd() > .5 ? "255,255,250" : "70,70,78") + "," + rnd() * .12 + ")"; ctx.fillRect(rnd() * W, rnd() * H, dpr * (rnd() * 1.6 + .4), dpr * (rnd() * 1.6 + .4)); }
      // limb darkening + warm glow
      var lg = ctx.createRadialGradient(cx * .9, cy * .85, R0 * .35, cx, cy, R0);
      lg.addColorStop(0, "rgba(0,0,0,0)"); lg.addColorStop(1, "rgba(30,34,50,.5)");
      ctx.fillStyle = lg; ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = "rgba(40,42,56,.88)"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
      ctx.font = "600 " + Math.round(W * .055) + "px Cinzel, serif"; ctx.fillText("S C R A T C H", cx, cy - W * .04);
      ctx.font = "italic 500 " + Math.round(W * .07) + "px 'Cormorant Garamond', serif"; ctx.fillText("to reveal the date", cx, cy + W * .06);
      ctx.restore();
      total = 0; var d = ctx.getImageData(0, 0, W, H).data; for (var k = 3; k < d.length; k += 16) if (d[k] > 128) total++;
    }
    function pos(e) { var r = cv.getBoundingClientRect(); return [(e.clientX - r.left) * W / r.width, (e.clientY - r.top) * H / r.height]; }
    function scratchTo(pt) {
      ctx.globalCompositeOperation = "destination-out"; ctx.lineCap = ctx.lineJoin = "round"; ctx.lineWidth = W * .12;
      ctx.beginPath(); ctx.moveTo(last[0], last[1]); ctx.lineTo(pt[0] + .01, pt[1]); ctx.stroke(); last = pt;
      if (++moves % 6 === 0) check();
    }
    function check() {
      if (done || !total) return;
      var d = ctx.getImageData(0, 0, W, H).data, left = 0; for (var k = 3; k < d.length; k += 16) if (d[k] > 128) left++;
      if (1 - left / total > .45) reveal();
    }
    function reveal() {
      done = true; moon.classList.add("done"); cv.style.pointerEvents = "none";
      gsap.to(cv, { opacity: 0, duration: reduce ? .3 : .8, onComplete: function () { cv.style.display = "none"; } });
      if (!reduce) celebrate();
    }
    function celebrate() {
      var box = $("#celebrate"), cols = ["#f3dfa6", "#c9a35a", "#fff6dc", "#e8c77e", "#a87f3b"], i;
      gsap.timeline().fromTo(moon, { scale: .9 }, { scale: 1.06, duration: .6, ease: "back.out(2)" }).to(moon, { scale: 1, duration: .6, ease: "power2.inOut" });
      for (i = 0; i < 2; i++) {
        var r = document.createElement("b"); r.className = "ring"; box.appendChild(r);
        gsap.fromTo(r, { scale: .8, opacity: .9 }, { scale: 7, opacity: 0, duration: 1.4, delay: i * .25, ease: "power2.out", onComplete: (function (x) { return function () { x.remove(); }; })(r) });
      }
      for (i = 0; i < 46; i++) {
        var el = document.createElement("b"), t = i % 3;
        el.className = t === 0 ? "cf" : t === 1 ? "cc" : "cs";
        if (t === 2) el.textContent = "✦"; else el.style.background = cols[i % cols.length];
        box.appendChild(el);
        var ang = Math.random() * 6.283, dist = 90 + Math.random() * 150, dx = Math.cos(ang) * dist, dy = Math.sin(ang) * dist * .8 - 40;
        gsap.timeline({ onComplete: (function (x) { return function () { x.remove(); }; })(el) })
          .fromTo(el, { x: 0, y: 0, scale: .3, rotation: 0, opacity: 1 }, { x: dx, y: dy, scale: 1, rotation: Math.random() * 540 - 270, duration: .8 + Math.random() * .3, ease: "power3.out" })
          .to(el, { y: dy + 180 + Math.random() * 120, x: dx + (Math.random() * 50 - 25), rotation: "+=180", opacity: 0, duration: 1.4 + Math.random() * .6, ease: "power1.in" }, ">-0.15");
      }
    }
    cv.addEventListener("pointerdown", function (e) { drawing = true; cv.setPointerCapture(e.pointerId); last = pos(e); scratchTo(last); });
    cv.addEventListener("pointermove", function (e) { if (drawing) scratchTo(pos(e)); });
    ["pointerup", "pointercancel"].forEach(function (n) { cv.addEventListener(n, function () { drawing = false; if (!done) check(); }); });
    window.__initScratch = init;
  })();

  /* fonts ready -> draw scratch layer with real fonts */
  var fontsP = document.fonts && document.fonts.load ? Promise.all([
    document.fonts.load('1em "Pinyon Script"'), document.fonts.load('600 1em "Cinzel"'), document.fonts.load('italic 500 1em "Cormorant Garamond"')
  ]).catch(function () {}) : Promise.resolve();
  fontsP.then(function () { window.__initScratch && window.__initScratch(); });

  /* ---------- reveals ---------- */
  function setupReveals() {
    root.classList.add("js-ready");
    var els = $$(".reveal");
    if (!("IntersectionObserver" in window)) { els.forEach(function (e) { e.classList.add("in"); }); return; }
    var io = new IntersectionObserver(function (en) {
      en.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add("in"); io.unobserve(x.target); } });
    }, { rootMargin: "0px 0px -8% 0px", threshold: .1 });
    els.forEach(function (e, i) { e.style.transitionDelay = ((i % 3) * 110) + "ms"; io.observe(e); });
  }
  root.classList.add("js-ready");

  /* ---------- hero text initial ---------- */
  var heroItems = $$(".h-item");
  gsap.set(heroItems, reduce ? { opacity: 0 } : { opacity: 0, y: 18, filter: "blur(6px)" });
  function heroEntrance() {
    gsap.to(heroItems, reduce ? { opacity: 1, duration: .6, stagger: .08 } :
      { opacity: 1, y: 0, filter: "blur(0px)", duration: 1.1, stagger: .16, ease: "power3.out", delay: .1 });
  }

  /* ---------- intro idle animation ---------- */
  var intro = $("#intro"), opened = false, idle = [];
  if (!reduce) {
    idle.push(gsap.to("#tap", { opacity: .35, duration: 1.2, ease: "sine.inOut", yoyo: true, repeat: -1 }));
    idle.push(gsap.to("#seal", { scale: 1.04, duration: 1.5, ease: "sine.inOut", yoyo: true, repeat: -1 }));
    idle.push(gsap.to(".seal-ring", { rotation: 360, duration: 60, ease: "none", repeat: -1, transformOrigin: "50% 50%" }));
  }

  /* ---------- music ---------- */
  var bgm = $("#bgm"), mbtn = $("#musicBtn"), wantMusic = false;
  function setMusicUI(on) {
    mbtn.classList.toggle("off", !on); mbtn.setAttribute("aria-pressed", on ? "true" : "false");
    mbtn.setAttribute("aria-label", on ? (T.musicOn || "Mute music") : (T.musicOff || "Play music"));
  }
  function startMusic() {
    if (!C.music) return;
    bgm.src = C.music; bgm.loop = true; bgm.volume = 0;
    var pr = bgm.play();
    if (pr && pr.then) pr.then(function () {
      wantMusic = true; mbtn.hidden = false; setMusicUI(true);
      gsap.to(bgm, { volume: C.musicVolume == null ? .7 : C.musicVolume, duration: 2.5, ease: "power1.in" });
    }).catch(function () {});
  }
  bgm.addEventListener("error", function () { mbtn.hidden = true; wantMusic = false; });
  mbtn.addEventListener("click", function () {
    if (bgm.paused) { bgm.play().catch(function () {}); wantMusic = true; setMusicUI(true); }
    else { bgm.pause(); wantMusic = false; setMusicUI(false); }
  });
  document.addEventListener("visibilitychange", function () {
    if (!C.music || mbtn.hidden) return;
    if (document.hidden) bgm.pause(); else if (wantMusic) bgm.play().catch(function () {});
  });

  /* ---------- open sequence ---------- */
  function finish() {
    intro.style.display = "none"; introSky.stop();
    root.classList.remove("locked");
    window.scrollTo(0, 0);
    if (window.__initScratch) window.__initScratch();
    setupReveals();
  }
  function open() {
    if (opened) return; opened = true;
    startMusic();
    idle.forEach(function (t) { t.kill(); });
    if (reduce) {
      heroEntrance();
      gsap.to(intro, { opacity: 0, duration: .6, onComplete: finish });
      return;
    }
    var img = $(".hero-img"), ready = img.decode ? Promise.race([img.decode().catch(function () {}), new Promise(function (r) { setTimeout(r, 1500); })]) : Promise.resolve();
    gsap.set(hero, { scale: 1.22, transformOrigin: "50% 45%" });
    var tl = gsap.timeline({ defaults: { ease: "power2.out" }, onComplete: finish });
    tl.to(".invited,#tap,.intro-names,.intro-date,.intro-top,.intro-frame,.intro-rays", { opacity: 0, duration: .5 }, 0)
      .fromTo("#sealGlow", { scale: .3, opacity: 0 }, { scale: 1.2, opacity: 1, duration: .6 }, 0)
      .to("#seal", { scale: 1.12, duration: .5, ease: "back.out(2)" }, 0)
      .to("#seal", { scale: .2, opacity: 0, duration: .55, ease: "power2.in" }, .65)
      .to("#sealGlow", { opacity: 0, duration: .6 }, .9)
      .add(function () { ready.then(heroEntrance); }, 1.6)
      .to("#doorL", { rotationY: -108, duration: 1.7, ease: "power3.inOut" }, .85)
      .to("#doorR", { rotationY: 108, duration: 1.7, ease: "power3.inOut" }, .85)
      .fromTo("#flash", { opacity: 0 }, { opacity: .85, duration: .5, ease: "power1.in" }, .95)
      .to("#flash", { opacity: 0, duration: 1 }, 1.45)
      .to(intro, { backgroundColor: "rgba(0,0,0,0)", duration: .6 }, .95)
      .to("#introStars", { opacity: 0, duration: .6 }, .95)
      .to(hero, { scale: 1, duration: 2.4, ease: "power2.out" }, 1.0)
      .to(intro, { opacity: 0, duration: .5 }, 2.3);
    intro.style.background = "transparent";
  }
  intro.addEventListener("click", open);
  $("#seal").addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(); } });
  intro.addEventListener("touchmove", function (e) { e.preventDefault(); }, { passive: false });
  window.__openInvite = open;
})();
