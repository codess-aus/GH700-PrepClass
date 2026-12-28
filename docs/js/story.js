/* =========================================================================
   story.js: home page only.
   Single source of truth = the <section class="act"> elements and their
   data-* attributes. The scroll story, world layer, HUD meter, sound cues
   and pitch mode all read the same list.
   ========================================================================= */
(() => {
  "use strict";
  if (!document.body.classList.contains("is-home")) return;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const { state, announce, reduced } = window.GH;
  const Sound = window.Sound, World = window.World, Meter = window.Meter;

  const acts = $$(".act");
  const SCENES = acts.map((el, i) => ({
    el, i,
    id: el.id,
    title: el.dataset.title,
    kicker: el.dataset.kicker || "",
    img: el.dataset.img,
    alt: el.dataset.alt || "",
    dur: +(el.dataset.dur || 40),
    script: el.dataset.script || "",
    cue: el.dataset.cue || "accent",
    world: { hue: +el.dataset.hue || 168, energy: +(el.dataset.energy || 1), glitch: +(el.dataset.glitch || 0), density: +(el.dataset.density || 1) },
    control: +(el.dataset.control || 60),
  }));
  const base = (document.querySelector('link[rel="stylesheet"]').getAttribute("href") || "").replace(/css\/site\.css.*$/, "");
  const imgUrl = (slug, w = 1600) => `${base}img/${slug}-${w}.webp`;

  /* ---------- HUD dots built from the scene list ---------- */
  const dots = $("#dots");
  SCENES.forEach(s => {
    const li = document.createElement("li");
    li.innerHTML = `<a href="#${s.id}"><span class="sr-only">${s.i + 1}. ${s.title}</span></a>`;
    li.firstChild.title = `${s.i + 1}. ${s.title}`;
    dots.append(li);
  });
  const dotLinks = $$("a", dots);

  /* ---------- Scroll driver: interpolate world + meter between scenes ---------- */
  let active = -1;
  function onScroll() {
    const mid = innerHeight / 2;
    let i = 0;
    acts.forEach((a, k) => { if (a.getBoundingClientRect().top < mid) i = k; });
    const r = acts[i].getBoundingClientRect();
    const p = Math.min(1, Math.max(0, (mid - r.top) / r.height));
    const a = SCENES[i], b = SCENES[i + 1] || a;
    for (const k in a.world) World.target[k] = a.world[k] + (b.world[k] - a.world[k]) * p;
    Meter.set(a.control + (b.control - a.control) * p);
    if (i !== active) {
      active = i;
      dotLinks.forEach((d, k) => (k === i ? d.setAttribute("aria-current", "step") : d.removeAttribute("aria-current")));
      playCue(a);
    }
  }
  function playCue(s) {
    if (s.cue === "disrupt") { Sound.disrupt(); World.bloom(6); }
    else if (s.cue === "finale") { Sound.chord(); World.bloom(60, 0.5, 0.5); }
    else if (s.cue === "motif") Sound.motif();
    else Sound.accent(s.i);
  }
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Set piece: the conversation cost meter ---------- */
  // Illustrative prices from the course's fictional models (USD per million tokens).
  const MODELS = {
    a: { name: "Example Fast Model A", inP: 0.1, outP: 0.5 },
    b: { name: "Example Versatile Model B", inP: 2, outP: 10 },
    d: { name: "Example Reasoning Model D", inP: 10, outP: 50 },
  };
  const lab = $("#cost-lab");
  if (lab) {
    const f = n => $(`[name="${n}"]`, lab);
    const out = n => $(`output[for="${n}"]`, lab);
    const fmt = n => n.toLocaleString("en-AU");
    function calc() {
      const m = MODELS[f("model").value], I = +f("input").value, O = +f("output").value, n = +f("turns").value;
      out("input").textContent = fmt(I); out("output").textContent = fmt(O); out("turns").textContent = n;
      // Each new turn resends all earlier messages and answers as input (no caching in this simulation).
      const fresh = I * n, history = I * (n * (n - 1)) / 2 + O * (n * (n - 1)) / 2, outT = O * n;
      const usd = ((fresh + history) * m.inP + outT * m.outP) / 1e6, credits = usd * 100;
      $("#lab-result").textContent = `${n} turn${n > 1 ? "s" : ""} on ${m.name}: ${fmt(Math.round(fresh + history))} input tokens (${fmt(Math.round(history))} of them resent history) and ${fmt(outT)} output tokens ≈ ${credits < 10 ? credits.toFixed(2) : Math.round(credits).toLocaleString("en-AU")} AI credits (US$${usd.toFixed(usd < 1 ? 3 : 2)}).`;
      const max = Math.max(fresh, history, outT, 1);
      $("#bar-new").style.width = Math.max(2, (fresh / max) * 100) + "%";
      $("#bar-hist").style.width = Math.max(2, (history / max) * 100) + "%";
      $("#bar-out").style.width = Math.max(2, (outT / max) * 100) + "%";
      // The story reacts: a long, expensive chat pulls the world toward "tension".
      World.target.energy = 1 + Math.min(2, credits / 50);
    }
    lab.addEventListener("input", () => { calc(); Sound.click(); });
    calc();
  }

  /* ---------- Cold open: gate, then a timed, cue-locked sequence ---------- */
  const gate = $("#gate");
  let introDone = false;
  function endIntro(focus = true) {
    if (introDone) return;
    introDone = true;
    gate.hidden = true;
    document.body.style.overflow = "";
    try { sessionStorage.setItem("gh700-intro", "1"); } catch (e) { /* ignore */ }
    World.bloom(40, 0.6, 0.4);
    if (focus) $("#hero-title").focus({ preventScroll: true });
  }
  function startIntro(withSound) {
    if (withSound) Sound.enable(true);
    $(".gate__panel", gate).hidden = true;
    runOpen();
  }
  const caption = $("#gate-caption");
  const say = t => { caption.textContent = t; };
  const OPEN = [
    [0.2, () => { say("We handed an agent the keys."); Sound.motif(); }],
    [1.3, () => Sound.tone(987.77, 0.2, { vol: 0.08 })],
    [1.9, () => Sound.tone(1174.66, 0.2, { vol: 0.08 })],
    [2.8, () => { say("It moved fast. Too fast."); Sound.disrupt(); }],
    [4.5, () => { say("So a human took the wheel."); Sound.tone(659.25, 0.9, { type: "triangle", vol: 0.12, send: 0.6 }); }],
    [6.0, () => { say("Let the agent do the legwork. Keep the steering wheel."); Sound.motif(); }],
  ];
  function runOpen() {
    const cv = $("#gate-canvas"), ctx = cv.getContext("2d");
    const dpr = Math.min(2, devicePixelRatio || 1);
    const W = innerWidth, H = innerHeight;
    cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const light = document.documentElement.dataset.theme === "light";
    const mint = light ? "#00513f" : "#6ef7d0", red = light ? "#8a0026" : "#ffa3b5", gold = light ? "#5c3d00" : "#ffd66e";
    const y0 = H * 0.5, x0 = W * 0.08, x1 = W * 0.92, xf = W * 0.4, xm = W * 0.78;
    const jag = Array.from({ length: 24 }, () => Math.random() - 0.5);
    const cols = 26, rows = 7, cell = Math.min(W / (cols + 6), 30);
    const gx = W / 2 - (cols * cell) / 2, gy = y0 - (rows * cell) / 2;
    const smooth = k => k * k * (3 - 2 * k), clamp = k => Math.max(0, Math.min(1, k));
    // Points along the main line + the rogue branch, so they can morph into the grid.
    function branchPoint(k, t) {
      const rogue = clamp((t - 2.8) / 1.5), heal = smooth(clamp((t - 4.5) / 1.3));
      const x = xf + (xm - xf) * k;
      const lift = Math.sin(k * Math.PI) * H * 0.28 * (1 - heal * 0.85);
      const shake = jag[Math.floor(k * 23)] * 60 * rogue * (1 - heal);
      return [x, y0 - lift + shake];
    }
    // ?coldopen=<seconds> freezes the sequence on one frame (for screenshots and slide decks).
    const still = parseFloat(new URLSearchParams(location.search).get("coldopen"));
    const t0 = performance.now(); let fired = 0;
    (function frame(now) {
      if (introDone) return;
      const t = isNaN(still) ? Math.max(0, (now - t0) / 1000) : still;
      while (fired < OPEN.length && t >= OPEN[fired][0]) OPEN[fired++][1]();
      const morph = smooth(clamp((t - 6.3) / 1.4));
      ctx.clearRect(0, 0, W, H);
      ctx.lineCap = "round"; ctx.lineJoin = "round";
      // Main line draws left to right (the work), always calm mint.
      const pMain = smooth(clamp((t - 0.2) / 5.4));
      ctx.globalAlpha = 1 - morph;
      // Dark mode glows in the stroke colour; light mode casts a soft drop shadow for depth.
      const glow = (c) => { ctx.shadowColor = light ? "rgba(0, 30, 20, .35)" : c; ctx.shadowOffsetY = light ? 4 : 0; };
      ctx.shadowBlur = light ? 10 : 18; glow(mint); ctx.strokeStyle = mint; ctx.lineWidth = 5;
      ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x0 + (x1 - x0) * pMain, y0); ctx.stroke();
      // Commit nodes appear on the main line.
      [[1.3, 0.18], [1.9, 0.28]].forEach(([at, k]) => { if (t > at) { ctx.fillStyle = mint; ctx.beginPath(); ctx.arc(x0 + (x1 - x0) * k, y0, 9, 0, 6.28); ctx.fill(); } });
      // Rogue branch forks off, jagged and red, then is pulled back and merges in.
      const grow = clamp((t - 2.8) / 1.2);
      if (grow > 0) {
        const heal = smooth(clamp((t - 4.5) / 1.3));
        ctx.strokeStyle = heal > 0.5 ? mint : red; glow(ctx.strokeStyle); ctx.lineWidth = 5;
        ctx.beginPath();
        for (let s = 0; s <= 40 * grow; s++) { const [x, y] = branchPoint(s / 40, t); s ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }
        ctx.stroke();
        if (t > 4.5) { // the human checkpoint ring
          const [cx, cy] = branchPoint(0.5, t), r = 14 + 6 * Math.sin(t * 6);
          ctx.strokeStyle = gold; glow(gold); ctx.lineWidth = 4;
          ctx.beginPath(); ctx.arc(cx, cy, r, 0, 6.28); ctx.stroke();
        }
      }
      // Morph: line samples fly to contribution-grid cells and light up.
      if (morph > 0) {
        ctx.globalAlpha = 1; ctx.shadowBlur = light ? 6 : 14;
        for (let k = 0; k < cols * rows; k++) {
          const c = k % cols, r = Math.floor(k / cols), u = (k * 37) % (cols * rows) / (cols * rows);
          const [sx, sy] = u < 0.5 ? [x0 + (x1 - x0) * u * 2, y0] : branchPoint((u - 0.5) * 2, 7);
          const tx = gx + c * cell, ty = gy + r * cell;
          const x = sx + (tx - sx) * morph, y = sy + (ty - sy) * morph;
          // Four intensity levels, like a contribution graph.
          const level = (k * 7919) % 5;
          ctx.globalAlpha = level === 0 ? 0.25 : 0.35 + level * 0.16 * morph;
          ctx.fillStyle = level === 0 ? (light ? "#5b6b8c" : "#3b4a6b") : mint;
          glow(mint);
          ctx.fillRect(x, y, cell * 0.78 * Math.max(0.3, morph), cell * 0.78 * Math.max(0.3, morph));
        }
      }
      ctx.shadowBlur = 0; ctx.shadowOffsetY = 0; ctx.globalAlpha = 1;
      if (t > 8.2 && isNaN(still)) return endIntro();
      requestAnimationFrame(frame);
    })(t0);
  }

  let seen = false;
  try { seen = sessionStorage.getItem("gh700-intro") === "1"; } catch (e) { /* ignore */ }
  const forceOpen = new URLSearchParams(location.search).has("coldopen");
  if (gate && (forceOpen || (!reduced() && !state.paused && !seen && location.hash !== "#pitch"))) {
    gate.hidden = false;
    document.body.style.overflow = "hidden";
    $("#gate-sound").addEventListener("click", () => startIntro(true));
    $("#gate-silent").addEventListener("click", () => startIntro(false));
    $("#gate-skip").addEventListener("click", () => endIntro());
    addEventListener("keydown", e => { if (e.key === "Escape" && !introDone) endIntro(); });
    $("#gate-sound").focus();
    if (forceOpen) startIntro(false);
  } else if (gate) endIntro(false);

  /* ---------- Finale: the motif returns, merged and resolved ---------- */
  const finale = $("#finale-grid");
  if (finale) {
    for (let i = 0; i < 26 * 7; i++) finale.append(document.createElement("i"));
    const cells = [...finale.children];
    new IntersectionObserver(es => es.forEach(e => {
      if (!e.isIntersecting || finale.dataset.done) return;
      finale.dataset.done = 1;
      cells.forEach((c, i) => {
        const lit = (i * 7919) % 5 < 3;
        if (!lit) return;
        state.paused ? c.classList.add("on") : setTimeout(() => c.classList.add("on"), (i % 26) * 60 + Math.floor(i / 26) * 30);
      });
    }), { threshold: 0.4 }).observe(finale);
  }

  /* ---------- Pitch mode (compact) ---------- */
  const dlg = $("#pitch");
  const P = { i: 0, playing: false, narrate: false, t0: 0, raf: 0, speaking: false, version: 0, opener: null };
  const el = id => document.getElementById(id);
  const strip = s => s.replace(/\([^)]*\)/g, "").replace(/\s+/g, " ").trim();
  const synth = window.speechSynthesis;
  function voices() {
    const sel = el("pitch-voice"); if (!synth) { sel.disabled = true; return; }
    const vs = synth.getVoices().filter(v => /^en/i.test(v.lang));
    const score = v => (/natural|premium|enhanced|neural/i.test(v.name) ? 10 : 0) + (/en-AU/i.test(v.lang) ? 3 : /en-GB/i.test(v.lang) ? 2 : 0);
    vs.sort((a, b) => score(b) - score(a));
    sel.innerHTML = vs.map(v => `<option value="${v.name}">${v.name} (${v.lang})</option>`).join("");
    el("pitch-status").textContent = vs.length ? "" : "No English voice found. Script stays on screen.";
  }
  if (synth) { voices(); synth.onvoiceschanged = voices; } else el("pitch-status").textContent = "Narration is not supported in this browser.";
  function speak() {
    if (!synth || !P.narrate) return;
    synth.cancel();
    const v = ++P.version, u = new SpeechSynthesisUtterance(strip(SCENES[P.i].script));
    const chosen = synth.getVoices().find(x => x.name === el("pitch-voice").value);
    if (chosen) u.voice = chosen;
    u.rate = 0.92; u.pitch = 1;
    P.speaking = true; Sound.duck(true);
    u.onend = u.onerror = () => { if (v !== P.version) return; P.speaking = false; Sound.duck(false); };
    synth.speak(u);
  }
  function stopSpeech() { P.version++; P.speaking = false; synth && synth.cancel(); Sound.duck(false); }
  function show(i) {
    stopSpeech();
    P.i = (i + SCENES.length) % SCENES.length;
    const s = SCENES[P.i], img = el("pitch-img");
    img.src = imgUrl(s.img); img.srcset = `${imgUrl(s.img, 800)} 800w, ${imgUrl(s.img)} 1600w`; img.alt = s.alt;
    img.style.animation = "none"; void img.offsetWidth; img.style.animation = "";
    el("pitch-kicker").textContent = s.kicker;
    el("pitch-title").textContent = s.title;
    el("pitch-script").textContent = s.script;
    el("pitch-count").textContent = `${P.i + 1} / ${SCENES.length}`;
    el("pitch-progress").style.width = "0";
    P.t0 = performance.now();
    playCue(s); Meter.set(s.control);
    for (const k in s.world) World.target[k] = s.world[k];
    if (P.playing) speak();
  }
  function tick(now) {
    if (!P.playing) return;
    const s = SCENES[P.i], k = Math.min(1, (now - P.t0) / (s.dur * 1000));
    el("pitch-progress").style.width = k * 100 + "%";
    if (k >= 1 && !P.speaking) { if (P.i === SCENES.length - 1) return setPlay(false); show(P.i + 1); }
    P.raf = requestAnimationFrame(tick);
  }
  function setPlay(on) {
    P.playing = on;
    el("pitch-play").setAttribute("aria-pressed", String(on));
    el("pitch-play").textContent = on ? "❚❚ Pause" : "▶ Play";
    cancelAnimationFrame(P.raf);
    if (on) { P.t0 = performance.now(); speak(); P.raf = requestAnimationFrame(tick); } else stopSpeech();
  }
  function open() {
    P.opener = document.activeElement;
    dlg.showModal();
    dlg.requestFullscreen && !reduced() && dlg.requestFullscreen().catch(() => {});
    show(0); el("pitch-play").focus();
    announce("Pitch mode opened. Use arrow keys to move between slides.");
  }
  function close() {
    setPlay(false);
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    dlg.close();
  }
  dlg.addEventListener("close", () => { setPlay(false); (P.opener || $("#pitch-open")).focus(); });
  $("#pitch-open").addEventListener("click", open);
  el("pitch-close").addEventListener("click", close);
  el("pitch-prev").addEventListener("click", () => show(P.i - 1));
  el("pitch-next").addEventListener("click", () => show(P.i + 1));
  el("pitch-play").addEventListener("click", () => setPlay(!P.playing));
  el("pitch-narrate").addEventListener("click", e => {
    P.narrate = !P.narrate; e.currentTarget.setAttribute("aria-pressed", String(P.narrate));
    P.narrate ? P.playing && speak() : stopSpeech();
  });
  el("pitch-voice").addEventListener("change", () => P.playing && speak());
  el("pitch-script-toggle").addEventListener("click", e => {
    const on = e.currentTarget.getAttribute("aria-pressed") !== "true";
    e.currentTarget.setAttribute("aria-pressed", String(on)); dlg.classList.toggle("no-script", !on);
  });
  dlg.addEventListener("keydown", e => {
    if (e.target.tagName === "SELECT") return;
    if (["ArrowRight", "PageDown"].includes(e.key)) { e.preventDefault(); show(P.i + 1); }
    else if (["ArrowLeft", "PageUp"].includes(e.key)) { e.preventDefault(); show(P.i - 1); }
    else if (e.key === " " && e.target === dlg) { e.preventDefault(); setPlay(!P.playing); }
  });
  if (location.hash === "#pitch") setTimeout(open, 300);
})();
