(() => {
  function getProjectBaseUrl() {
    const scriptEl =
      document.currentScript ||
      document.querySelector('script[src*="js/footer.js"], script[src*="js/menu.js"], script[src*="js/app.js"]');

    if (!scriptEl) return new URL("./", window.location.href);
    return new URL("../", scriptEl.src);
  }

  const PROJECT_BASE_URL = getProjectBaseUrl();
  let isRendering = false;

  function resolveFooterAssets() {
    const homeLink = document.querySelector(".footer__logo a[data-footer-home], .footer__logo a");
    if (homeLink) {
      homeLink.setAttribute("href", new URL("index.html", PROJECT_BASE_URL).href);
    }

    const logoImg = document.querySelector(".footer__logo img[data-asset-src], .footer__logo img");
    if (logoImg) {
      const rawAsset = logoImg.dataset.assetSrc || logoImg.getAttribute("src") || "img/Logo.svg";
      logoImg.setAttribute("src", new URL(rawAsset, PROJECT_BASE_URL).href);
    }
  }

  async function renderFooterMenu(menuJsonUrl = "data/menu.json") {
    const listEl = document.querySelector("[data-footer-menu-container]");
    if (!listEl) return;

    try {
      const url = new URL(menuJsonUrl, PROJECT_BASE_URL);
      const res = await fetch(url.href, { headers: { Accept: "application/json" } });
      if (!res.ok) throw new Error(`Error ${res.status} al cargar ${url.href}`);

      const data = await res.json();
      const items = Array.isArray(data?.menu) ? data.menu : [];
      if (!items.length) return;

      const fragment = document.createDocumentFragment();
      for (const item of items) {
        const li = document.createElement("li");
        const a = document.createElement("a");
        a.href = item.link
          ? new URL(item.link, PROJECT_BASE_URL).href
          : new URL("index.html", PROJECT_BASE_URL).href;
        a.textContent = item.name ?? "";
        li.appendChild(a);
        fragment.appendChild(li);
      }

      listEl.replaceChildren(fragment);
    } catch (err) {
      console.error("[footer.js] Menú:", err);
    }
  }

  async function renderFooterSocial(socialJsonUrl = "data/social.json") {
    const listEl = document.querySelector("[data-footer-social-container]");
    if (!listEl) return;

    try {
      const url = new URL(socialJsonUrl, PROJECT_BASE_URL);
      const res = await fetch(url.href, { headers: { Accept: "application/json" } });
      if (!res.ok) throw new Error(`Error ${res.status} al cargar ${url.href}`);

      const data = await res.json();
      const items = Array.isArray(data?.social) ? data.social : [];
      if (!items.length) return;

      const fragment = document.createDocumentFragment();
      for (const item of items) {
        const li = document.createElement("li");
        li.className = "social-list__item";

        const a = document.createElement("a");
        a.className = "social-list__link";
        a.href = item.url || "#";
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        a.setAttribute("aria-label", item.name || "Red social");
        a.title = item.name || "";

        if (item.icon) {
          const img = document.createElement("img");
          img.className = "social-list__icon";
          img.src = new URL(item.icon, PROJECT_BASE_URL).href;
          img.alt = "";
          img.setAttribute("aria-hidden", "true");
          a.appendChild(img);
        }

        const label = document.createElement("span");
        label.className = "social-list__label";
        label.textContent = item.name ?? "";
        a.appendChild(label);

        li.appendChild(a);
        fragment.appendChild(li);
      }

      listEl.replaceChildren(fragment);
    } catch (err) {
      console.error("[footer.js] Redes sociales:", err);
    }
  }

  async function initFooter() {
    if (isRendering) return;
    isRendering = true;
    try {
      resolveFooterAssets();
      await Promise.all([renderFooterMenu(), renderFooterSocial()]);
      document.dispatchEvent(new CustomEvent("footerRendered", { bubbles: true }));
    } finally {
      isRendering = false;
    }
  }

  document.addEventListener("DOMContentLoaded", initFooter);
  document.addEventListener("componentsLoaded", initFooter);
})();