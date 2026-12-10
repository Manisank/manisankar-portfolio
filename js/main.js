// Renders js/data.js into the page and runs all the motion.
(function () {
  const D = window.PORTFOLIO;
  const P = D.profile;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const systemReduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const reduceMotion = systemReduce && !document.documentElement.classList.contains("force-motion");
  const finePointer = matchMedia("(pointer: fine)").matches;
  const hasGsap = !!(window.gsap && window.ScrollTrigger);
  if (hasGsap) gsap.registerPlugin(ScrollTrigger);

  /* =========================================================
     1. RENDER CONTENT
     ========================================================= */
  $("#hero-loc").textContent = P.location;
  $("#hero-headline").innerHTML = esc(P.headline).replace("decisions", "<strong>decisions</strong>");
  const avail = $("#hero-avail");
  if (P.availability) avail.lastElementChild.textContent = P.availability;
  else avail.hidden = true;
  ["#hero-photo", "#about-photo"].forEach((id) => ($(id).src = P.photo));
  ["#cta-linkedin", "#contact-linkedin"].forEach((id) => ($(id).href = P.linkedin));
  ["#cta-github", "#contact-github"].forEach((id) => ($(id).href = P.github));
  ["#resume-top", "#contact-resume"].forEach((id) => ($(id).href = P.resume));
  $("#email-text").textContent = P.email;
  $("#about-body").innerHTML = P.about.map((p) => `<p>${esc(p)}</p>`).join("");
  $("#year").textContent = new Date().getFullYear();

  // hero name: first word on line one, the rest on line two, split into letters
  const heroName = $("#hero-name");
  const nameWords = P.name.split(" ");
  heroName.setAttribute("aria-label", P.name);
  heroName.innerHTML = [nameWords[0], nameWords.slice(1).join(" ")]
    .map((line) => `<span class="hero__line" aria-hidden="true">${[...line].map((c) => `<span class="char">${c === " " ? "&nbsp;" : esc(c)}</span>`).join("")}</span>`)
    .join("");

  // marquee (list doubled so the loop is seamless)
  const tech = [...new Set(D.skills.flatMap((g) => g.items))];
  $("#marquee").innerHTML = [...tech, ...tech].map((t) => `<span>${esc(t)}</span>`).join("");
  const techRev = [...tech].reverse();
  $("#marquee-rev").innerHTML = [...techRev, ...techRev].map((t) => `<span>${esc(t)}</span>`).join("");

  // stats
  $("#stats").innerHTML = D.highlights
    .map((h) => `<div><dt><span class="count" data-to="${esc(h.value)}">${esc(h.value)}</span><small>${esc(h.unit)}</small></dt><dd>${esc(h.label)}</dd></div>`)
    .join("");

  // education
  const E = D.education;
  $("#edu").innerHTML = `
    <strong>🎓 ${esc(E.degree)}</strong>
    <span>${esc(E.school)} · ${esc(E.period)}</span>
    <span>${esc(E.detail)}</span>
    <div class="certs">${D.certifications.map((c) => `<span class="chip">${esc(c)}</span>`).join("")}</div>`;

  // projects: featured first, then the rest, all in one stacking deck
  const linkHtml = (p) => {
    const L = p.links || {};
    const out = [];
    if (L.demo) out.push(`<a href="${esc(L.demo)}" target="_blank" rel="noopener">Live demo ↗</a>`);
    if (L.code) out.push(`<a href="${esc(L.code)}" target="_blank" rel="noopener">Code ↗</a>`);
    if (L.article) out.push(`<a href="${esc(L.article)}" target="_blank" rel="noopener">Write-up ↗</a>`);
    return out.join("");
  };
  const stackHtml = (p) => `<div class="stack">${(p.stack || []).map((s) => `<span>${esc(s)}</span>`).join("")}</div>`;
  const orderedProjects = [...D.projects.filter((p) => p.featured), ...D.projects.filter((p) => !p.featured)];

  $("#projects").innerHTML = orderedProjects
    .map((p, i) => `
    <article class="card${p.featured ? " card--featured" : ""}" style="--i:${i}" data-tags="${esc((p.tags || []).join("|"))}">
      <div class="card__in">
        <div class="card__main">
          <span class="card__num" aria-hidden="true">${String(i + 1).padStart(2, "0")}</span>
          ${p.featured ? '<span class="card__badge">★ Featured</span>' : ""}
          <div class="card__meta"><span>${esc(p.org)}</span><span>${esc(p.period)}</span></div>
          <h3>${esc(p.title)}</h3>
          <p class="card__problem">${esc(p.problem)}</p>
          <p class="card__impact">${esc(p.impact)}</p>
          <div class="card__foot">
            ${stackHtml(p)}
            ${linkHtml(p) ? `<div class="links">${linkHtml(p)}</div>` : ""}
            ${p.confidential ? '<p class="private">🔒 Client work · code is private</p>' : ""}
          </div>
        </div>
        <ol class="steps">${(p.approach || []).map((a) => `<li>${esc(a)}</li>`).join("")}</ol>
      </div>
    </article>`)
    .join("");

  // filters
  const tags = ["All", ...new Set(D.projects.flatMap((p) => p.tags || []))];
  const filters = $("#filters");
  filters.innerHTML = tags.map((t, i) => `<button type="button" aria-pressed="${i === 0}">${esc(t)}</button>`).join("");
  filters.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    filters.querySelectorAll("button").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
    const t = b.textContent;
    const shown = [];
    $$("#projects [data-tags]").forEach((el) => {
      el.hidden = t !== "All" && !el.dataset.tags.split("|").includes(t);
      if (!el.hidden) shown.push(el);
    });
    shown.forEach((el, i) => el.style.setProperty("--i", i));
    if (hasGsap && !reduceMotion) {
      gsap.fromTo(shown.map((el) => el.firstElementChild), { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, stagger: 0.07, ease: "power3.out", overwrite: true });
      buildDeck();
    }
    if (hasGsap) ScrollTrigger.refresh();
  });

  // experience
  $("#timeline").innerHTML = D.experience
    .map((x) => `
    <li>
      <div class="when"><b>${esc(x.period)}</b>${esc(x.place)}</div>
      <div>
        <h3>${esc(x.role)}</h3>
        <p class="co">${esc(x.company)}</p>
        <ul>${x.points.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>
      </div>
    </li>`)
    .join("");

  // skills
  $("#skill-groups").innerHTML = D.skills
    .map((g) => `<div><h3>${esc(g.group)}<small>${g.items.length}</small></h3><ul>${g.items.map((i) => `<li>${esc(i)}</li>`).join("")}</ul></div>`)
    .join("");
  if (D.learning && D.learning.length) {
    const learning = $("#learning");
    learning.hidden = false;
    learning.innerHTML = `<b>Learning now</b>${D.learning.map((l) => `<span class="chip chip--live"><span class="dot" aria-hidden="true"></span>${esc(l)}</span>`).join("")}`;
  }

  // updates
  const fmt = (d) => {
    const [y, m] = d.split("-");
    return m ? new Date(+y, +m - 1).toLocaleString("en", { month: "short", year: "numeric" }) : y;
  };
  $("#log").innerHTML = D.updates
    .map((u, i) => `<li><time datetime="${esc(u.date)}">${esc(fmt(u.date))}</time>
      <span>${u.link ? `<a href="${esc(u.link)}" target="_blank" rel="noopener">${esc(u.title)}</a>` : esc(u.title)}${i === 0 ? '<span class="new">NEW</span>' : ""}</span></li>`)
    .join("");

  // copy email
  $("#copy-email").addEventListener("click", async () => {
    const toast = $("#toast");
    try {
      await navigator.clipboard.writeText(P.email);
      toast.textContent = "✓ Email copied. Talk soon!";
    } catch {
      toast.textContent = "Your browser blocked copying. The address is " + P.email;
    }
    setTimeout(() => (toast.textContent = ""), 3500);
  });

  // Reduced motion is respected by default; this lets a visitor opt back in.
  if (systemReduce) {
    const motionBtn = $("#motion-btn");
    motionBtn.hidden = false;
    motionBtn.textContent = reduceMotion ? "▶ Turn animations on" : "■ Turn animations off";
    motionBtn.addEventListener("click", () => {
      try { reduceMotion ? localStorage.setItem("motion", "on") : localStorage.removeItem("motion"); } catch {}
      location.reload();
    });
  }

  // in-page links glide (CSS smooth scrolling fights with ScrollTrigger pinning)
  document.addEventListener("click", (e) => {
    const a = e.target.closest('a[href^="#"]');
    const target = a && a.getAttribute("href").length > 1 && $(a.getAttribute("href"));
    if (!target) return;
    e.preventDefault();
    const top = a.getAttribute("href") === "#top" ? 0 : target.getBoundingClientRect().top + scrollY - 72;
    scrollTo({ top, behavior: reduceMotion ? "auto" : "smooth" });
  });

  /* =========================================================
     2. THEMES
     ========================================================= */
  const root = document.documentElement;
  const themeBtn = $("#theme-btn");
  const themeMenu = $("#theme-menu");
  const markTheme = () => $$("[data-set]", themeMenu).forEach((b) => b.setAttribute("aria-checked", String(b.dataset.set === root.dataset.theme)));
  markTheme();
  themeBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    themeMenu.hidden = !themeMenu.hidden;
    themeBtn.setAttribute("aria-expanded", String(!themeMenu.hidden));
  });
  document.addEventListener("click", (e) => {
    if (!e.target.closest("#themes")) { themeMenu.hidden = true; themeBtn.setAttribute("aria-expanded", "false"); }
  });
  function setTheme(name, x, y) {
    const apply = () => {
      root.dataset.theme = name;
      try { localStorage.setItem("theme", name); } catch {}
      markTheme();
      field.refreshColors();
    };
    if (!document.startViewTransition || reduceMotion) return apply();
    // New theme opens as a circle from where you clicked.
    document.startViewTransition(apply).ready.then(() => {
      const r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
      root.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] },
        { duration: 750, easing: "cubic-bezier(.7,0,.2,1)", pseudoElement: "::view-transition-new(root)" }
      );
    });
  }
  themeMenu.addEventListener("click", (e) => {
    const b = e.target.closest("[data-set]");
    if (!b) return;
    themeMenu.hidden = true;
    themeBtn.setAttribute("aria-expanded", "false");
    const r = b.getBoundingClientRect();
    setTheme(b.dataset.set, e.clientX || r.left + r.width / 2, e.clientY || r.top + r.height / 2);
  });

  /* =========================================================
     3. TEXT EFFECTS: scramble, typed roles, word masks, weight wave
     ========================================================= */
  const GLYPHS = "!<>-_\\/[]{}=+*^?#01アイウエカキ";
  function scramble(el) {
    if (reduceMotion || !el) return;
    const final = el.dataset.final || el.textContent;
    el.dataset.final = final;
    let frame = 0;
    const total = 24;
    cancelAnimationFrame(el._raf);
    const tick = () => {
      const revealed = Math.floor((frame / total) * final.length);
      el.textContent = final
        .split("")
        .map((ch, i) => (i < revealed || ch === " " ? ch : GLYPHS[(Math.random() * GLYPHS.length) | 0]))
        .join("");
      if (frame++ < total) el._raf = requestAnimationFrame(tick);
      else el.textContent = final;
    };
    tick();
  }

  async function typeRoles() {
    const el = $("#typed");
    const roles = P.roles && P.roles.length ? P.roles : [P.role];
    if (reduceMotion) { el.textContent = roles[0]; return; }
    let i = 0;
    while (true) {
      const word = roles[i % roles.length];
      for (let n = 1; n <= word.length; n++) { el.textContent = word.slice(0, n); await wait(55); }
      await wait(1800);
      for (let n = word.length; n >= 0; n--) { el.textContent = word.slice(0, n); await wait(28); }
      await wait(250);
      i++;
    }
  }

  function splitWords(h) {
    h.setAttribute("aria-label", h.textContent);
    h.innerHTML = h.textContent
      .split(" ")
      .map((w) => `<span class="w" aria-hidden="true"><span class="wi">${esc(w)}</span></span>`)
      .join(" ");
    return $$(".wi", h);
  }

  // Letters of the hero name thin out near the pointer (variable font weight).
  function weightWave() {
    const chars = $$(".char", heroName);
    const REST = 800, THIN = 220, RADIUS = 240;
    const state = chars.map(() => ({ w: REST, x: 0, y: 0 }));
    const measure = () => chars.forEach((c, i) => {
      const r = c.getBoundingClientRect();
      state[i].x = r.left + r.width / 2;
      state[i].y = r.top + r.height / 2 + scrollY;
    });
    let mx = -9999, my = -9999, raf = 0;
    const tick = () => {
      let moving = false;
      chars.forEach((c, i) => {
        const s = state[i];
        const d = Math.hypot(mx - s.x, my + scrollY - s.y);
        const k = Math.max(0, 1 - d / RADIUS);
        const target = REST - (REST - THIN) * k * k;
        s.w += (target - s.w) * 0.14;
        if (Math.abs(target - s.w) > 0.5) moving = true;
        c.style.fontVariationSettings = `"wght" ${s.w.toFixed(0)}`;
      });
      raf = moving ? requestAnimationFrame(tick) : 0;
    };
    const kick = () => { if (!raf) raf = requestAnimationFrame(tick); };
    const hero = $(".hero");
    hero.addEventListener("pointermove", (e) => { mx = e.clientX; my = e.clientY; kick(); });
    hero.addEventListener("pointerleave", () => { mx = my = -9999; kick(); });
    measure();
    addEventListener("resize", measure);
    if (document.fonts) document.fonts.ready.then(measure);
  }

  /* =========================================================
     4. PARTICLE FIELD: one cloud, re-embedded per section
     Each section names a shape (data-shape). Going there morphs
     every point to its new position on the GPU.
     ========================================================= */
  const field = (() => {
    const canvas = $("#field");
    const noop = { start() {}, ignite() {}, refreshColors() {}, n: 0 };
    const gl = canvas.getContext("webgl", { alpha: true, premultipliedAlpha: true, antialias: false, powerPreference: "low-power" });
    if (!gl) { canvas.remove(); $("#hud").remove(); return noop; }
    // A lost GPU context paints the canvas white in some browsers, so drop the layer.
    let dead = false;
    canvas.addEventListener("webglcontextlost", () => { dead = true; canvas.hidden = true; $("#hud").hidden = true; root.classList.remove("has-field"); });
    root.classList.add("has-field");

    const VERT = `
      attribute vec4 aFrom; attribute vec4 aTo; attribute float aSeed;
      uniform float uT, uAng, uTilt, uAspect, uSize, uTime;
      uniform vec2 uMouse;
      varying float vC; varying float vD;
      void main() {
        float k = clamp(uT * 1.5 - aSeed * 0.5, 0.0, 1.0);
        k = k * k * (3.0 - 2.0 * k);
        vec4 p = mix(aFrom, aTo, k);
        vec3 q = p.xyz;
        // points swirl on the way between shapes, then settle and breathe
        q.xy += vec2(-q.y, q.x) * sin(k * 3.14159) * (aSeed - 0.5) * 0.9;
        q += 0.008 * vec3(sin(uTime * 0.7 + aSeed * 40.0), cos(uTime * 0.6 + aSeed * 70.0), sin(uTime * 0.5 + aSeed * 90.0));
        float c = cos(uAng), s = sin(uAng);
        q = vec3(c * q.x + s * q.z, q.y, -s * q.x + c * q.z);
        float ct = cos(uTilt), st = sin(uTilt);
        q = vec3(q.x, ct * q.y - st * q.z, st * q.y + ct * q.z);
        float w = 1.0 / (1.0 + clamp(q.z, -1.6, 1.6) * 0.35);
        vec2 n = q.xy * w;
        vec2 d = n - uMouse;
        n += d * 0.3 * exp(-dot(d, d) / 0.05);
        gl_Position = vec4(n.x / uAspect, n.y, 0.0, 1.0);
        gl_PointSize = uSize * w * (0.65 + aSeed * 0.9);
        vC = p.w; vD = clamp(w * 0.9 - 0.1, 0.25, 1.0);
      }`;
    const FRAG = `
      precision mediump float;
      uniform vec3 uA, uB; uniform float uAlpha;
      varying float vC; varying float vD;
      void main() {
        float a = smoothstep(0.5, 0.12, length(gl_PointCoord - 0.5)) * uAlpha * vD;
        gl_FragColor = vec4(mix(uB, uA, vC) * a, a);
      }`;
    const compile = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return s; };
    const prog = gl.createProgram();
    gl.attachShader(prog, compile(gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) { canvas.remove(); $("#hud").remove(); return noop; }
    gl.useProgram(prog);
    const u = {};
    ["uT", "uAng", "uTilt", "uAspect", "uSize", "uTime", "uMouse", "uA", "uB", "uAlpha"].forEach((n) => (u[n] = gl.getUniformLocation(prog, n)));

    const N = innerWidth < 760 ? 3000 : 7000;
    const seeds = Float32Array.from({ length: N }, () => Math.random());
    const makeBuf = (name, size, data) => {
      const b = gl.createBuffer();
      const loc = gl.getAttribLocation(prog, name);
      gl.bindBuffer(gl.ARRAY_BUFFER, b);
      gl.bufferData(gl.ARRAY_BUFFER, data, gl.DYNAMIC_DRAW);
      gl.enableVertexAttribArray(loc);
      gl.vertexAttribPointer(loc, size, gl.FLOAT, false, 0, 0);
      return b;
    };
    let from = new Float32Array(N * 4), to = new Float32Array(N * 4);
    const bufFrom = makeBuf("aFrom", 4, from), bufTo = makeBuf("aTo", 4, to);
    makeBuf("aSeed", 1, seeds);
    gl.enable(gl.BLEND);
    gl.clearColor(0, 0, 0, 0);

    /* ---------- shapes: every one returns x, y, z, colour for N points.
       World units: y runs -1..1, x runs -aspect..aspect. ---------- */
    let aspect = innerWidth / innerHeight;
    const rnd = Math.random;
    const gauss = () => Math.sqrt(-2 * Math.log(1 - rnd())) * Math.cos(6.2832 * rnd());
    const fill = (fn) => {
      const out = new Float32Array(N * 4);
      for (let i = 0; i < N; i++) out.set(fn(i), i * 4);
      return out;
    };
    let textPts = null;
    function sampleText(word) {
      const c = document.createElement("canvas");
      c.width = 900; c.height = 300;
      const x = c.getContext("2d", { willReadFrequently: true });
      x.font = '800 240px "Bricolage Grotesque", "Segoe UI", sans-serif';
      x.textAlign = "center"; x.textBaseline = "middle";
      x.fillStyle = "#fff";
      x.fillText(word, 450, 150);
      const d = x.getImageData(0, 0, 900, 300).data;
      const pts = [];
      for (let py = 0; py < 300; py += 2) for (let px = 0; px < 900; px += 2) if (d[(py * 900 + px) * 4 + 3] > 128) pts.push(px / 450 - 1, 1 - py / 150);
      return pts;
    }
    const SHAPES = {
      galaxy: {
        label: "spiral_galaxy", tilt: 1.08, spin: 0.06, alpha: 0.95,
        make: (R) => fill(() => {
          const r = Math.pow(rnd(), 0.65) * 1.9 * R;
          const a = ((rnd() * 3) | 0) * 2.094 + r * 2.1 / R + gauss() * 0.28;
          return [Math.cos(a) * r, gauss() * 0.05 * (2 - r / R), Math.sin(a) * r, r / (1.9 * R)];
        })
      },
      clusters: {
        label: "k_means(k=5)", tilt: 0.3, spin: 0.09, alpha: 0.5,
        make: (R) => fill((i) => {
          const k = i % 5, a = k * 1.2566;
          return [Math.cos(a) * 0.8 * R + gauss() * 0.14 * R, gauss() * 0.14 * R + (k % 2 ? 0.2 : -0.2), Math.sin(a) * 0.8 * R + gauss() * 0.14 * R, k % 2];
        })
      },
      wave: {
        label: "sine_manifold", tilt: 0.85, spin: 0, alpha: 0.55,
        make: () => fill(() => {
          const x = (rnd() * 2 - 1) * aspect * 1.25, z = (rnd() * 2 - 1) * 1.5;
          const y = 0.2 * Math.sin(x * 3) + 0.14 * Math.cos(z * 4 + x);
          return [x, y, z, y * 1.5 + 0.5];
        })
      },
      moons: {
        label: "two_moons", tilt: 0, spin: 0, alpha: 0.55,
        make: (R) => fill((i) => {
          const t = rnd() * Math.PI, up = i % 2 === 0, S = 0.62 * Math.min(R * 1.25, 1.3);
          const x = up ? Math.cos(t) - 0.5 : 0.5 - Math.cos(t);
          const y = up ? Math.sin(t) - 0.25 : 0.25 - Math.sin(t);
          return [(x + gauss() * 0.07) * S, (y + gauss() * 0.07) * S, gauss() * 0.05, up ? 1 : 0];
        })
      },
      helix: {
        label: "double_helix", tilt: 0.22, spin: 0.3, alpha: 0.6,
        make: (R) => fill((i) => {
          const t = rnd() * 2 - 1, a = t * 7 + (i % 2 ? Math.PI : 0), r = 0.42 * R;
          if (i % 7 === 0) { // rungs between the strands
            const k = rnd() * 2 - 1, q = Math.round(t * 12) / 12 * 7;
            return [Math.cos(q) * r * k, q / 7 * 1.25, Math.sin(q) * r * k, 0.5];
          }
          return [Math.cos(a) * r + gauss() * 0.012, t * 1.25, Math.sin(a) * r + gauss() * 0.012, i % 2];
        })
      },
      sphere: {
        label: "unit_sphere", tilt: 0.3, spin: 0.12, alpha: 0.5,
        make: (R) => fill((i) => {
          const y = 1 - (2 * i + 1) / N, r = Math.sqrt(1 - y * y), a = i * 2.39996, S = 0.9 * R;
          return [Math.cos(a) * r * S, y * S, Math.sin(a) * r * S, (y + 1) / 2];
        })
      },
      roll: {
        label: "swiss_roll", tilt: 0.5, spin: 0.14, alpha: 0.5,
        make: (R) => fill(() => {
          const t = 4.7 * (1 + 2 * rnd()), S = 0.065 * R;
          return [t * Math.cos(t) * S, (rnd() * 2 - 1) * 0.8, t * Math.sin(t) * S, t / 14.1 > 0.66 ? (t / 14.1 - 0.66) * 3 : (t / 14.1) * 0.5];
        })
      },
      hello: {
        label: "hello", tilt: 0, spin: 0, alpha: 1,
        make: () => {
          const pts = textPts || (textPts = sampleText("hello"));
          const count = pts.length / 2;
          const halfW = Math.min(aspect * 0.8, 1.05);
          const yc = aspect < 0.8 ? -0.42 : -0.56;
          return fill(() => {
            const j = (rnd() * count) | 0, x = pts[j * 2], y = pts[j * 2 + 1];
            return [x * halfW + gauss() * 0.002, y * (halfW / 3) + yc, gauss() * 0.01, (x + 1) / 2];
          });
        }
      }
    };

    /* ---------- state + loop ---------- */
    let current = "galaxy", T = 1, dur = 1.5, ang = 0, tilt = SHAPES.galaxy.tilt, alpha = 0, mx = 0, my = 0, tmx = 9, tmy = 9, time = 0, last = 0;
    const R = () => Math.min(aspect, 1);
    const upload = (buf, data) => { gl.bindBuffer(gl.ARRAY_BUFFER, buf); gl.bufferSubData(gl.ARRAY_BUFFER, 0, data); };
    const snapshot = () => {
      const out = new Float32Array(N * 4);
      for (let i = 0; i < N; i++) {
        let k = Math.max(0, Math.min(1, T * 1.5 - seeds[i] * 0.5));
        k = k * k * (3 - 2 * k);
        for (let j = 0; j < 4; j++) out[i * 4 + j] = from[i * 4 + j] + (to[i * 4 + j] - from[i * 4 + j]) * k;
      }
      return out;
    };
    function morph(name, startFrom, seconds = 1.5) {
      if (dead) return;
      from = startFrom || snapshot();
      to = SHAPES[name].make(R());
      upload(bufFrom, from); upload(bufTo, to);
      current = name; T = 0; dur = seconds;
      $("#hud-name").textContent = SHAPES[name].label;
    }

    function draw() {
      const s = SHAPES[current];
      const light = getComputedStyle(root).colorScheme === "light";
      gl.blendFunc(gl.ONE, light ? gl.ONE_MINUS_SRC_ALPHA : gl.ONE);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform1f(u.uT, T);
      gl.uniform1f(u.uAng, ang);
      gl.uniform1f(u.uTilt, tilt);
      gl.uniform1f(u.uAspect, aspect);
      gl.uniform1f(u.uTime, time);
      gl.uniform1f(u.uSize, (innerWidth < 760 ? 2.5 : 2.8) * dpr);
      gl.uniform1f(u.uAlpha, alpha * (light ? 1 : 0.8));
      gl.uniform2f(u.uMouse, mx, my);
      gl.drawArrays(gl.POINTS, 0, N);
      return s;
    }
    function frame(now) {
      if (dead) return;
      const dt = Math.min(0.05, (now - last) / 1000 || 0);
      last = now; time += dt;
      const s = SHAPES[current];
      T = Math.min(1, T + dt / dur);
      // spinning shapes keep turning; still ones ease back to face the viewer
      if (s.spin) ang += dt * s.spin;
      else ang += (Math.round(ang / 6.2832) * 6.2832 - ang) * Math.min(1, dt * 2.2);
      tilt += (s.tilt - tilt) * Math.min(1, dt * 2.2);
      alpha += (s.alpha - alpha) * Math.min(1, dt * 2);
      mx += (tmx - mx) * Math.min(1, dt * 7);
      my += (tmy - my) * Math.min(1, dt * 7);
      draw();
      requestAnimationFrame(frame);
    }

    let dpr = 1;
    function resize() {
      dpr = Math.min(devicePixelRatio || 1, 1.75);
      canvas.width = innerWidth * dpr;
      canvas.height = innerHeight * dpr;
      gl.viewport(0, 0, canvas.width, canvas.height);
      aspect = innerWidth / innerHeight;
    }
    function refreshColors() {
      const cs = getComputedStyle(root);
      const rgb = (name) => {
        const n = parseInt(cs.getPropertyValue(name).trim().slice(1), 16);
        return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
      };
      gl.uniform3fv(u.uA, rgb("--a"));
      gl.uniform3fv(u.uB, rgb("--b"));
      if (reduceMotion) draw();
    }
    function settleStill() { T = 1; ang = 0; const s = SHAPES[current]; tilt = s.tilt; alpha = s.alpha; draw(); }

    function start() {
      resize();
      refreshColors();
      $("#hud-n").textContent = "· n=" + N;
      to = SHAPES.galaxy.make(R());
      from = to.slice();
      upload(bufFrom, from); upload(bufTo, to);

      let lastW = innerWidth;
      addEventListener("resize", () => {
        resize();
        // Only rebuild on a real width change: phone URL bars change height on every scroll.
        if (innerWidth !== lastW) { lastW = innerWidth; morph(current, null, 0.6); }
        if (reduceMotion) settleStill();
      });
      addEventListener("pointermove", (e) => {
        if (e.pointerType === "touch") return;
        tmx = (e.clientX / innerWidth * 2 - 1) * aspect;
        tmy = 1 - e.clientY / innerHeight * 2;
      }, { passive: true });
      document.addEventListener("pointerleave", () => { tmx = tmy = 9; });

      // Whichever section holds the middle of the screen picks the shape.
      const spy = new IntersectionObserver(
        (entries) => entries.forEach((en) => {
          if (!en.isIntersecting || en.target.dataset.shape === current) return;
          morph(en.target.dataset.shape);
          if (reduceMotion) settleStill();
        }),
        { rootMargin: "-45% 0px -50% 0px" }
      );
      $$("[data-shape]").forEach((s) => spy.observe(s));

      // The display font arrives late, so re-sample the word once it has.
      if (document.fonts) document.fonts.load('800 240px "Bricolage Grotesque"').then(() => { textPts = null; if (current === "hello") morph("hello", null, 0.8); });

      if (reduceMotion) settleStill();
      else requestAnimationFrame(frame);
    }
    // Everything begins as one point and bursts outward.
    function ignite() {
      if (reduceMotion) return;
      const seed = new Float32Array(N * 4);
      for (let i = 0; i < N; i++) { seed[i * 4] = gauss() * 0.01; seed[i * 4 + 1] = gauss() * 0.01; seed[i * 4 + 3] = rnd(); }
      morph(current, seed, 2.4);
    }
    return { start, ignite, refreshColors, n: N };
  })();
  field.start();

  /* =========================================================
     5. CURSOR, MAGNETIC BUTTONS, 3D TILT, CARD SPOTLIGHT
     ========================================================= */
  if (finePointer && !reduceMotion) {
    document.body.classList.add("has-cursor");
    const ring = $("#cursor"), dot = $("#cursor-dot");
    let rx = 0, ry = 0, tx = 0, ty = 0;
    addEventListener("pointermove", (e) => {
      // First move: jump the ring to the pointer so it doesn't fly in from the corner.
      if (!document.body.classList.contains("cursor-moved")) { rx = e.clientX; ry = e.clientY; document.body.classList.add("cursor-moved"); }
      tx = e.clientX; ty = e.clientY;
      dot.style.transform = `translate(${tx}px, ${ty}px)`;
    });
    (function follow() {
      rx += (tx - rx) * 0.18; ry += (ty - ry) * 0.18;
      ring.style.transform = `translate(${rx}px, ${ry}px)`;
      requestAnimationFrame(follow);
    })();
    document.addEventListener("pointerover", (e) => ring.classList.toggle("is-hover", !!e.target.closest("a, button, .card, .skills li")));

    // Spotlight that follows the pointer inside cards and skill groups.
    document.addEventListener("pointermove", (e) => {
      const el = e.target.closest && e.target.closest(".card, .skills > div");
      if (!el) return;
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${e.clientX - r.left}px`);
      el.style.setProperty("--my", `${e.clientY - r.top}px`);
    }, { passive: true });

    $$(".magnetic").forEach((el) => {
      el.addEventListener("pointermove", (e) => {
        const r = el.getBoundingClientRect();
        el.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.25}px, ${(e.clientY - r.top - r.height / 2) * 0.35}px)`;
      });
      el.addEventListener("pointerleave", () => (el.style.transform = ""));
    });

    $$(".tilt").forEach((el) => {
      const max = el.id === "demo" ? 4 : 9;
      el.addEventListener("pointermove", (e) => {
        const r = el.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5, py = (e.clientY - r.top) / r.height - 0.5;
        el.style.transform = `perspective(900px) rotateY(${px * max}deg) rotateX(${-py * max}deg) translateZ(0)`;
      });
      el.addEventListener("pointerleave", () => {
        el.style.transition = "transform .6s cubic-bezier(.2,.8,.2,1)";
        el.style.transform = "";
        setTimeout(() => (el.style.transition = ""), 600);
      });
    });

    weightWave();
  }

  /* =========================================================
     6. NAV: scrolled state, active section, sliding pill
     ========================================================= */
  const topbar = $(".topbar");
  addEventListener("scroll", () => topbar.classList.toggle("is-scrolled", scrollY > 8), { passive: true });
  const navLinks = $$(".nav a, .dock a");
  const pill = $("#nav-pill");
  const movePill = () => {
    const a = $(".nav a.is-active");
    pill.classList.toggle("is-on", !!a);
    if (!a) return;
    pill.style.setProperty("--x", a.offsetLeft + "px");
    pill.style.setProperty("--w", a.offsetWidth + "px");
  };
  const spy = new IntersectionObserver(
    (entries) => entries.forEach((en) => {
      if (!en.isIntersecting) return;
      navLinks.forEach((a) => a.classList.toggle("is-active", a.getAttribute("href") === "#" + en.target.id));
      movePill();
    }),
    { rootMargin: "-45% 0px -50% 0px" }
  );
  $$("main section[id]").forEach((s) => spy.observe(s));
  addEventListener("resize", movePill);
  if (document.fonts) document.fonts.ready.then(movePill);

  /* =========================================================
     7. SCROLL ANIMATIONS (GSAP)
     ========================================================= */
  // Each card shrinks a little as the next one slides over it.
  let deckTriggers = [];
  const deckMq = matchMedia("(min-width: 981px) and (min-height: 760px)");
  function buildDeck() {
    if (!hasGsap || reduceMotion) return;
    deckTriggers.forEach((t) => { t.scrollTrigger && t.scrollTrigger.kill(); t.kill(); });
    deckTriggers = [];
    const cards = $$("#projects .card");
    gsap.set(cards, { clearProps: "scale,transform,filter" });
    if (!deckMq.matches) return;
    const shown = cards.filter((c) => !c.hidden);
    shown.slice(0, -1).forEach((card, i) => {
      const left = shown.length - 1 - i;
      deckTriggers.push(gsap.to(card, {
        scale: 1 - Math.min(left, 3) * 0.022, ease: "none",
        scrollTrigger: { trigger: shown[i + 1], start: "top 92%", end: () => `top ${84 + (i + 1) * 12}px`, scrub: true }
      }));
    });
    ScrollTrigger.sort();
  }

  function scrollAnimations() {
    if (!hasGsap || reduceMotion) { $$("#pipe li").forEach((li) => li.classList.add("is-lit")); return; }

    gsap.to("#progress", { scaleX: 1, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: 0.2 } });

    // hero lifts away as you leave it
    gsap.to(".hero__inner", { y: -70, opacity: 0, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom 25%", scrub: true } });

    // section headings: words rise out of a mask, the mono key decodes
    $$(".section__head").forEach((head) => {
      const others = [...head.children].filter((c) => !c.matches("h2") && !c.querySelector("h2"));
      if (others.length) gsap.from(others, { y: 24, opacity: 0, duration: 0.8, stagger: 0.1, ease: "power3.out", scrollTrigger: { trigger: head, start: "top 88%" } });
    });
    $$("[data-split]").forEach((h) => {
      gsap.from(splitWords(h), { yPercent: 115, rotate: 5, duration: 1, stagger: 0.05, ease: "power4.out", scrollTrigger: { trigger: h, start: "top 88%" } });
    });
    $$(".key").forEach((k) => ScrollTrigger.create({ trigger: k, start: "top 90%", once: true, onEnter: () => scramble(k) }));

    // demo panel starts tipped back and lands flat
    gsap.fromTo("#showcase-stage", { rotateX: 24, scale: 0.88, y: 50, transformOrigin: "50% 100%" }, {
      rotateX: 0, scale: 1, y: 0, ease: "none",
      scrollTrigger: { trigger: "#showcase-stage", start: "top 98%", end: "top 40%", scrub: 0.4 }
    });

    // marquee leans into your scroll speed
    const rows = $$(".marquee__row");
    const lean = rows.map((r) => gsap.quickTo(r, "skewX", { duration: 0.5, ease: "power3.out" }));
    ScrollTrigger.create({
      onUpdate: (st) => {
        const v = gsap.utils.clamp(-14, 14, st.getVelocity() / 180);
        lean[0](-v); lean[1](v);
      }
    });

    // stats: rise + count up
    gsap.from(".stats > div", { y: 50, opacity: 0, duration: 0.8, stagger: 0.1, ease: "power3.out", scrollTrigger: { trigger: ".stats", start: "top 90%" } });
    $$(".count").forEach((el) => {
      const raw = el.dataset.to, num = parseFloat(raw), suffix = raw.replace(String(num), "");
      if (isNaN(num)) return;
      const dec = (raw.split(".")[1] || "").replace(/\D/g, "").length;
      const o = { v: 0 };
      gsap.to(o, {
        v: num, duration: 1.8, ease: "power2.out",
        scrollTrigger: { trigger: el, start: "top 92%" },
        onUpdate: () => (el.textContent = o.v.toFixed(dec) + suffix)
      });
    });

    // projects: contents fade up as each card arrives, cards stack when there's room
    const inners = $$("#projects .card__in");
    gsap.set(inners, { y: 50, opacity: 0 });
    ScrollTrigger.batch(inners, {
      start: "top 92%", once: true,
      onEnter: (els) => gsap.to(els, { y: 0, opacity: 1, duration: 0.9, stagger: 0.12, ease: "power3.out" })
    });
    buildDeck();
    deckMq.addEventListener("change", () => { buildDeck(); ScrollTrigger.refresh(); });

    // pipeline: pinned, one stage at a time; a plain grid when the screen is small
    const pipeItems = $$("#pipe li");
    const mm = gsap.matchMedia();
    mm.add("(min-width: 981px) and (min-height: 760px)", () => {
      const wrap = $("#pipe-wrap"), pipe = $("#pipe");
      wrap.classList.add("is-pinned");
      pipeItems.forEach((li) => li.classList.remove("is-lit", "is-current"));
      const setStage = (p) => {
        const i = Math.min(pipeItems.length - 1, Math.floor(p * pipeItems.length));
        pipeItems.forEach((li, n) => { li.classList.toggle("is-lit", n <= i); li.classList.toggle("is-current", n === i); });
        pipe.style.setProperty("--fill", ((i + 1) / pipeItems.length).toFixed(3));
      };
      setStage(0);
      ScrollTrigger.create({
        trigger: "#pipe-scene", pin: true, anticipatePin: 1, start: "top 74px",
        end: () => "+=" + pipeItems.length * innerHeight * 0.5,
        onUpdate: (st) => setStage(st.progress)
      });
      return () => { wrap.classList.remove("is-pinned"); pipeItems.forEach((li) => li.classList.remove("is-current")); };
    });
    mm.add("(max-width: 980px), (max-height: 759px)", () => {
      pipeItems.forEach((li) => li.classList.add("is-lit"));
      const t = gsap.from(pipeItems, { y: 30, opacity: 0, stagger: 0.08, duration: 0.7, ease: "power3.out", scrollTrigger: { trigger: "#pipe", start: "top 85%" } });
      return () => t.scrollTrigger && t.scrollTrigger.kill();
    });

    // about: photo wipes open
    gsap.from(".about__photo", { clipPath: "inset(100% -30px -30px -30px)", duration: 1.3, ease: "power4.inOut", clearProps: "clipPath", scrollTrigger: { trigger: ".about", start: "top 75%" } });
    gsap.from("#about-body p, .edu", { y: 30, opacity: 0, stagger: 0.12, duration: 0.8, ease: "power3.out", scrollTrigger: { trigger: ".about", start: "top 70%" } });

    // timeline rail fills as you scroll
    gsap.fromTo("#rail-fill", { "--fill": 0 }, { "--fill": 1, ease: "none", scrollTrigger: { trigger: ".timeline", start: "top 70%", end: "bottom 60%", scrub: 0.4 } });
    $$(".timeline > li").forEach((li) => {
      gsap.from(li, { x: 60, opacity: 0, duration: 0.9, ease: "power3.out", scrollTrigger: { trigger: li, start: "top 85%" } });
    });

    // skills: chips pop in
    $$(".skills > div").forEach((g) => {
      gsap.from(g, { y: 40, opacity: 0, duration: 0.7, ease: "power3.out", scrollTrigger: { trigger: g, start: "top 88%" } });
      gsap.from(g.querySelectorAll("li"), { scale: 0.4, opacity: 0, duration: 0.45, stagger: 0.04, ease: "back.out(2)", scrollTrigger: { trigger: g, start: "top 82%" } });
    });

    gsap.from(".log li", { x: -30, opacity: 0, stagger: 0.08, duration: 0.6, ease: "power3.out", scrollTrigger: { trigger: ".log", start: "top 85%" } });

    // contact headline
    const title = $(".contact__title");
    gsap.from(title, { y: 80, opacity: 0, skewY: 4, duration: 1.1, ease: "power4.out", scrollTrigger: { trigger: title, start: "top 85%" } });
    gsap.from(".contact__row", { y: 30, opacity: 0, stagger: 0.12, duration: 0.7, ease: "power3.out", scrollTrigger: { trigger: title, start: "top 75%" } });

    // Late layout changes (fonts, photo) move everything, so re-measure.
    addEventListener("load", () => ScrollTrigger.refresh());
    if (document.fonts) document.fonts.ready.then(() => ScrollTrigger.refresh());
  }

  /* =========================================================
     8. HERO DEMO LOOP
     ========================================================= */
  async function demoLoop() {
    const demo = $("#demo");
    if (!demo || reduceMotion) return;
    const stage = $("#demo-stage");
    const scoreEl = $("#demo-score");
    const byStep = (n) => $$(`[data-step="${n}"]`, demo);
    let visible = true;
    new IntersectionObserver(([en]) => (visible = en.isIntersecting)).observe(demo);
    const lightUp = async (n, gap) => { for (const el of byStep(n)) { el.classList.add("is-on"); await wait(gap); } };
    const countTo = (target) => new Promise((res) => {
      const start = performance.now(), dur = 1100;
      const tick = (t) => {
        const k = Math.min(1, (t - start) / dur);
        scoreEl.textContent = (target * (1 - Math.pow(1 - k, 3))).toFixed(2);
        k < 1 ? requestAnimationFrame(tick) : res();
      };
      requestAnimationFrame(tick);
    });
    while (true) {
      if (!visible || document.hidden) { await wait(800); continue; }
      $$(".is-on", demo).forEach((el) => el.classList.remove("is-on"));
      demo.classList.add("is-reset");
      scoreEl.textContent = "0.00";
      stage.textContent = "reading";
      demo.classList.remove("is-scanning"); void demo.offsetWidth; demo.classList.add("is-scanning");
      await wait(1300);
      stage.textContent = "regex → headers";
      await lightUp(1, 380);
      await wait(450);
      stage.textContent = "claude → free text";
      await lightUp(2, 520);
      await wait(450);
      stage.textContent = "structuring";
      await lightUp(3, 130);
      await wait(350);
      stage.textContent = "scoring";
      await lightUp(4, 0);
      await countTo(0.78);
      stage.textContent = "scored ✓";
      demo.classList.remove("is-reset");
      await wait(5000);
    }
  }

  /* =========================================================
     9. BOOT SEQUENCE → HERO INTRO
     ========================================================= */
  function heroIntro() {
    field.ignite();
    typeRoles();
    demoLoop();
    if (hasGsap && !reduceMotion) {
      gsap.from(".char", { yPercent: 118, rotate: 9, duration: 1.15, stagger: 0.028, ease: "power4.out", delay: 0.1 });
      gsap.from("[data-anim]", { y: 30, opacity: 0, duration: 0.9, stagger: 0.1, ease: "power3.out", delay: 0.35 });
      gsap.from(".topbar", { y: -70, duration: 0.8, ease: "power3.out", clearProps: "transform" });
    }
    scrollAnimations();
  }

  async function boot() {
    const el = $("#boot");
    let seen = false;
    try { seen = sessionStorage.getItem("booted") === "1"; sessionStorage.setItem("booted", "1"); } catch {}
    if (seen || reduceMotion) { el.remove(); heroIntro(); return; }

    const log = $("#boot-log"), bar = $("#boot-bar");
    let skipped = false;
    el.addEventListener("click", () => (skipped = true));
    const lines = [
      ['<span class="hl">&gt;&gt;&gt;</span> import manisankar as ms', ""],
      ["... loading experience.parquet", `  <span class="ok">✓ ${D.experience.length} roles</span>`],
      ["... loading projects", `  <span class="ok">✓ ${D.projects.length} shipped</span>`],
      ["... warming up claude, xgboost, shap", '  <span class="ok">✓ ready</span>'],
      ['<span class="hl">&gt;&gt;&gt;</span> ms.predict(fit_for_your_team)', ""],
      ['<span class="ok">1.00</span>  // rendering portfolio…', ""]
    ];
    for (let i = 0; i < lines.length && !skipped; i++) {
      const [text, ok] = lines[i];
      log.innerHTML += text;
      await wait(170);
      log.innerHTML += ok + "\n";
      bar.style.width = ((i + 1) / lines.length) * 100 + "%";
      await wait(120);
    }
    if (!skipped) await wait(250);
    el.classList.add("is-done");
    if (hasGsap) {
      gsap.to(el, { clipPath: "inset(0 0 100% 0)", duration: 0.8, ease: "power4.inOut", onComplete: () => el.remove() });
      setTimeout(heroIntro, 250);
    } else { el.remove(); heroIntro(); }
  }
  boot();
})();
