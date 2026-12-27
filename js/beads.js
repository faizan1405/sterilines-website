/* Six ranges as beads of liquid on one surface. window.Beads.select(i) brings one forward. */
{
const cv = document.getElementById("beads"), label = document.getElementById("beadName"), stage = cv.parentElement;
const still = matchMedia("(prefers-reduced-motion:reduce)").matches;
const gl = cv.getContext("webgl", { antialias: false, alpha: false, preserveDrawingBuffer: true });
const N = RANGES.length, rgb = h => [1, 3, 5].map(i => parseInt(h.substr(i, 2), 16) / 255);
const VS = "attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}";
const FS = `precision highp float;
uniform vec2 res;uniform vec3 B[6];uniform vec3 C[6];uniform vec2 L;uniform float T;
const vec3 G=vec3(.914,.929,.957);
float smin(float a,float b,float k){float h=max(k-abs(a-b),0.)/k;return min(a,b)-h*h*k*.25;}
float field(vec2 p){float d=9.;for(int i=0;i<6;i++){vec2 q=p-B[i].xy;float f=float(i),a=atan(q.y,q.x);
 float r=B[i].z*(1.+.016*sin(3.*a+T*.9+f*2.)+.010*sin(5.*a-T*1.2+f));d=smin(d,length(q)-r,.055);}return d;}
vec4 tint(vec2 p){vec3 c=vec3(0.);float w=0.,R=0.;for(int i=0;i<6;i++){float d=length(p-B[i].xy)-B[i].z;float k=exp(-max(d+B[i].z*.6,0.)*26.)+1e-5;c+=C[i]*k;R+=B[i].z*k;w+=k;}return vec4(c,R)/w;}
float hgt(vec2 p,float R){float t=clamp(-field(p)/R,0.,1.);return sqrt(t*(2.-t))*R*.72;}
void main(){
 float s=min(res.x,res.y);vec2 p=(gl_FragCoord.xy-.5*res)/s;float d=field(p);vec4 tr=tint(p);vec3 col=tr.rgb;float R=tr.a;
 vec3 l=normalize(vec3(L,.85));
 /* surface: soft shadow with light focused through the liquid */
 vec4 t2=tint(p+L*R*.5);float ds=field(p+L*R*.55);
 float sh=smoothstep(R*.55,-R*.5,ds);
 vec3 ground=G+.02*dot(p,L);
 ground=mix(ground,ground*mix(vec3(.70,.75,.86),t2.rgb*.7+.3,.45),sh*.62);
 float ca=smoothstep(-R*.05,-R*.8,field(p+L*R*.38));
 ground+=t2.rgb*ca*.42;
 vec3 c=ground;
 if(d<.004){
  float e=1.5/s*2.;float h0=hgt(p,R);
  vec2 g=vec2(hgt(p+vec2(e,0.),R)-hgt(p-vec2(e,0.),R),hgt(p+vec2(0.,e),R)-hgt(p-vec2(0.,e),R))/(2.*e);
  vec3 n=normalize(vec3(-g,1.));float thick=h0/(R*.72);
  float through=pow(clamp(dot(n.xy,-normalize(L))*.5+.55,0.,1.),2.2);
  vec3 body=col*(.50+.95*through)+vec3(.16)*through*through;
  body=mix(mix(ground,col,.62),body,smoothstep(0.,.45,thick));
  float fr=pow(1.-n.z,3.2);body=mix(body,vec3(.97,.98,1.),fr*.55);
  vec3 r=reflect(vec3(0.,0.,-1.),n);
  /* one long softbox reflection hugging the lit edge */
  vec2 q=r.xy;float ang=atan(q.y,q.x)-atan(L.y,L.x);ang=abs(atan(sin(ang),cos(ang)));
  float box=smoothstep(.70,.76,length(q))*smoothstep(.93,.86,length(q))*smoothstep(.62,.42,ang);
  body+=box*.5;
  body+=pow(max(dot(r,normalize(vec3(-L*1.1,.7))),0.),26.)*.22*vec3(1.);
  c=mix(c,body,smoothstep(1.2/s,-1.2/s,d));
 }
 gl_FragColor=vec4(c,1.);}`;

const b = RANGES.map((r, i) => ({ x: Math.cos(i) * .3, y: Math.sin(i * 2) * .3, r: .05, vx: 0, vy: 0, vr: 0 }));
let sel = 0, W = 1, H = 1, seen = false, last = 0, T = 0, mouse = null, light = [-.42, .5], lt = [-.42, .5];

function target(i) {                           // units: 1 = shorter side, origin centre, y up
  const s = Math.min(W, H), hw = W / s / 2, hh = H / s / 2, tall = W <= 900 && W < H * 1.2, z = Math.max(.6, Math.min(1, hw / .8));
  const cx = tall ? 0 : hw * (z < 1 ? .36 : .31), cy = tall ? hh * .137 : -.02, R = tall ? (H < 740 ? .185 : .205) : .275 * z;
  if (i === sel) return [cx, cy, R];
  const k = (i - sel + N) % N - 1, a = (tall ? 2.75 : 2.3) - k * (Math.PI * 2 / 5) , orb = tall ? (H < 740 ? .325 : .37) : .425 * z;
  return [cx + Math.cos(a + T * .05) * orb * (tall ? 1.0 : 1.12), cy + Math.sin(a + T * .05) * orb * .92, (tall ? .055 : .068 * z) + .012 * ((i * 37) % 3)];
}
let pr, U;
function init() {
  const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw gl.getShaderInfoLog(o); return o; };
  pr = gl.createProgram(); gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(pr); gl.useProgram(pr);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const a = gl.getAttribLocation(pr, "a"); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
  U = n => gl.getUniformLocation(pr, n);
  gl.uniform3fv(U("C"), RANGES.flatMap(r => rgb(r.color)));
}
function size() {
  W = stage.clientWidth; H = stage.clientHeight; const d = Math.min(devicePixelRatio || 1, W < 900 ? 1.5 : 1.25);
  cv.width = W * d; cv.height = H * d; gl.viewport(0, 0, cv.width, cv.height); gl.uniform2f(U("res"), cv.width, cv.height);
}
function draw(now) {
  if (!seen) return;
  const dt = Math.min(.033, (now - last) / 1000 || .016); last = now; if (!still) T += dt;
  b.forEach((o, i) => {
    const [tx, ty, tr] = target(i), k = i === sel ? 46 : 30;
    if (still) { o.x = tx; o.y = ty; o.r = tr; return; }
    o.vx += (tx - o.x) * k * dt; o.vy += (ty - o.y) * k * dt; o.vr += (tr - o.r) * 60 * dt;
    if (mouse && i !== sel) { const dx = o.x - mouse[0], dy = o.y - mouse[1], q = Math.hypot(dx, dy) || 1, f = Math.max(0, .2 - q) * 38 * dt; o.vx += dx / q * f; o.vy += dy / q * f; }
    const f = Math.exp(-dt * 7.5); o.vx *= f; o.vy *= f; o.vr *= f; o.x += o.vx * dt; o.y += o.vy * dt; o.r = Math.max(.02, o.r + o.vr * dt);
  });
  light = light.map((v, i) => v + (lt[i] - v) * .06);
  gl.uniform3fv(U("B"), b.flatMap(o => [o.x, o.y, o.r])); gl.uniform2f(U("L"), light[0], light[1]); gl.uniform1f(U("T"), T);
  gl.drawArrays(gl.TRIANGLES, 0, 3);
  const s = Math.min(W, H), o = b[sel];
  label.style.transform = `translate(${W / 2 + o.x * s}px,${H / 2 - o.y * s}px) translate(-50%,-50%)`;
  label.style.fontSize = Math.min(o.r * s * 2 * 1.56 / RANGES[sel].name.length, o.r * s * .54) + "px";
  requestAnimationFrame(draw);
}
const unit = e => { const r = stage.getBoundingClientRect(), s = Math.min(W, H); return [(e.clientX - r.left - W / 2) / s, -(e.clientY - r.top - H / 2) / s]; };

window.Beads = { select(i) { sel = i; label.textContent = RANGES[i].name; }, onpick: null };
if (gl) {
  try {
    init(); size(); addEventListener("resize", size);
    stage.addEventListener("pointermove", e => { mouse = unit(e); const q = Math.hypot(mouse[0], mouse[1]) || 1; lt = [mouse[0] * .5 - .25, mouse[1] * .4 + .45]; const m = Math.hypot(...lt) || 1; lt = lt.map(v => v / m * .62); });
    stage.addEventListener("pointerleave", () => { mouse = null; lt = [-.42, .5]; });
    stage.addEventListener("click", e => { if (e.target.closest("button")) return; const p = unit(e), i = b.findIndex(o => Math.hypot(o.x - p[0], o.y - p[1]) < o.r + .02); if (i >= 0) window.Beads.onpick?.(i); });
    new IntersectionObserver(es => { const v = es[0].isIntersecting; if (v && !seen) { seen = true; last = performance.now(); requestAnimationFrame(draw); } seen = v; }).observe(stage);
  } catch (e) { console.warn("Beads off:", e); cv.remove(); label.remove(); }
} else { cv.remove(); label.remove(); }
}
