/* =========================================================================
   site.js: shared engine for every page.
   - Theme switch (follows system first, then remembers the user's choice)
   - Sound engine: Web Audio synthesis with compressor + reverb send
   - Living world: commit particles + contribution-grid bloom in 3 depth layers
   - HUD meter, reveals, pointer tilt, ghost-text typing, interactive quizzes
   No dependencies. Everything degrades to readable static HTML.
   ========================================================================= */
(() => {
  "use strict";
  const doc = document.documentElement;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reducedQuery = matchMedia("(prefers-reduced-motion: reduce)");
  const store = {
    get: k => { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: (k, v) => { try { localStorage.setItem(k, v); } catch (e) { /* private mode */ } },
  };
  const announce = msg => { const a = $("#announcer"); if (a) { a.textContent = ""; setTimeout(() => (a.textContent = msg), 50); } };

  /* ---------- Theme: light/dark switch with announced state ---------- */
  const themeBtn = $("#theme-toggle");
  function syncTheme() {
    const dark = doc.dataset.theme !== "light";
    themeBtn.setAttribute("aria-pressed", String(dark));
    themeBtn.querySelector(".sr-only").textContent = "Dark mode";
    themeBtn.title = dark ? "Dark mode is on. Switch to light mode" : "Light mode is on. Switch to dark mode";
  }
  themeBtn.addEventListener("click", () => {
    doc.dataset.theme = doc.dataset.theme === "light" ? "dark" : "light";
    store.set("gh700-theme", doc.dataset.theme);
    syncTheme();
    announce(doc.dataset.theme === "light" ? "Light mode on" : "Dark mode on");
    Sound.click();
  });
  syncTheme();

  /* ---------- Sound engine: six designed voices in one reverberant space ---------- */
  const Sound = {
    ctx: null, master: null, wet: null, on: false, bed: null,
    init() {
      if (this.ctx) return;
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      const ctx = (this.ctx = new AC());
      const comp = ctx.createDynamicsCompressor();
      this.master = ctx.createGain();
      this.master.gain.value = 0.55;
      this.master.connect(comp).connect(ctx.destination);
      // Synthetic impulse response: decaying stereo noise = a soft, wide "server hall".
      const len = ctx.sampleRate * 3, ir = ctx.createBuffer(2, len, ctx.sampleRate);
      for (let c = 0; c < 2; c++) {
        const d = ir.getChannelData(c);
        for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len) ** 2.6;
      }
      const verb = ctx.createConvolver();
      verb.buffer = ir;
      this.wet = ctx.createGain();
      this.wet.gain.value = 0.4;
      this.wet.connect(verb).connect(this.master);
    },
    // Enveloped oscillator: the building block of every cue.
    tone(freq, dur, { type = "sine", vol = 0.18, attack = 0.005, at = 0, glideTo, send = 0.3 } = {}) {
      if (!this.on || !this.ctx) return;
      const t = this.ctx.currentTime + at, o = this.ctx.createOscillator(), g = this.ctx.createGain();
      o.type = type;
      o.frequency.setValueAtTime(freq, t);
      if (glideTo) o.frequency.exponentialRampToValueAtTime(glideTo, t + dur);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(vol, t + attack);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.connect(g).connect(this.master);
      const s = this.ctx.createGain();
      s.gain.value = send;
      g.connect(s).connect(this.wet);
      o.start(t);
      o.stop(t + dur + 0.05);
    },
    // Filtered noise: keystrokes, static, glitch tears.
    noise(dur, { freq = 2000, q = 1, vol = 0.12, at = 0, type = "bandpass" } = {}) {
      if (!this.on || !this.ctx) return;
      const ctx = this.ctx, t = ctx.currentTime + at;
      const buf = ctx.createBuffer(1, Math.max(1, ctx.sampleRate * dur), ctx.sampleRate);
      const d = buf.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      const src = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
      src.buffer = buf; f.type = type; f.frequency.value = freq; f.Q.value = q;
      g.gain.setValueAtTime(vol, t);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      src.connect(f).connect(g).connect(this.master);
      src.start(t);
    },
    // Voice 1 — opening motif: a "commit" ping that rises a fifth (the branch begins).
    motif() { this.tone(659.25, 0.35, { type: "triangle", vol: 0.14 }); this.tone(987.77, 0.6, { at: 0.18, vol: 0.12, send: 0.5 }); },
    // Voice 2 — disruption: the rogue branch. Detuned saw dive + static tear.
    disrupt() {
      this.tone(420, 1.4, { type: "sawtooth", vol: 0.08, glideTo: 70, send: 0.4 });
      this.tone(433, 1.4, { type: "square", vol: 0.04, glideTo: 66 });
      this.noise(0.5, { freq: 3200, q: 0.6, vol: 0.12 });
    },
    // Voice 3 — ambient bed: warm detuned pad with a soft "keystroke" pulse.
    startBed() {
      if (!this.on || this.bed || !this.ctx) return;
      const ctx = this.ctx, g = ctx.createGain(), lp = ctx.createBiquadFilter();
      lp.type = "lowpass"; lp.frequency.value = 520;
      const lfo = ctx.createOscillator(), depth = ctx.createGain();
      lfo.frequency.value = 0.06; depth.gain.value = 220;
      lfo.connect(depth).connect(lp.frequency); lfo.start();
      g.gain.value = 0.0001;
      g.gain.exponentialRampToValueAtTime(0.045, ctx.currentTime + 3);
      const oscs = [110, 110.6, 164.8, 220.4].map(f => {
        const o = ctx.createOscillator(); o.type = f > 200 ? "triangle" : "sawtooth"; o.frequency.value = f; o.connect(lp); o.start(); return o;
      });
      lp.connect(g).connect(this.master);
      const send = ctx.createGain(); send.gain.value = 0.5; g.connect(send).connect(this.wet);
      // Pulse: two soft key taps, like someone typing with intent.
      const loop = setInterval(() => {
        if (document.hidden) return;
        this.noise(0.03, { freq: 4200, q: 4, vol: 0.05 });
        this.noise(0.03, { freq: 3600, q: 4, vol: 0.035, at: 0.16 });
      }, 1600);
      this.bed = { g, oscs: [...oscs, lfo], loop };
    },
    stopBed() {
      if (!this.bed) return;
      clearInterval(this.bed.loop);
      const t = this.ctx.currentTime;
      this.bed.g.gain.setTargetAtTime(0.0001, t, 0.4);
      const oscs = this.bed.oscs; setTimeout(() => oscs.forEach(o => o.stop()), 1500);
      this.bed = null;
    },
    duck(on) { if (this.bed) this.bed.g.gain.setTargetAtTime(on ? 0.012 : 0.045, this.ctx.currentTime, 0.3); },
    // Voice 4 — scene-change accent: a glassy bell, pitch follows the act.
    accent(i = 0) { const scale = [523.25, 587.33, 659.25, 783.99, 880, 1046.5]; this.tone(scale[i % scale.length], 1.6, { vol: 0.07, send: 0.7 }); },
    // Voice 5 — interaction feedback: crisp key click; right/wrong variants.
    click() { this.noise(0.04, { freq: 5000, q: 3, vol: 0.08 }); },
    right() { this.tone(880, 0.25, { type: "triangle", vol: 0.1 }); this.tone(1318.5, 0.5, { at: 0.09, vol: 0.09, send: 0.5 }); },
    wrong() { this.tone(220, 0.35, { type: "square", vol: 0.05, glideTo: 180 }); },
    // Voice 6 — finale: resolved A major add9 chord, staggered with long reverb.
    chord(freqs = [220, 277.18, 329.63, 440, 493.88, 659.25]) {
      freqs.forEach((f, i) => this.tone(f, 5.5, { type: i % 2 ? "triangle" : "sine", vol: 0.065, attack: 1.2, at: i * 0.18, send: 0.65 }));
    },
    enable(on) {
      this.on = on;
      if (on) { this.init(); this.ctx && this.ctx.resume(); this.startBed(); } else this.stopBed();
      const b = $("#sound-toggle");
      b.setAttribute("aria-pressed", String(on));
      b.title = on ? "Sound is on. Mute" : "Sound is off. Turn on sound";
    },
  };
  window.Sound = Sound;
  $("#sound-toggle").addEventListener("click", () => {
    Sound.enable(!Sound.on);
    announce(Sound.on ? "Sound on" : "Sound off");
    Sound.click();
  });
  Sound.enable(false);

  /* ---------- Motion control: system preference or HUD pause button ---------- */
  const motionBtn = $("#motion-toggle");
  const state = { paused: reducedQuery.matches || store.get("gh700-motion") === "off" };
  function syncMotion() {
    doc.classList.toggle("paused", state.paused);
    motionBtn.setAttribute("aria-pressed", String(state.paused));
    motionBtn.querySelector(".sr-only").textContent = "Pause motion";
    motionBtn.title = state.paused ? "Motion paused. Resume motion" : "Pause motion";
  }
  motionBtn.addEventListener("click", () => {
    state.paused = !state.paused;
    store.set("gh700-motion", state.paused ? "off" : "on");
    syncMotion();
    announce(state.paused ? "Motion paused" : "Motion resumed");
    if (!state.paused) World.start();
  });
  syncMotion();
  window.GH = { state, announce, store, reduced: () => reducedQuery.matches };

  /* ---------- Living world: commits drifting up through three depth layers ---------- */
  const World = (() => {
    const cv = $("#world"), ctx = cv.getContext("2d");
    const body = document.body;
    const world = { hue: +body.dataset.hue || 168, energy: +body.dataset.energy || 1, density: 1, glitch: 0 };
    const target = { ...world };
    let W = 0, H = 0, dpr = 1, running = false, last = performance.now();
    const count = () => (innerWidth < 700 ? 600 : 1600);
    let P = [];
    const blooms = []; // contribution-grid squares lighting up
    function resize() {
      dpr = Math.min(2, devicePixelRatio || 1);
      W = innerWidth; H = innerHeight;
      cv.width = W * dpr; cv.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (P.length !== count()) P = Array.from({ length: count() }, () => ({
        x: Math.random(), y: Math.random(), z: Math.random() ** 2, ph: Math.random() * 6.28, u: Math.random(), sq: Math.random() < 0.18,
      }));
      if (!running) draw(performance.now(), true);
    }
    function bloom(n = 18, x = Math.random(), y = Math.random()) {
      for (let i = 0; i < n; i++) blooms.push({ x: x + (Math.random() - 0.5) * 0.25, y: y + (Math.random() - 0.5) * 0.2, t: 0, life: 1.6 + Math.random() * 1.4, s: 6 + Math.random() * 8 });
    }
    function draw(now, once) {
      const dt = Math.min(0.05, (now - last) / 1000); last = now;
      for (const k in world) world[k] += (target[k] - world[k]) * Math.min(1, dt * 1.8);
      const light = doc.dataset.theme === "light";
      ctx.clearRect(0, 0, W, H);
      // Deep atmosphere: two radial glows whose hue follows the story.
      const g = ctx.createRadialGradient(W * 0.75, H * 0.25, 0, W * 0.75, H * 0.25, Math.max(W, H) * 0.8);
      g.addColorStop(0, `hsla(${world.hue} 90% ${light ? 70 : 40}% / ${light ? 0.35 : 0.32})`);
      g.addColorStop(1, "transparent");
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      const g2 = ctx.createRadialGradient(W * 0.1, H * 0.9, 0, W * 0.1, H * 0.9, Math.max(W, H) * 0.6);
      g2.addColorStop(0, `hsla(${(world.hue + 140) % 360} 90% ${light ? 70 : 45}% / ${light ? 0.22 : 0.2})`);
      g2.addColorStop(1, "transparent");
      ctx.fillStyle = g2; ctx.fillRect(0, 0, W, H);

      const sy = scrollY, t = now / 1000;
      for (const p of P) {
        if (p.u > world.density) continue;
        const depth = 0.3 + p.z * 0.7; // three bands emerge from z: far, mid, near
        // Physics native to this world: data rising like commits up a graph, swaying with "energy".
        if (!once) p.y = (p.y - dt * 0.012 * depth * world.energy + 1) % 1;
        let x = p.x * W + Math.sin(t * 0.6 + p.ph) * 10 * depth * world.energy;
        let y = (((p.y * H - sy * 0.08 * depth) % H) + H) % H;
        if (world.glitch > 0.05 && p.u < world.glitch * 0.4) x += (Math.random() - 0.5) * 40 * world.glitch; // rogue tear
        const size = p.sq ? 2 + 4 * depth : 1 + 2.2 * depth;
        const hue = p.u < world.glitch * 0.5 ? 350 : world.hue + (p.z - 0.5) * 30;
        ctx.globalAlpha = light ? 0.25 + 0.5 * depth : 0.2 + 0.7 * depth;
        ctx.fillStyle = `hsl(${hue} 85% ${light ? 30 + 15 * depth : 55 + 25 * depth}%)`;
        if (p.sq) ctx.fillRect(x, y, size, size); // contribution squares
        else { ctx.beginPath(); ctx.arc(x, y, size * 0.6, 0, 6.283); ctx.fill(); } // commit dots
      }
      // Contribution-grid blooms: squares that glow up then fade.
      for (let i = blooms.length - 1; i >= 0; i--) {
        const b = blooms[i]; b.t += dt;
        if (b.t > b.life) { blooms.splice(i, 1); continue; }
        const a = Math.sin((b.t / b.life) * Math.PI);
        ctx.globalAlpha = a * (light ? 0.6 : 0.85);
        ctx.fillStyle = `hsl(${world.hue} 90% ${light ? 35 : 65}%)`;
        ctx.shadowColor = `hsl(${world.hue} 90% 60%)`; ctx.shadowBlur = light ? 0 : 16;
        ctx.fillRect(Math.round(b.x * W / 18) * 18, Math.round(b.y * H / 18) * 18, b.s, b.s);
        ctx.shadowBlur = 0;
      }
      ctx.globalAlpha = 1;
      if (!once && !state.paused && !document.hidden) requestAnimationFrame(draw);
      else running = false;
    }
    function start() {
      if (running || state.paused) { if (state.paused) draw(performance.now(), true); return; }
      running = true; last = performance.now(); requestAnimationFrame(draw);
    }
    addEventListener("resize", resize, { passive: true });
    document.addEventListener("visibilitychange", () => !document.hidden && start());
    resize(); start();
    // Idle blooms keep the world breathing.
    setInterval(() => !state.paused && !document.hidden && bloom(8), 3500);
    return { world, target, bloom, start, redraw: () => draw(performance.now(), true) };
  })();
  window.World = World;
  new MutationObserver(() => state.paused && World.redraw()).observe(doc, { attributes: true, attributeFilter: ["data-theme"] });

  /* ---------- HUD meter: "human control" dial (illustrative) ---------- */
  const meter = $(".meter"), meterVal = $("#meter-value");
  const Meter = {
    set(v) {
      v = Math.round(Math.max(0, Math.min(100, v)));
      meter.style.setProperty("--meter", v);
      meterVal.textContent = v + "%";
      meter.classList.toggle("is-low", v < 35);
    },
  };
  window.Meter = Meter;
  Meter.set(+document.body.dataset.control || 60);

  /* ---------- Reveals, count-ups, pointer tilt ---------- */
  doc.classList.add("anim");
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add("is-in");
    $$("[data-count]", e.target).forEach(countUp);
    $$(".ghost", e.target).forEach(ghostType);
    if (e.target.matches(".hero, .act")) World.bloom(12);
  }), { threshold: 0.2 });
  $$(".act, .hero, .prose, .objectives").forEach(el => io.observe(el));

  function countUp(el) {
    if (el.dataset.done) return; el.dataset.done = 1;
    const end = +el.dataset.count, dec = +(el.dataset.dec || 0), dur = 1400, t0 = performance.now();
    if (state.paused) { el.textContent = end.toFixed(dec); return; }
    (function step(now) {
      const k = Math.min(1, (now - t0) / dur), e = 1 - (1 - k) ** 3;
      el.textContent = (end * e).toFixed(dec);
      if (k < 1) requestAnimationFrame(step);
    })(t0);
  }

  // Pointer tilt for artwork frames (fine pointers only).
  if (matchMedia("(pointer: fine)").matches) {
    $$(".art").forEach(a => {
      a.addEventListener("pointermove", e => {
        if (state.paused) return;
        const r = a.getBoundingClientRect();
        a.style.setProperty("--ry", ((e.clientX - r.left) / r.width - 0.5) * 6 + "deg");
        a.style.setProperty("--rx", -((e.clientY - r.top) / r.height - 0.5) * 6 + "deg");
      });
      a.addEventListener("pointerleave", () => { a.style.setProperty("--rx", "0deg"); a.style.setProperty("--ry", "0deg"); });
    });
  }

  /* ---------- Ghost-text typing: typed text, then a suggestion is "accepted" ---------- */
  // Markup: <span class="ghost" data-suggest="rest of line">typed part</span>
  // Screen readers get the full sentence via a hidden copy; visuals are aria-hidden.
  $$(".ghost").forEach(el => {
    const typed = el.textContent, sug = el.dataset.suggest || "";
    el.dataset.full = typed + sug;
    el.innerHTML = "";
    const sr = document.createElement("span"); sr.className = "sr-only"; sr.textContent = typed + sug;
    const vis = document.createElement("span"); vis.setAttribute("aria-hidden", "true");
    vis.innerHTML = `<span class="ghost__typed"></span><span class="ghost__suggest"></span>`;
    vis.firstChild.textContent = typed; vis.lastChild.textContent = sug;
    el.append(sr, vis);
  });
  function ghostType(el) {
    if (el.dataset.done) return; el.dataset.done = 1;
    const vis = el.lastChild, typedEl = vis.firstChild, sugEl = vis.lastChild;
    const typed = el.dataset.full.slice(0, el.dataset.full.length - (el.dataset.suggest || "").length);
    if (state.paused) { sugEl.classList.add("is-accepted"); return; }
    typedEl.textContent = ""; sugEl.style.visibility = "hidden";
    let i = 0;
    const iv = setInterval(() => {
      typedEl.textContent = typed.slice(0, ++i);
      if (i % 3 === 0) Sound.noise(0.02, { freq: 4800, q: 5, vol: 0.03 });
      if (i >= typed.length) {
        clearInterval(iv);
        sugEl.style.visibility = "visible";
        const hint = document.createElement("span"); hint.className = "ghost__hint"; hint.textContent = "Tab"; vis.append(hint);
        setTimeout(() => { sugEl.classList.add("is-accepted"); hint.remove(); typedEl.classList.add("done"); Sound.right(); World.bloom(10); }, 1300);
      }
    }, 45);
  }

  /* ---------- Quizzes: buttons with feedback; explanation stays in the DOM ---------- */
  // Markup: <ol class="quiz"><li><p>Q</p><ul class="opts"><li>A</li><li data-correct>B</li></ul><p class="why">…</p></li></ol>
  $$(".quiz > li").forEach(q => {
    const why = $(".why", q); if (why) why.dataset.hidden = "";
    $$(".opts > li", q).forEach(li => {
      const b = document.createElement("button"); b.type = "button";
      b.textContent = li.textContent; li.textContent = ""; li.append(b);
      b.addEventListener("click", () => {
        const ok = li.hasAttribute("data-correct");
        b.dataset.state = ok ? "right" : "wrong";
        ok ? Sound.right() : Sound.wrong();
        if (ok) { why && delete why.dataset.hidden; World.bloom(14); }
        announce(ok ? "Correct. " + (why ? why.textContent : "") : "Not this one. Try again.");
      });
    });
  });

  // Remember the user's place when they return to a chapter from the home page.
  document.dispatchEvent(new CustomEvent("gh:ready"));
})();
