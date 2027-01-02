/* Custom cursor-sized Sterilines Spray Bottle cursor for fine-pointer devices */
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
        <svg class="scrubber-svg" viewBox="0 0 36 36" fill="none">
          <defs>
            <linearGradient id="spBody" x1="12" y1="14" x2="29" y2="33" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#ffffff"/>
              <stop offset="55%" stop-color="#e8f0fc"/>
              <stop offset="100%" stop-color="#c3d7f4"/>
            </linearGradient>
            <linearGradient id="spLiquid" x1="14" y1="20" x2="28" y2="33" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#2e7de9"/>
              <stop offset="100%" stop-color="#0a1f5c"/>
            </linearGradient>
            <linearGradient id="spHead" x1="6" y1="4" x2="21" y2="14" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#f0394a"/>
              <stop offset="45%" stop-color="#cf1220"/>
              <stop offset="100%" stop-color="#930a14"/>
            </linearGradient>
            <linearGradient id="spMist" x1="1" y1="2" x2="9" y2="10" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="rgba(46,125,233,0.75)"/>
              <stop offset="100%" stop-color="rgba(255,255,255,0)"/>
            </linearGradient>
          </defs>

          <!-- Hover spray mist cone & droplets from top-left nozzle -->
          <g class="spray-mist">
            <path d="M7.5 7.5 L1.5 2.5 L0.8 6.8 Z" fill="url(#spMist)" opacity="0.65"/>
            <circle cx="3.2" cy="3.6" r="1.1" fill="#2e7de9"/>
            <circle cx="1.6" cy="6.2" r="0.85" fill="#cf1220"/>
            <circle cx="5.2" cy="2.0" r="0.8" fill="#0a1f5c"/>
            <path d="M4.2 8.2 4.6 9.5 5.9 9.9 4.6 10.3 4.2 11.6 3.8 10.3 2.5 9.9 3.8 9.5Z" fill="#2e7de9"/>
          </g>

          <!-- Spray bottle tilted -28deg so nozzle sits right at top-left cursor hotspot -->
          <g transform="translate(6 4) rotate(-26 12 14)">
            <!-- Neck collar -->
            <rect x="9.5" y="10.8" width="5.2" height="3.2" rx="1" fill="#0a1f5c"/>
            <!-- Rounded bottle body -->
            <path d="M9.6 13.8 C7.0 15.2 5.4 17.8 5.4 20.8 L5.4 28.4 C5.4 30.2 6.8 31.4 8.6 31.4 L15.6 31.4 C17.4 31.4 18.8 30.2 18.8 28.4 L18.8 20.8 C18.8 17.8 17.2 15.2 14.6 13.8 Z" fill="url(#spBody)" stroke="#0a1f5c" stroke-width="1.2"/>
            <!-- Cleaning liquid inside bottle -->
            <path d="M6.4 21.8 Q9.6 20.8 12.1 21.8 T17.8 21.6 L17.8 28.3 C17.8 29.5 16.9 30.4 15.6 30.4 L8.6 30.4 C7.3 30.4 6.4 29.5 6.4 28.3 Z" fill="url(#spLiquid)" opacity="0.92"/>
            <!-- Specular glass shine -->
            <path d="M7.6 17.2 C7.2 19.2 7.2 24.5 7.4 28.2" stroke="rgba(255,255,255,0.85)" stroke-width="1.15" stroke-linecap="round"/>
            <!-- Trigger lever (animates on hover & click) -->
            <path class="spray-trigger" d="M8.8 9.2 L5.8 11.4 C5.3 11.8 5.4 12.7 6.0 12.8 L7.4 12.9 L9.8 10.6 Z" fill="#0a1f5c"/>
            <!-- Red sprayer head + nozzle -->
            <path d="M5.4 5.8 L15.6 6.2 C17.0 6.3 17.8 7.5 17.6 9.0 L17.2 10.8 L9.2 10.8 L7.4 8.8 L5.2 8.6 C4.5 8.5 4.2 7.9 4.3 7.1 C4.4 6.3 4.8 5.8 5.4 5.8 Z" fill="url(#spHead)"/>
            <!-- Nozzle tip cap -->
            <rect x="3.5" y="5.7" width="2.2" height="3.1" rx="0.8" fill="#0a1f5c"/>
            <!-- Tiny white highlight on sprayer head -->
            <path d="M8.5 6.9 L14.4 7.1" stroke="rgba(255,255,255,0.55)" stroke-width="0.9" stroke-linecap="round"/>
          </g>
        </svg>
      </div>
    `;
    document.body.appendChild(el);

    const wrap = el.querySelector(".scrubber-wrap");
    let tx = -100, ty = -100, x = -100, y = -100, vx = 0;
    let visible = false, raf = 0, lastMist = 0;

    const INTERACTIVE = "a,button,.key,[role='button'],summary,label[for],select";
    const TEXT_INPUT = "input:not([type='checkbox']):not([type='radio']):not([type='range']),textarea,[contenteditable='true']";

    const spawnMist = (px, py, count = 1) => {
      for (let i = 0; i < count; i++) {
        const b = document.createElement("span");
        b.className = "scrubber-bubble";
        b.style.left = (px + 2) + "px";
        b.style.top = (py + 2) + "px";
        const ang = -2.55 + (Math.random() - 0.5) * 0.95; // spray cone up-left
        const dist = 14 + Math.random() * 18;
        b.style.setProperty("--bx", (Math.cos(ang) * dist).toFixed(1) + "px");
        b.style.setProperty("--by", (Math.sin(ang) * dist).toFixed(1) + "px");
        document.body.appendChild(b);
        b.addEventListener("animationend", () => b.remove(), { once: true });
      }
    };

    function loop() {
      const dx = tx - x, dy = ty - y;
      x += dx * 0.48;
      y += dy * 0.48;
      vx += (Math.max(-10, Math.min(10, dx * 0.35)) - vx) * 0.25;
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
      el.classList.toggle("is-text", Boolean(isText));
      el.classList.toggle("is-hover", Boolean(isHover));

      if (el.classList.contains("is-down") && performance.now() - lastMist > 65) {
        lastMist = performance.now();
        spawnMist(tx, ty, 2);
      }
      wake();
    }, { passive: true });

    addEventListener("pointerdown", e => {
      if (e.pointerType !== "mouse") return;
      el.classList.add("is-down");
      if (!el.classList.contains("is-text")) {
        spawnMist(e.clientX, e.clientY, 4);
      }
    }, { passive: true });

    addEventListener("pointerup", () => {
      el.classList.remove("is-down");
    }, { passive: true });

    document.addEventListener("pointerleave", () => {
      visible = false;
      el.classList.remove("is-visible", "is-down", "is-hover");
    });
  }
}
