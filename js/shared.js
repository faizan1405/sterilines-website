/* Shared Enquiry State, Mobile Nav, and Social Share Helpers across all pages */
window.SterilinesShared = (() => {
  const KEY = "sterilines-enquiry";

  function loadState() {
    try {
      const s = JSON.parse(sessionStorage.getItem(KEY) || "{}");
      return {
        items: Array.isArray(s.items) ? s.items : [],
        type: typeof s.type === "string" && s.type ? s.type : "Product supply",
        raw: s
      };
    } catch {
      return { items: [], type: "Product supply", raw: {} };
    }
  }

  function saveItems(items, type) {
    const s = loadState();
    const next = { ...s.raw, items, type: type || s.type };
    try { sessionStorage.setItem(KEY, JSON.stringify(next)); } catch {}
    syncTray();
  }

  function addItem(label) {
    const s = loadState();
    if (!s.items.includes(label)) {
      s.items.push(label);
      saveItems(s.items, s.type);
      return true;
    }
    return false;
  }

  function toggleItem(label) {
    const s = loadState();
    const idx = s.items.indexOf(label);
    let added = false;
    if (idx < 0) { s.items.push(label); added = true; }
    else s.items.splice(idx, 1);
    saveItems(s.items, s.type);
    return added;
  }

  function hasItem(label) {
    return loadState().items.includes(label);
  }

  function syncTray() {
    const tray = document.getElementById("tray");
    const trayText = document.getElementById("trayText");
    if (!tray || !trayText) return;
    const n = loadState().items.length;
    trayText.textContent = n === 1 ? "1 product selected" : `${n} products selected`;
    tray.hidden = !n;
  }

  function initNav() {
    const bar = document.getElementById("bar");
    const btn = document.getElementById("menuBtn");
    const nav = document.getElementById("nav");
    if (!bar || !btn || !nav) return;
    const setMenu = v => {
      bar.classList.toggle("open", v);
      btn.setAttribute("aria-expanded", String(v));
      btn.textContent = v ? "Close" : "Menu";
    };
    btn.onclick = () => setMenu(!bar.classList.contains("open"));
    nav.onclick = e => { if (e.target.closest("a")) setMenu(false); };
    addEventListener("keydown", e => { if (e.key === "Escape") setMenu(false); });
    addEventListener("scroll", () => bar.classList.toggle("solid", scrollY > 40), { passive: true });
    bar.classList.toggle("solid", scrollY > 40);
  }

  function shareLinks({ title, text, url }) {
    const targetUrl = url || location.href;
    const message = `${title} — ${text}\n${targetUrl}`;
    return {
      whatsapp: `https://wa.me/?text=${encodeURIComponent(message)}`,
      facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(targetUrl)}`,
      copy: async btn => {
        try {
          await navigator.clipboard.writeText(targetUrl);
          const old = btn.textContent;
          btn.textContent = "Link copied";
          setTimeout(() => { btn.textContent = old; }, 1800);
        } catch {
          prompt("Copy link:", targetUrl);
        }
      }
    };
  }

  return { KEY, loadState, saveItems, addItem, toggleItem, hasItem, syncTray, initNav, shareLinks };
})();
