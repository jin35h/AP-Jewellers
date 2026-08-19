/**
 * A P JEWELLERS — SITE CONFIG
 * Single source of truth for facts that repeat across pages.
 * [CONFIRM] items are placeholders pending owner confirmation —
 * see design-system.md "Open placeholders" before launch.
 */
const SITE = {
  name: "A P Jewellers",
  url: "https://apjewellers.vercel.app",
  phoneDisplay: "098259 25718",
  phoneHref: "tel:+919825925718",
  phoneDisplayAlt: "099093 04400",
  phoneHrefAlt: "tel:+919909304400",
  whatsappHref: "https://wa.me/919825925718",
  email: "apjewellers001@gmail.com",
  addressLine1: "Soniwada Naka, Nava Bazar",
  addressLine2: "Prantij, Dist. Sabarkantha, Gujarat 383205",
  landmark: "Near Mahadev Mandir, Nava Bazar",
  hoursNote: "Open daily · Closes 7:30 PM · Call to confirm exact hours",
  facebook: "https://www.facebook.com/apjewellersprantij",
  gstin: "24BGRPS4689H1ZK"
};

document.addEventListener("DOMContentLoaded", () => {
  renderOffers();
  initNav();
  initInstallPrompt();
  initFooterYear();
});

/* ---------------- Offers rendering ---------------- */
function renderOffers() {
  const grid = document.getElementById("offersGrid");
  if (!grid || typeof OFFERS_DATA === "undefined") return;

  const active = OFFERS_DATA.filter(o => o.active);

  if (active.length === 0) {
    grid.innerHTML = `<div class="offers-empty">No festival offers running right now — check back soon, or call ${SITE.phoneDisplay} to ask about current pricing.</div>`;
    return;
  }

  grid.innerHTML = active.map(offer => `
    <article class="offer-card">
      <div class="offer-card__media">
        ${offer.image
          ? `<img src="${offer.image}" alt="${escapeHtml(offer.imageAlt || offer.title)}" loading="lazy" width="480" height="300">`
          : `<span class="img-brief">[Placeholder — add photo]<br>${escapeHtml(offer.imageBrief || "")}</span>`
        }
        <span class="offer-card__ribbon">${escapeHtml(offer.ribbon)}</span>
        <div class="hallmark offer-card__seal" aria-hidden="true">${hallmarkIconSvg()}</div>
      </div>
      <div class="offer-card__body">
        <h3>${escapeHtml(offer.title)}</h3>
        <p>${escapeHtml(offer.description)}</p>
        <span class="offer-card__meta">${escapeHtml(offer.validity)}</span>
        <a class="btn btn--outline btn--sm" href="${offer.ctaLink}">${escapeHtml(offer.ctaLabel)}</a>
      </div>
    </article>
  `).join("");
}

function hallmarkIconSvg() {
  return `<svg viewBox="0 0 24 24" fill="none"><path d="M12 3l2.2 4.6 5 .7-3.6 3.6.9 5-4.5-2.4-4.5 2.4.9-5-3.6-3.6 5-.7L12 3z" stroke-width="1.3" stroke-linejoin="round"/></svg>`;
}

function escapeHtml(str) {
  const div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
}

/* ---------------- Mobile nav ---------------- */
function initNav() {
  const toggle = document.getElementById("navToggle");
  const nav = document.getElementById("mobileNav");
  if (!toggle || !nav) return;

  toggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(isOpen));
    document.body.style.overflow = isOpen ? "hidden" : "";
  });

  nav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      nav.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
      document.body.style.overflow = "";
    });
  });
}

/* ---------------- PWA install banner ---------------- */
let deferredInstallPrompt = null;

function initInstallPrompt() {
  const banner = document.getElementById("installBanner");
  const installBtn = document.getElementById("installBtn");
  const closeBtn = document.getElementById("installClose");
  if (!banner) return;

  // Don't re-show if dismissed this session or already installed
  if (sessionStorage.getItem("installDismissed") === "1") return;
  if (window.matchMedia("(display-mode: standalone)").matches) return;

  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    deferredInstallPrompt = e;
    banner.classList.add("is-visible");
  });

  installBtn?.addEventListener("click", async () => {
    if (!deferredInstallPrompt) return;
    deferredInstallPrompt.prompt();
    await deferredInstallPrompt.userChoice;
    deferredInstallPrompt = null;
    banner.classList.remove("is-visible");
  });

  closeBtn?.addEventListener("click", () => {
    banner.classList.remove("is-visible");
    sessionStorage.setItem("installDismissed", "1");
  });

  window.addEventListener("appinstalled", () => {
    banner.classList.remove("is-visible");
  });
}

/* ---------------- Service worker registration ---------------- */
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("sw.js").catch(() => {
      /* fails silently on file:// or unsupported hosts during local preview */
    });
  });
}

function initFooterYear() {
  const el = document.getElementById("year");
  if (el) el.textContent = new Date().getFullYear();
}
