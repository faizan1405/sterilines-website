/* Custom mini T-squeegee scrubber cursor matching the Sterilines hero wiper */
{
  const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (fine && !reduced) {
    document.body.classList.add("has-scrubber");

    const el = document.createElement("div");
    el.className = "scrubber-cursor";
    el.setAttribute("aria-hidden", "true");
    el.innerHTML = `
      <div class="scrubber-wrap">
        <span class="scrubber-ring"></span>
        <svg class="scrubber-svg" viewBox="0 0 36 36" fill="none">
          <defs>
            <linearGradient id="sqBlade" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stop-color="#0a1230"/>
              <stop offset="100%" stop-color="#2b3764"/>
            </linearGradient>
            <linearGradient id="sqSteel" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stop-color="#8b96ab"/>
              <stop offset="28%" stop-color="#f7f9fc"/>
              <stop offset="60%" stop-color="#c3cbd9"/>
              <stop offset="100%" stop-color="#7d889f"/>
            </linearGradient>
            <linearGradient id="sqRed" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#f0394a"/>
              <stop offset="35%" stop-color="#d3131f"/>
              <stop offset="100%" stop-color="#930a14"/>
            </linearGradient>
            <linearGradient id="sqHandle" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#3f5cab"/>
              <stop offset="30%" stop-color="#16307a"/>
              <stop offset="75%" stop-color="#0a1f5c"/>
              <stop offset="100%" stop-color="#061340"/>
            </linearGradient>
            <radialGradient id="sqBub" cx="35%" cy="30%" r="65%">
              <stop offset="0%" stop-color="rgba(255,255,255,0.85)"/>
              <stop offset="55%" stop-color="rgba(190,215,255,0.22)"/>
              <stop offset="85%" stop-color="rgba(255,190,215,0.38)"/>
              <stop offset="100%" stop-color="rgba(150,205,255,0.65)"/>
            </radialGradient>
          </defs>
          <!-- Tilted -38deg around top-left blade tip so tip sits at cursor hotspot -->
          <g transform="translate(4 4) rotate(32)">
            <!-- Red flared clamp -->
            <path d="M4.2 8.2 Q6.6 8.4 8.6 10.1 L8.6 13.9 Q6.6 15.6 4.2 15.8 Z" fill="url(#sqRed)"/>
            <!-- Navy ergonomic handle -->
            <rect x="8.2" y="10.2" width="17.2" height="3.6" rx="1.8" fill="url(#sqHandle)"/>
            <!-- Specular highlight on handle -->
            <rect x="9.2" y="10.6" width="14.2" height="0.7" rx="0.35" fill="rgba(255,255,255,0.38)"/>
            <!-- Dark grip ribs -->
            <rect x="17.2" y="10.3" width="0.8" height="3.4" rx="0.4" fill="rgba(3,10,40,0.52)"/>
            <rect x="19.1" y="10.3" width="0.8" height="3.4" rx="0.4" fill="rgba(3,10,40,0.52)"/>
            <rect x="21.0" y="10.3" width="0.8" height="3.4" rx="0.4" fill="rgba(3,10,40,0.52)"/>
            <rect x="22.9" y="10.3" width="0.8" height="3.4" rx="0.4" fill="rgba(3,10,40,0.52)"/>
            <!-- Red rounded end cap -->
            <rect x="24.4" y="10.1" width="2.6" height="3.8" rx="1.3" fill="url(#sqRed)"/>
            <!-- Dark navy rubber blade -->
            <rect x="0.8" y="0" width="1.9" height="24" rx="0.8" fill="url(#sqBlade)"/>
            <!-- Glossy steel channel -->
            <rect x="2.4" y="0.4" width="2.3" height="23.2" rx="1.1" fill="url(#sqSteel)"/>
            <!-- Delicate soap bubbles along channel -->
            <circle cx="3.2" cy="4.2" r="1.7" fill="url(#sqBub)" stroke="rgba(255,255,255,0.75)" stroke-width="0.4"/>
            <circle cx="3.6" cy="12.2" r="2.0" fill="url(#sqBub)" stroke="rgba(255,255,255,0.75)" stroke-width="0.4"/>
            <circle cx="3.1" cy="19.4" r="1.5" fill="url(#sqBub)" stroke="rgba(255,255,255,0.75)" stroke-width="0.4"/>
          </g>
          <!-- Hover sparkle accents -->
          <g class="scrubber-sparkles">
            <path d="M27.5 3.2 28.2 5.3 30.3 6 28.2 6.7 27.5 8.8 26.8 6.7 24.7 6 26.8 5.3Z" fill="#cf1220"/>
            <circle cx="31.2" cy="11.2" r="1.25" fill="#1f62c4"/>
          </g>
        </svg>
      </div>
    `;
    document.body.appendChild(el);

    const wrap = el.querySelector(".scrubber-wrap");
    let tx = -100, ty = -100, x = -100, y = -100, vx = 0;
    let visible = false, raf = 0, lastBubble = 0;

    const INTERACTIVE = "a,button,.key,[role='button'],summary,label[for]";
    const TEXT_INPUT = "input,textarea,select,[contenteditable='true']";

    const spawnBubble = (px, py) => {
      const b = document.createElement("span");
      b.className = "scrubber-bubble";
      b.style.left = px + "px";
      b.style.top = py + "px";
      b.style.setProperty("--bx", ((Math.random() - 0.5) * 26).toFixed(1) + "px");
      b.style.setProperty("--by", (-10 - Math.random() * 18).toFixed(1) + "px");
      document.body.appendChild(b);
      b.addEventListener("animationend", () => b.remove(), { once: true });
    };

    const spawnBurst = (px, py) => {
      const r = document.createElement("span");
      r.className = "scrubber-burst";
      r.style.left = px + "px";
      r.style.top = py + "px";
      document.body.appendChild(r);
      r.addEventListener("animationend", () => r.remove(), { once: true });
    };

    function loop() {
      const dx = tx - x, dy = ty - y;
      x += dx * 0.45;
      y += dy * 0.45;
      vx += (Math.max(-12, Math.min(12, dx * 0.4)) - vx) * 0.25;
      el.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0)`;
      if (!el.classList.contains("is-hover") && !el.classList.contains("is-down")) {
        wrap.style.transform = `translate(-4px,-4px) rotate(${vx.toFixed(2)}deg)`;
      } else {
        wrap.style.transform = "";
      }
      if (Math.abs(dx) > 0.2 || Math.abs(dy) > 0.2 || Math.abs(vx) > 0.2) {
        raf = requestAnimationFrame(loop);
      } else {
        raf = 0;
      }
    }

    const wake = () => { if (!raf) raf = requestAnimationFrame(loop); };

    addEventListener("pointermove", e => {
      if (e.pointerType !== "mouse") return;
      tx = e.clientX;
      ty = e.clientY;
      if (!visible) {
        x = tx; y = ty;
        visible = true;
        el.classList.add("is-visible");
      }
      const target = e.target;
      const isText = target && target.closest(TEXT_INPUT);
      const isHover = !isText && target && target.closest(INTERACTIVE);
      const isHero = !isHover && !isText && target && target.closest(".hero");
      el.classList.toggle("is-text", Boolean(isText));
      el.classList.toggle("is-hover", Boolean(isHover));
      el.classList.toggle("is-wiping", Boolean(isHero));

      if (el.classList.contains("is-down") && performance.now() - lastBubble > 55) {
        lastBubble = performance.now();
        spawnBubble(tx + 8, ty + 10);
      }
      wake();
    }, { passive: true });

    addEventListener("pointerdown", e => {
      if (e.pointerType !== "mouse") return;
      el.classList.add("is-down");
      if (!el.classList.contains("is-text")) {
        spawnBurst(e.clientX, e.clientY);
        spawnBubble(e.clientX + 6, e.clientY + 6);
      }
    }, { passive: true });

    addEventListener("pointerup", () => {
      el.classList.remove("is-down");
    }, { passive: true });

    document.addEventListener("pointerleave", () => {
      visible = false;
      el.classList.remove("is-visible", "is-down", "is-hover", "is-wiping");
    });
  }
}
