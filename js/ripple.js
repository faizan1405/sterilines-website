/* Manufacturing: the photographed liquid ripples under the pointer and where the stream lands. */
{
const cv = document.getElementById("ripple"), img = document.getElementById("liquid"), box = cv.parentElement;
const still = matchMedia("(prefers-reduced-motion:reduce)").matches, gl = !still && cv.getContext("webgl", { antialias: false, alpha: false, preserveDrawingBuffer: true });
const N = 12;
const FS = `precision highp float;varying vec2 v;uniform sampler2D t;uniform vec4 fit;uniform float asp;uniform vec4 R[${N}];
void main(){vec2 p=vec2(v.x*asp,v.y),o=vec2(0.);float lit=0.;
 for(int i=0;i<${N};i++){vec4 r=R[i];if(r.w<=0.)continue;vec2 q=p-r.xy;float d=length(q)+1e-4,f=d-r.z*.34;
  float w=sin(f*62.)*exp(-f*f*95.)*exp(-r.z*1.15)*r.w;o+=q/d*w;lit+=w*dot(q/d,vec2(-.55,.83));}
 vec3 c=texture2D(t,fit.xy+(v+o*.011/vec2(asp,1.))*fit.zw).rgb;
 float l=dot(c,vec3(.3,.5,.2));
 c+=vec3(.32,.5,.95)*max(lit,0.)*(.12+l*.55);c*=1.+min(lit,0.)*.45;gl_FragColor=vec4(c,1.);}`;
function start() {
  const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw gl.getShaderInfoLog(o); return o; };
  const pr = gl.createProgram(); gl.attachShader(pr, sh(gl.VERTEX_SHADER, "attribute vec2 a;varying vec2 v;void main(){v=a*.5+.5;gl_Position=vec4(a,0.,1.);}")); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(pr); gl.useProgram(pr);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const a = gl.getAttribLocation(pr, "a"); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
  const U = n => gl.getUniformLocation(pr, n), uR = U("R");
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true); gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  for (const [k, w] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, k, w);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, img);
  let asp = 1, fit;
  function size() {
    const w = cv.offsetWidth, h = cv.offsetHeight, d = Math.min(devicePixelRatio || 1, 1.5), ia = img.naturalWidth / img.naturalHeight; asp = w / h;
    cv.width = w * d; cv.height = h * d; gl.viewport(0, 0, cv.width, cv.height);
    const sx = Math.min(1, asp / ia), sy = Math.min(1, ia / asp); fit = [(1 - sx) * .8, (1 - sy) * .5, sx, sy];
    gl.uniform4f(U("fit"), ...fit); gl.uniform1f(U("asp"), asp);
  }
  size(); addEventListener("resize", size);
  const rings = Array.from({ length: N }, () => [0, 0, 9, 0]); let k = 0, px = 0, py = 0, seen = false, last = 0, next = 0;
  const add = (x, y, w) => { rings[k++ % N] = [x, y, 0, w]; };
  box.addEventListener("pointermove", e => { const r = cv.getBoundingClientRect(), x = (e.clientX - r.left) / r.height, y = 1 - (e.clientY - r.top) / r.height; if (Math.hypot(x - px, y - py) > .075) { px = x; py = y; add(x, y, .8); } });
  box.addEventListener("pointerdown", e => { const r = cv.getBoundingClientRect(); add((e.clientX - r.left) / r.height, 1 - (e.clientY - r.top) / r.height, 1.5); });
  function draw(now) {
    if (!seen) return; const dt = Math.min(.05, (now - last) / 1000); last = now;
    for (const r of rings) { r[2] += dt; if (r[2] > 4) r[3] = 0; }
    if (now > next) { next = now + 1500; add((.72 - fit[0]) / fit[2] * asp, (.36 - fit[1]) / fit[3], .7); }   // where the stream lands
    gl.uniform4fv(uR, rings.flat()); gl.drawArrays(gl.TRIANGLES, 0, 3); cv.classList.add("live"); requestAnimationFrame(draw);
  }
  new IntersectionObserver(es => { const v = es[0].isIntersecting; if (v && !seen) { seen = true; last = performance.now(); requestAnimationFrame(draw); } seen = v; }).observe(box);
}
if (gl) { const go = () => { try { start(); } catch (e) { console.warn("Ripples off:", e); cv.remove(); } }; img.complete && img.naturalWidth ? go() : img.addEventListener("load", go, { once: true }); } else cv.remove();
}
