/* Hero: a fogged pane of glass. A squeegee cleans it on a timer, and the visitor can wipe it too.
   A small 2D canvas stores where the fog is; a shader draws fog, water edge and the clear room. */
{
const hero = document.querySelector(".hero"), cv = document.getElementById("glass"), hint = document.getElementById("hint");
const still = matchMedia("(prefers-reduced-motion:reduce)").matches;
const gl = !still && cv.getContext("webgl", { antialias: false, alpha: false, preserveDrawingBuffer: true });

const VS = "attribute vec2 a;varying vec2 v;void main(){v=a*.5+.5;gl_Position=vec4(a,0.,1.);}";
const FS = `precision highp float;varying vec2 v;
uniform sampler2D img,blr,msk;uniform vec2 res;uniform vec4 fit;uniform float veil,glint;
float hash(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
/* condensation: one small bead per cell */
vec3 dew(vec2 p,float s){vec2 g=p*s,i=floor(g),f=fract(g)-.5;float r=hash(i);vec2 o=(vec2(hash(i+3.1),hash(i+7.7))-.5)*.55;
 float rad=.1+.26*r;vec2 d=f-o;float l=length(d);float m=smoothstep(rad,rad*.55,l)*step(.45,r);return vec3(d/rad*m,m);}
vec2 cover(vec2 u){return fit.xy+u*fit.zw;}
void main(){
 vec2 px=1./vec2(480.,270.);
 float m=texture2D(msk,v).r;
 vec2 g=vec2(texture2D(msk,v+vec2(px.x,0.)).r-texture2D(msk,v-vec2(px.x,0.)).r,texture2D(msk,v+vec2(0.,px.y)).r-texture2D(msk,v-vec2(0.,px.y)).r);
 vec2 asp=vec2(res.x/res.y,1.);
 vec3 d1=dew(v*asp,64.),d2=dew(v*asp+3.7,130.);
 float n=(d1.z*.09+d2.z*.05);
 float fog=smoothstep(.3,.62,m+n*(1.-abs(m*2.-1.)));
 float rim=smoothstep(.0,.35,length(g))*(1.-abs(fog*2.-1.));
 vec3 clear=texture2D(img,cover(v+g*.035)).rgb;
 vec2 off=(d1.xy*.012+d2.xy*.006);
 vec3 soft=texture2D(blr,cover(v+off)).rgb;
 vec3 foggy=mix(soft,vec3(.945,.957,.975),.6);
 foggy+=(d1.z*(d1.y*.05)+d2.z*(d2.y*.03));
 foggy*=1.-.018*hash(v*res);
 /* keep the area under the headline calm on tall screens */
 float vl=veil>.05?smoothstep(veil-.12,veil-.01,v.y):smoothstep(.62,.40,v.x)*.8;
 clear=mix(clear,mix(soft,vec3(.95,.96,.977),.74),vl);
 vec3 c=mix(clear,foggy,fog);
 float lit=dot(normalize(g+1e-5),normalize(vec2(-.5,.8)));
 c+=rim*(lit>0.?.16:.0)*lit; c-=rim*(lit<0.?.13:.0)*-lit;
 float band=(v.x*.85+v.y*.4-glint)*8.;c+=(1.-fog)*(1.-vl)*exp(-band*band)*.3;
 gl_FragColor=vec4(c,1.);}`;

function start(image) {
  const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw gl.getShaderInfoLog(o); return o; };
  const pr = gl.createProgram();
  gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(pr); gl.useProgram(pr);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0); gl.bindAttribLocation(pr, 0, "a"); gl.vertexAttribPointer(gl.getAttribLocation(pr, "a"), 2, gl.FLOAT, false, 0, 0);
  const U = n => gl.getUniformLocation(pr, n);
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
  const tex = (unit, src) => {
    gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    for (const [k, w] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, k, w);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, src);
  };
  /* blur by stepping down to a tiny canvas and back up */
  const small = document.createElement("canvas"); small.width = 40; small.height = 23;
  small.getContext("2d").drawImage(image, 0, 0, 40, 23);
  const soft = document.createElement("canvas"); soft.width = 320; soft.height = 180;
  const sc = soft.getContext("2d"); sc.imageSmoothingQuality = "high"; sc.filter = "blur(6px)"; sc.drawImage(small, -8, -5, 336, 190);

  const mask = document.createElement("canvas"); mask.width = 480; mask.height = 270;
  const m = mask.getContext("2d"); m.fillStyle = "#fff"; m.fillRect(0, 0, 480, 270); m.lineCap = "round"; m.lineJoin = "round";
  tex(0, image); tex(1, soft); tex(2, mask);
  gl.uniform1i(U("img"), 0); gl.uniform1i(U("blr"), 1); gl.uniform1i(U("msk"), 2);

  let W, H, tall, part = .54;
  const copy = hero.querySelector(".hero-copy");
  function size() {
    W = hero.clientWidth; H = hero.clientHeight; tall = W <= 900 && W < H * 1.2;
    if (tall) part = Math.max(.34, Math.min(.6, 1 - (copy.offsetTop + copy.offsetHeight + 6) / H));   // room starts just under the buttons
    const d = Math.min(devicePixelRatio || 1, 1.5);
    cv.width = W * d; cv.height = H * d; gl.viewport(0, 0, cv.width, cv.height);
    const ia = image.naturalWidth / image.naturalHeight, a = W / H;
    let sx = 1, sy = 1; if (a < ia) sx = a / ia; else sy = ia / a;
    if (tall) {                                // phones: the room fills the lower part, the headline sits on fog above it
      sx = Math.min(1, a / part / ia); gl.uniform4f(U("fit"), (1 - sx) * .97, 0, sx, 1 / part);
    } else gl.uniform4f(U("fit"), (1 - sx) * .7, (1 - sy) * .5, sx, sy);
    gl.uniform2f(U("res"), cv.width, cv.height); gl.uniform1f(U("veil"), tall ? part : 0);
  }
  size(); addEventListener("resize", size);

  const drips = [];
  const drip = (x, y) => { if (drips.length < 16) drips.push({ x, y, v: 14 + Math.random() * 34, r: 2.5 + Math.random() * 3.5, end: 50 + Math.random() * 170 }); };
  function wipe(x0, y0, x1, y1, w) {          // the visitor's own hand, hero pixels
    m.save(); m.scale(480 / W, 270 / H);
    for (const [f, a] of [[1.25, .12], [1.08, .25], [.92, .6], [.78, 1]]) {
      m.strokeStyle = `rgba(0,0,0,${a})`; m.lineWidth = w * f;
      m.beginPath(); m.moveTo(x0, y0); m.lineTo(x1 + .01, y1); m.stroke();
    }
    m.restore();
    if (Math.random() < .05) drip(x1 + (Math.random() - .5) * w * .7, y1 + w * .42);
  }

  /* ---------- the squeegee ---------- */
  const tool = document.getElementById("tool"), c = tool.getContext("2d");
  let L, kit, route, len, td;
  const wide = [[1.22, .25], [.98, .25], [.78, .25], [.65, .285], [.605, .39], [.65, .5], [.76, .54], [.87, .545], [.955, .59], [.985, .69], [.94, .8], [.83, .84], [.72, .845], [.62, .9], [.58, 1.06], [.57, 1.36]];
  const slim = [[1.5, .61], [1.0, .61], [.6, .61], [.32, .635], [.2, .735], [.32, .84], [.6, .865], [1.0, .865], [1.7, .865]];
  function plan(flip) {                        // Catmull-Rom, then even spacing so the speed is steady
    const fit = y => tall ? 1 - part + (y - .46) / .54 * part : y;
    const p = (tall ? slim : wide).map(([x, y]) => [x * W, fit(flip ? (tall ? 1.475 : 1.09) - y : y) * H]), raw = [];
    for (let i = 0; i < p.length - 1; i++) for (let u = 0; u < 1; u += .05) {
      const P = k => p[Math.max(0, Math.min(p.length - 1, k))], q = [P(i - 1), P(i), P(i + 1), P(i + 2)];
      raw.push([0, 1].map(k => .5 * (2 * q[1][k] + (q[2][k] - q[0][k]) * u + (2 * q[0][k] - 5 * q[1][k] + 4 * q[2][k] - q[3][k]) * u * u + (3 * q[1][k] - q[0][k] - 3 * q[2][k] + q[3][k]) * u * u * u)));
    }
    route = []; len = 0; let ang = null;
    for (let i = 1; i < raw.length; i++) {
      const [x, y] = raw[i], dx = x - raw[i - 1][0], dy = y - raw[i - 1][1]; let g = Math.atan2(dy, dx);
      if (ang !== null) while (g - ang > Math.PI) g -= 2 * Math.PI; if (ang !== null) while (ang - g > Math.PI) g += 2 * Math.PI;
      ang = g; len += Math.hypot(dx, dy); route.push([len, x, y, g]);
    }
  }
  function where(t) {
    const d = t * len; let i = route.findIndex(r => r[0] >= d); if (i < 1) i = i < 0 ? route.length - 1 : 1;
    const a = route[i - 1], b = route[i], u = Math.min(1, Math.max(0, (d - a[0]) / (b[0] - a[0] || 1)));
    return [1, 2, 3].map(k => a[k] + (b[k] - a[k]) * u);
  }
  /* tool drawn once to a sprite: rubber blade, steel channel, red clamp, navy handle. +x is the way it travels */
  function build() {
    td = Math.min(devicePixelRatio || 1, 2); tool.width = W * td; tool.height = H * td; L = H * (tall ? .57 * part : .36);
    const s = L / 300; kit = document.createElement("canvas"); kit.width = 300 * s * td; kit.height = (L + 20) * td;
    const k = kit.getContext("2d"); k.scale(s * td, s * td); k.translate(20, 150 + 10 / s);
    const grad = (x0, y0, x1, y1, st) => { const g = k.createLinearGradient(x0, y0, x1, y1); st.forEach(([o, v]) => g.addColorStop(o, v)); return g; };
    const box = (x, y, w, h, r, f) => { k.fillStyle = f; k.beginPath(); k.roundRect(x, y, w, h, r); k.fill(); };
    box(-7, -150, 12, 300, 3, grad(-7, 0, 5, 0, [[0, "#0a1230"], [1, "#2b3764"]]));
    box(3, -147, 17, 294, 5, grad(3, 0, 20, 0, [[0, "#8b96ab"], [.25, "#f7f9fc"], [.55, "#c3cbd9"], [1, "#7d889f"]]));
    k.fillStyle = grad(0, -30, 0, 30, [[0, "#f0394a"], [.3, "#d3131f"], [1, "#930a14"]]);
    k.beginPath(); k.moveTo(15, -34); k.quadraticCurveTo(38, -32, 58, -15); k.lineTo(58, 15); k.quadraticCurveTo(38, 32, 15, 34); k.closePath(); k.fill();
    box(54, -13, 190, 26, 13, grad(0, -13, 0, 13, [[0, "#3f5cab"], [.28, "#16307a"], [.75, "#0a1f5c"], [1, "#061340"]]));
    box(66, -9, 166, 4, 2, "rgba(255,255,255,.34)");
    for (let i = 0; i < 7; i++) box(150 + i * 11, -12, 3, 24, 1.5, "rgba(3,10,40,.5)");
    box(230, -13, 20, 26, 10, grad(0, -13, 0, 13, [[0, "#f0394a"], [1, "#930a14"]]));
  }
  /* one soap bubble, reused at every size */
  const bub = document.createElement("canvas"); bub.width = bub.height = 128;
  { const k = bub.getContext("2d"); let g = k.createRadialGradient(64, 64, 26, 64, 64, 60);
    g.addColorStop(0, "rgba(255,255,255,.04)"); g.addColorStop(.72, "rgba(190,215,255,.16)"); g.addColorStop(.88, "rgba(255,190,215,.34)"); g.addColorStop(.95, "rgba(150,205,255,.62)"); g.addColorStop(1, "rgba(255,255,255,0)");
    k.fillStyle = g; k.beginPath(); k.arc(64, 64, 61, 0, 7); k.fill();
    k.lineCap = "round"; k.strokeStyle = "rgba(255,255,255,.95)"; k.lineWidth = 6; k.beginPath(); k.arc(64, 64, 45, 3.5, 4.35); k.stroke();
    k.strokeStyle = "rgba(255,255,255,.5)"; k.lineWidth = 3; k.beginPath(); k.arc(64, 64, 47, .5, 1.1); k.stroke(); }
  const suds = Array.from({ length: 26 }, (_, i) => ({ p: (i + .5) / 26 - .5, r: 5 + Math.random() * 11, o: Math.random() * 7, d: Math.random() * 12 }));
  let air = [], pops = [];
  function pop(i) { const o = air[i]; pops.push({ x: o.x, y: o.y, r: o.r, t: 0 }); air.splice(i, 1); }

  /* clouds used to breathe the fog back unevenly */
  const cloud = document.createElement("canvas"); cloud.width = 480; cloud.height = 270;
  { const k = cloud.getContext("2d"); for (let i = 0; i < 46; i++) { const x = Math.random() * 480, y = Math.random() * 270, r = 40 + Math.random() * 80, g = k.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, "rgba(255,255,255,.5)"); g.addColorStop(1, "rgba(255,255,255,0)"); k.fillStyle = g; k.fillRect(0, 0, 480, 270); } }

  build(); addEventListener("resize", () => { build(); plan(turn % 2); });
  const REST = Math.max(2, SITE.wiperEvery || 5), btn = document.getElementById("wiper");
  let turn = 0, u = 0, wait = -.7, going = false, on = true, was = null, puff = 0, shine = 9;
  let last = performance.now(), seen = true, wiped = 0; const pen = {};
  plan(0);
  btn.hidden = false;
  btn.onclick = () => { on = !on; btn.setAttribute("aria-pressed", !on); btn.setAttribute("aria-label", on ? "Pause the wiper" : "Start the wiper"); };

  hero.addEventListener("pointermove", e => {
    const r = hero.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top, p = pen[e.pointerId];
    if (p) { wipe(p[0], p[1], x, y, tall ? 74 : Math.max(96, H * .15)); wiped += Math.hypot(x - p[0], y - p[1]); if (wiped > 900) hint.classList.add("gone"); }
    pen[e.pointerId] = [x, y];
    for (let i = air.length; i--;) if (Math.hypot(air[i].x - x, air[i].y - y) < air[i].r + 16) pop(i);
  });
  for (const n of ["pointerleave", "pointerup", "pointercancel"]) hero.addEventListener(n, e => delete pen[e.pointerId]);

  function step(dt, now) {
    if (going) {
      if (on) {
        const n = Math.min(1, u + dt / (tall ? 2.6 : 3.1)), ease = t => t - Math.sin(t * Math.PI * 2) * .035;
        m.save(); m.scale(480 / W, 270 / H); m.fillStyle = m.strokeStyle = "#000"; m.lineWidth = 7;
        for (let k = 1; k <= 10; k++) {
          const [x, y, g] = where(ease(u + (n - u) * k / 10)), hx = -Math.sin(g) * L / 2, hy = Math.cos(g) * L / 2, e = [x - hx, y - hy, x + hx, y + hy];
          if (was) { m.beginPath(); m.moveTo(was[0], was[1]); m.lineTo(e[0], e[1]); m.lineTo(e[2], e[3]); m.lineTo(was[2], was[3]); m.closePath(); m.fill(); m.stroke(); }
          was = e;
        }
        m.restore(); u = n;
        const low = was[1] > was[3] ? 0 : 2;
        if (Math.random() < dt * 5) drip(was[low], was[low + 1]);
        if (Math.random() < dt * 11 && air.length < (tall ? 12 : 24)) {
          const q = Math.random(), x = was[0] + (was[2] - was[0]) * q, y = was[1] + (was[3] - was[1]) * q;
          if (x < W && y < H) air.push({ x, y, r: 5 + Math.random() ** 2 * (tall ? 17 : 27), vx: (Math.random() - .5) * 60, vy: -20 - Math.random() * 50, o: Math.random() * 7, t: 0, life: 3 + Math.random() * 4 });
        }
      }
      if (u >= 1) { going = false; wait = 0; was = null; turn++; shine = -.2; }
    } else if (on) {
      wait += dt;
      if (wait > REST * .55) { drips.length = 0; for (puff += dt; puff > .03; puff -= .03) { m.globalAlpha = .05 * 5 / REST; m.drawImage(cloud, 0, 0); m.globalAlpha = 1; } }
      if (wait >= REST || (!turn && wait >= 0)) { going = true; u = 0; plan(turn % 2); }
    }
    shine += dt * 1.5;
    for (let i = drips.length; i--;) {
      const d = drips[i], go = d.v * dt * (1 + Math.sin(now / 300 + d.x)); d.y += go; d.end -= go;
      m.save(); m.scale(480 / W, 270 / H); m.fillStyle = "rgba(0,0,0,.5)"; m.beginPath(); m.ellipse(d.x, d.y, d.r, d.r * 1.5, 0, 0, 7); m.fill(); m.restore();
      if (d.end < 0 || d.y > H) drips.splice(i, 1);
    }
    for (let i = air.length; i--;) {
      const o = air[i]; o.t += dt; o.x += (o.vx + Math.sin(now / 700 + o.o) * 16) * dt; o.y += o.vy * dt; o.vx *= 1 - dt * .6;
      if (o.t > o.life || o.y < 80) pop(i);
    }
    for (const o of pops) o.t += dt * 3.4; pops = pops.filter(o => o.t < 1);
  }
  function paint(now) {
    c.setTransform(td, 0, 0, td, 0, 0); c.clearRect(0, 0, W, H);
    if (going && was) {
      const [x, y, g] = where(u - Math.sin(u * Math.PI * 2) * .035), s = L / 300;
      c.save(); c.shadowColor = "rgba(8,20,60,.34)"; c.shadowBlur = 26 * td; c.shadowOffsetX = 12 * td; c.shadowOffsetY = 20 * td;
      c.translate(x, y); c.rotate(g); c.drawImage(kit, -20 * s, -150 * s - 10, kit.width / td, kit.height / td); c.restore();
      c.save(); c.translate(x, y); c.rotate(g);          // suds riding on the leading edge
      for (const o of suds) { const r = o.r * s * (1 + .16 * Math.sin(now / 130 + o.o)); c.drawImage(bub, (4 + o.d) * s - r, o.p * L - r, r * 2, r * 2); }
      c.restore();
    }
    for (const o of air) { const r = o.r * Math.min(1, o.t * 5), w = 1 + .05 * Math.sin(now / 200 + o.o); c.drawImage(bub, o.x - r * w, o.y - r / w, r * 2 * w, r * 2 / w); }
    c.strokeStyle = "#fff"; for (const o of pops) { c.globalAlpha = 1 - o.t; c.lineWidth = 1.5; for (let k = 0; k < 8; k++) { const a = k * .785 + o.x, q = o.r * (1 + o.t * .5), z = q + o.r * .3 * (1 - o.t); c.beginPath(); c.moveTo(o.x + Math.cos(a) * q, o.y + Math.sin(a) * q); c.lineTo(o.x + Math.cos(a) * z, o.y + Math.sin(a) * z); c.stroke(); } } c.globalAlpha = 1;
  }
  const uGlint = U("glint");
  function draw(now) {
    if (!seen) return;
    const dt = Math.min(.05, (now - last) / 1000); last = now;
    step(dt, now); paint(now);
    gl.activeTexture(gl.TEXTURE2); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, mask);
    gl.uniform1f(uGlint, shine); gl.drawArrays(gl.TRIANGLES, 0, 3); cv.classList.add("live");
    requestAnimationFrame(draw);
  }
  seen = false;
  new IntersectionObserver(es => { const v = es[0].isIntersecting; if (v && !seen) { seen = true; last = performance.now(); requestAnimationFrame(draw); } seen = v; }).observe(hero);
}

if (gl) {
  const im = new Image(); im.onload = async () => { await document.fonts?.ready; try { start(im); } catch (e) { console.warn("Glass effect off:", e); cv.remove(); hint.remove(); document.getElementById("wiper").hidden = true; } }; im.src = "assets/hero.jpg";
} else { hint.remove(); cv.remove(); }
}
