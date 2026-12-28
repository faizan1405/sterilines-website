/* Custom mini scrubber cursor for fine-pointer devices */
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
        <svg class="scrubber-svg" viewBox="0 0 32 32" fill="none">
          <defs>
            <linearGradient id="scPad" x1="4" y1="13" x2="26" y2="27" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#ffffff"/>
              <stop offset="55%" stop-color="#e5eefb"/>
              <stop offset="100%" stop-color="#b9d0f2"/>
            </linearGradient>
            <linearGradient id="scGrip" x1="6" y1="3" x2="24" y2="15" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#173891"/>
              <stop offset="100%" stop-color="#0a1f5c"/>
            </linearGradient>
          </defs>
          <!-- mini ergonomic scrubber handle -->
          <path d="M10.5 4.2c1.2-1.2 4.6-1.2 6.8.5l4.4 3.5c1 .8 1.2 2.1.4 3.1l-1.5 1.9-11.2-8.7 1.1-.3Z" fill="url(#scGrip)"/>
          <!-- Sterilines red clamp bar -->
          <rect x="6.5" y="10.2" width="16.5" height="3.2" rx="1.6" transform="rotate(20 14.7 11.8)" fill="#cf1220"/>
          <!-- soft scrubbing sponge pad -->
          <rect x="4.5" y="13.4" width="18.5" height="7.6" rx="3" transform="rotate(20 13.7 17.2)" fill="url(#scPad)" stroke="#0a1f5c" stroke-width="1.2"/>
          <!-- micro-bristle dots -->
          <circle cx="9.2" cy="15.8" r=".85" fill="#4e5a7a"/>
          <circle cx="12.6" cy="17" r=".85" fill="#4e5a7a"/>
          <circle cx="16" cy="18.2" r=".85" fill="#4e5a7a"/>
          <circle cx="19.3" cy="19.4" r=".85" fill="#4e5a7a"/>
          <!-- pinpoint hotspot at top-left tip -->
          <circle cx="5" cy="4" r="2.1" fill="#cf1220" stroke="#ffffff" stroke-width="1.1"/>
          <!-- hover sparkles -->
          <g class="scrubber-sparkles">
            <path d="M25.5 3.5 26.2 5.6 28.3 6.3 26.2 7 25.5 9.1 24.8 7 22.7 6.3 24.8 5.6Z" fill="#cf1220"/>
            <circle cx="29" cy="11.5" r="1.2" fill="#1f62c4"/>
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
      x += dx * 0.42;
      y += dy * 0.42;
      vx += (Math.max(-14, Math.min(14, dx * 0.45)) - vx) * 0.25;
      el.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0)`;
      if (!el.classList.contains("is-hover") && !el.classList.contains("is-down")) {
        wrap.style.transform = `translate(-5px,-4px) rotate(${vx.toFixed(2)}deg)`;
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
