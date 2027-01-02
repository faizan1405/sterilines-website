{
const $ = id => document.getElementById(id);
const still = matchMedia("(prefers-reduced-motion:reduce)").matches;
const esc = s => String(s).replace(/[&<>"']/g, c => "&#" + c.charCodeAt(0) + ";");
const clamp = (v, a = 0, z = 1) => Math.max(a, Math.min(z, v));

/* ---------- build lists ---------- */
$("rangeList").innerHTML = RANGES.map((r, i) => `<li><button type="button" data-i="${i}" aria-pressed="false" style="--c:${r.color}">${r.name}</button></li>`).join("");
$("jobTabs").innerHTML = JOBS.map((j, i) => `<li><button type="button" data-i="${i}" aria-pressed="false">${j.name}</button></li>`).join("");
$("catalogue").innerHTML = CATALOGUE.map(c => `<div class="cat"><h3>${c.name}</h3><div class="keys">${c.items.map(p => `<button type="button" class="key" aria-pressed="false" data-p="${p}">${p}</button>`).join("")}</div></div>`).join("");
$("indList").innerHTML = INDUSTRIES.map((d, i) => `<li><button type="button" data-i="${i}" aria-pressed="${!i}">${d.name}<span><i>${d.text}</i></span></button></li>`).join("");
$("types").innerHTML = ENQUIRY_TYPES.map(t => `<button type="button" class="key" aria-pressed="false" data-t="${t}">${t}</button>`).join("");
if ($("certStrip") && typeof CERTIFICATIONS !== "undefined") {
  $("certStrip").innerHTML = CERTIFICATIONS.map(c => `<div class="cert-badge"><span class="cert-code">${esc(c.title)}</span><span class="cert-sub">${esc(c.sub)}</span></div>`).join("");
}
if ($("assocGrid") && typeof ASSOCIATES !== "undefined") {
  $("assocGrid").innerHTML = ASSOCIATES.map(a => `<div class="assoc-card"><span class="assoc-tag">${esc(a.badge)}</span><h3>${esc(a.name)}</h3><p>${esc(a.role)}</p></div>`).join("");
}
if ($("testiGrid") && typeof TESTIMONIALS !== "undefined") {
  $("testiGrid").innerHTML = TESTIMONIALS.map(t => `<article class="testi-card"><div><div class="testi-stars" aria-label="${t.rating} out of 5 stars">★★★★★</div><blockquote>“${esc(t.quote)}”</blockquote></div><div class="testi-meta"><b>${esc(t.author)}</b><span>${esc(t.org)}</span><span class="testi-verified">✓ ${esc(t.verified)}</span></div></article>`).join("");
}
const press = (box, i) => box.querySelectorAll("button").forEach((b, k) => b.setAttribute("aria-pressed", k === i));

/* ---------- pinned scenes ---------- */
const pins = [], flat = matchMedia("(max-height:600px)");
function pin(sec, n, show) {
  const o = { sec, n, i: -1, p: 0, show }; pins.push(o);
  o.go = i => { if (flat.matches) { o.i = i; show(i); return; } const r = sec.getBoundingClientRect(), span = sec.offsetHeight - innerHeight; scrollTo({ top: scrollY + r.top + span * (i + .5) / n, behavior: still ? "auto" : "smooth" }); };
  return o;
}
const ranges = pin($("ranges"), RANGES.length, i => {
  press($("rangeList"), i); $("rangeText").textContent = RANGES[i].text; window.Beads?.select(i);
});
const formula = pin($("formula"), JOBS.length, i => {
  press($("jobTabs"), i);
  $("jobBody").innerHTML = `<p class="job-now">${JOBS[i].name}</p>` + JOBS[i].agents.map(a => `<div><b>${a[0]}</b><span>${a[1]}</span></div>`).join("");
  if (!still) [...$("jobBody").querySelectorAll("div")].forEach((d, k) => d.animate([{ clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0 0 0)" }], { duration: 520, delay: k * 60, easing: "cubic-bezier(.2,.8,.2,1)", fill: "backwards" }));
});
$("rangeList").onclick = e => { const b = e.target.closest("button"); if (b) ranges.go(+b.dataset.i); };
$("jobTabs").onclick = e => { const b = e.target.closest("button"); if (b) formula.go(+b.dataset.i); };
if (window.Beads) window.Beads.onpick = i => ranges.go(i);

/* ---------- scroll and pointer ---------- */
const fog = document.querySelector(".fogtext"), making = $("manufacturing"), liquid = $("liquid"), can = $("can");
const links = [...document.querySelectorAll("#nav a[href^='#']:not(.btn)")], areas = links.map(a => document.querySelector(a.hash));
let mx = 0, my = 0, cx = 0, cy = 0, level = 0, spin = 0;
const show0 = o => o.show(0);
function onScroll() {
  $("bar").classList.toggle("solid", scrollY > innerHeight * .6);
  for (const o of pins) {
    if (flat.matches) { if (o.i < 0) { o.i = 0; show0(o); } o.p = (o.i + .5) / o.n; continue; }
    const r = o.sec.getBoundingClientRect(); o.p = clamp(-r.top / (r.height - innerHeight));
    const i = Math.min(o.n - 1, Math.floor(o.p * o.n)); if (i !== o.i) { o.i = i; o.show(i); }
  }
  if (!still) {
    const f = fog.getBoundingClientRect(); fog.style.setProperty("--p", clamp((innerHeight * .88 - f.top) / (innerHeight * .5 + f.height * .5)).toFixed(3));
    const q = making.getBoundingClientRect(); if (q.top < innerHeight && q.bottom > 0) for (const n of making.querySelectorAll("#liquid,#ripple")) n.style.transform = `translateY(${(clamp((innerHeight - q.top) / (innerHeight + q.height)) - .5) * 12}%)`;
  }
  let on = -1; areas.forEach((a, k) => { if (a.getBoundingClientRect().top < innerHeight * .4) on = k; });
  links.forEach((a, k) => a.classList.toggle("on", k === on));
}
addEventListener("scroll", onScroll, { passive: true }); addEventListener("resize", onScroll); onScroll();

addEventListener("pointermove", e => { if (e.pointerType !== "mouse") return; mx = e.clientX / innerWidth * 2 - 1; my = e.clientY / innerHeight * 2 - 1; }, { passive: true });
const wave = (y, amp, ph) => { let d = `M0 400V${y}`; for (let x = 0; x <= 400; x += 20) d += `L${x} ${(y + Math.sin(x / 62 + ph) * amp).toFixed(1)}`; return d + "V400Z"; };
let lx = 9, ly = 11;
const edges = [...document.querySelectorAll(".edge")]; let speed = 0, lastY = scrollY, run = 0;
const crest = (amp, ph, base) => { let d = "M0 122V" + base; for (let x = 0; x <= 1000; x += 25) d += `L${x} ${(base + Math.sin(x / 120 + ph) * amp + Math.sin(x / 57 - ph * 1.4) * amp * .35).toFixed(1)}`; return d + "V122Z"; };
const fizz = still ? [] : Array.from({ length: 16 }, () => { const n = document.createElementNS("http://www.w3.org/2000/svg", "circle"); $("fizz").append(n); return { n, x: 30 + Math.random() * 340, y: Math.random(), r: 2 + Math.random() * 6, v: .1 + Math.random() * .2 }; });
function tick(t) {
  cx += (mx - cx) * .07; cy += (my - cy) * .07;
  /* one light for every raised surface: shadows fall away from the pointer */
  const nx = (6 - cx * 6).toFixed(1), ny = (10 - cy * 4).toFixed(1);
  if (nx !== lx || ny !== ly) { lx = nx; ly = ny; for (const s of [$("products"), $("enquiry")]) { s.style.setProperty("--lx", nx + "px"); s.style.setProperty("--ly", ny + "px"); } }
  speed += (Math.min(60, Math.abs(scrollY - lastY)) - speed) * .06; lastY = scrollY; run += .012 + speed * .0035;
  for (const e of edges) { const q = e.getBoundingClientRect(); if (q.top > innerHeight || q.bottom < 0) continue;
    const [a, b] = e.querySelectorAll("path"), amp = still ? 12 : 12 + speed * .7; a.setAttribute("d", crest(amp, run + 1.7, 48)); b.setAttribute("d", crest(amp * .85, run, 66)); }
  const r = formula.sec.getBoundingClientRect();
  if (r.top < innerHeight && r.bottom > 0) {
    level += ((formula.i + 1) / JOBS.length - level) * .05; spin += (formula.p - spin) * .08;
    const y = 372 - level * 285, k = still ? 0 : t / 900;
    $("wave1").setAttribute("d", wave(y - 8, 9, k * .8 + 2)); $("wave2").setAttribute("d", wave(y, 7, k * 1.1));
    for (const f of fizz) { f.y += f.v / 60; if (f.y > 1) { f.y = 0; f.x = 30 + Math.random() * 340; } f.n.setAttribute("cx", f.x + Math.sin(t / 500 + f.r * 9) * 7); f.n.setAttribute("cy", 400 - f.y * (400 - y)); f.n.setAttribute("r", f.r * Math.min(1, (1 - f.y) * 8)); }
    can.style.transform = still ? "" : `translateY(${Math.sin(t / 1400) * 5}px) rotateY(${(-16 + spin * 32 + cx * 7).toFixed(2)}deg) rotateX(${(-cy * 4).toFixed(2)}deg)`;
  }
  requestAnimationFrame(tick);
}
requestAnimationFrame(tick);

/* ---------- industries: a squeegee edge wipes one photograph over the last ---------- */
const st = $("indStage"); let cur = 0;
const pic = i => { const m = new Image(); m.src = `assets/${INDUSTRIES[i].img}.jpg`; m.alt = INDUSTRIES[i].name; return m; };
st.append(pic(0)); let warmed = false;
new IntersectionObserver((es, o) => { if (es[0].isIntersecting && !warmed) { warmed = true; INDUSTRIES.forEach((_, i) => pic(i)); o.disconnect(); } }, { rootMargin: "800px" }).observe(st);
function industry(i) {
  if (i === cur) return; cur = i; press($("indList"), i);
  const m = pic(i); st.append(m);
  const done = () => { while (st.children.length > 1 && st.firstChild !== m) st.firstChild.remove(); };
  if (still) return done();
  m.animate([{ clipPath: "polygon(-30% 0,-30% 0,-55% 100%,-55% 100%)" }, { clipPath: "polygon(-30% 0,130% 0,105% 100%,-55% 100%)" }], { duration: 950, easing: "cubic-bezier(.65,0,.2,1)" }).onfinish = done;
  m.animate([{ transform: "scale(1.09)" }, { transform: "scale(1)" }], { duration: 1500, easing: "cubic-bezier(.2,.8,.2,1)" });
}
$("indList").onclick = e => { const b = e.target.closest("button"); if (b) industry(+b.dataset.i); };
let wait; $("indList").addEventListener("pointerover", e => { const b = e.target.closest("button"); if (b && e.pointerType === "mouse") { clearTimeout(wait); wait = setTimeout(() => industry(+b.dataset.i), 110); } });
$("indList").addEventListener("pointerleave", () => clearTimeout(wait));

/* ---------- headings clear from fog ---------- */
if (!still) {
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -18% 0px" });
  document.querySelectorAll("h2:not(.fogtext)").forEach(h => { h.classList.add("clear"); io.observe(h); });
}

/* ---------- menu ---------- */
const menu = v => { $("bar").classList.toggle("open", v); $("menuBtn").setAttribute("aria-expanded", v); $("menuBtn").textContent = v ? "Close" : "Menu"; };
$("menuBtn").onclick = () => menu(!$("bar").classList.contains("open"));
$("nav").onclick = e => { if (e.target.closest("a")) menu(false); };
addEventListener("keydown", e => { if (e.key === "Escape") menu(false); });

/* ---------- enquiry ---------- */
const KEY = "sterilines-enquiry", fields = ["f-name", "f-company", "f-phone", "f-city", "f-msg"];
const state = { items: [], type: ENQUIRY_TYPES[0] };
try { const s = JSON.parse(sessionStorage.getItem(KEY) || "{}"); if (Array.isArray(s.items)) state.items = s.items; if (ENQUIRY_TYPES.includes(s.type)) state.type = s.type; fields.forEach(f => { if (s[f]) $(f).value = s[f]; }); } catch {}
const save = () => { try { sessionStorage.setItem(KEY, JSON.stringify({ ...state, ...Object.fromEntries(fields.map(f => [f, $(f).value])) })); } catch {} };
let atForm = false;
function paint() {
  const n = state.items.length;
  document.querySelectorAll("[data-p]").forEach(b => b.setAttribute("aria-pressed", state.items.includes(b.dataset.p)));
  document.querySelectorAll("#types button").forEach(b => b.setAttribute("aria-pressed", b.dataset.t === state.type));
  $("trayText").textContent = n === 1 ? "1 product selected" : `${n} products selected`; $("tray").hidden = !n || atForm;
  $("picked").innerHTML = n ? `<p>In your enquiry</p><ul>${state.items.map(p => `<li>${esc(p)}<button type="button" data-rm="${esc(p)}" aria-label="Remove ${esc(p)}">Remove</button></li>`).join("")}</ul>` : "";
  save();
}
$("catalogue").onclick = e => { const b = e.target.closest("[data-p]"); if (!b) return; const p = b.dataset.p, i = state.items.indexOf(p); if (i < 0) { state.items.push(p); fly(b); } else state.items.splice(i, 1); paint(); };
function fly(b) {
  if (still || atForm) return;
  const r = b.getBoundingClientRect(), o = document.createElement("div"), d = document.createElement("i"), x0 = r.left + r.width / 2, y0 = r.top + r.height / 2, y1 = innerHeight - 50;
  o.className = "fly"; o.append(d); document.body.append(o);
  o.animate([{ transform: `translateX(${x0}px)` }, { transform: `translateX(${innerWidth / 2 - 60}px)` }], { duration: 760, easing: "cubic-bezier(.3,.1,.6,1)", fill: "both" });
  d.animate([{ transform: `translateY(${y0}px) scale(.2)`, easing: "cubic-bezier(.2,.7,.4,1)" }, { transform: `translateY(${y0 - 70}px) scale(1.1)`, offset: .34, easing: "cubic-bezier(.5,0,.9,.6)" }, { transform: `translateY(${y1}px) scale(.8,1.15)` }], { duration: 760, fill: "both" })
    .onfinish = () => { o.remove(); $("tray").animate([{ scale: "1" }, { scale: "1.07 .9" }, { scale: ".97 1.05" }, { scale: "1" }], { duration: 460, easing: "ease-out" }); };
}
$("picked").onclick = e => { const b = e.target.closest("[data-rm]"); if (b) { state.items = state.items.filter(p => p !== b.dataset.rm); paint(); } };
$("types").onclick = e => { const b = e.target.closest("button"); if (b) { state.type = b.dataset.t; paint(); } };
document.querySelectorAll("a[data-type]").forEach(a => a.addEventListener("click", () => { state.type = a.dataset.type; paint(); }));
new IntersectionObserver(es => { atForm = es[0].isIntersecting; paint(); }, { rootMargin: "0px 0px -25% 0px" }).observe($("enquiry"));
$("form").addEventListener("input", e => { e.target.removeAttribute("aria-invalid"); $("err").textContent = ""; $("ready").hidden = true; save(); });

$("form").addEventListener("submit", e => {
  e.preventDefault();
  const v = id => $(id).value.trim(), bad = [["f-name", "your name"], ["f-phone", "a phone or WhatsApp number"]].filter(([id]) => !v(id) || (id === "f-phone" && v(id).replace(/\D/g, "").length < 7));
  bad.forEach(([id]) => $(id).setAttribute("aria-invalid", "true"));
  if (bad.length) { $("err").textContent = `Add ${bad.map(b => b[1]).join(" and ")} so the team can reply.`; $(bad[0][0]).focus(); return; }
  const text = [`Enquiry: ${state.type}`, `Name: ${v("f-name")}`, v("f-company") && `Company: ${v("f-company")}`, `Phone: ${v("f-phone")}`, v("f-city") && `Location: ${v("f-city")}`, state.items.length && `Products: ${state.items.join(", ")}`, v("f-msg") && `Details: ${v("f-msg")}`].filter(Boolean).join("\n");
  $("readyText").textContent = text;
  const enc = encodeURIComponent(text), act = [];
  if (SITE.whatsapp) act.push(`<a class="btn btn-red" target="_blank" rel="noopener" href="https://wa.me/${SITE.whatsapp}?text=${enc}">Send on WhatsApp</a>`);
  if (SITE.email) act.push(`<a class="btn btn-key" href="mailto:${SITE.email}?subject=${encodeURIComponent("Enquiry: " + state.type)}&body=${enc}">Send by email</a>`);
  act.push(`<button type="button" class="btn btn-key" id="copy">Copy enquiry</button>`);
  $("readyActions").innerHTML = act.join("");
  $("copy").onclick = async () => { try { await navigator.clipboard.writeText(text); $("copy").textContent = "Copied"; } catch { getSelection().selectAllChildren($("readyText")); $("copy").textContent = "Selected, press Ctrl+C"; } };
  $("ready").hidden = false; $("ready").focus({ preventScroll: true }); $("ready").scrollIntoView({ block: "center", behavior: still ? "auto" : "smooth" });
});
paint();
}
