(() => {
  function getProjectBaseUrl() {
    const scriptEl =
      document.currentScript ||
      document.querySelector('script[src*="js/banner.js"], script[src*="js/app.js"]');

    if (!scriptEl) return new URL("./", window.location.href);
    return new URL("../", scriptEl.src);
  }

  const PROJECT_BASE_URL = getProjectBaseUrl();

    function applyBannerData(section, fallbackItem = null) {
        const titleEl = section.querySelector("[data-banner-title]");
        const descEl = section.querySelector("[data-banner-description]");
        const currentHost = section.querySelector("[data-banner-current]");
        const currentTextEl = currentHost?.querySelector("p") || currentHost;
        const homeLink = section.querySelector("[data-banner-home]");
        const sectionLink = section.querySelector("[data-banner-section]");

        const title = section.dataset.bannerTitle || fallbackItem?.name || "";
        const description = section.dataset.bannerDescription || fallbackItem?.descrip || "";
        const crumb = section.dataset.bannerCrumb || title;

        if (homeLink) {
            homeLink.setAttribute("href", new URL("index.html", PROJECT_BASE_URL).href);
        }
        if (sectionLink) {
            sectionLink.setAttribute("href", new URL("soy-una-organizacion.html", PROJECT_BASE_URL).href);
        }
        if (titleEl && title) titleEl.textContent = title;
        if (descEl && description) descEl.textContent = description;
        if (currentTextEl && crumb) currentTextEl.textContent = crumb;
    }

  async function loadLifecycleMap(sourcePath) {
    try {
      const url = new URL(sourcePath, PROJECT_BASE_URL);
      const res = await fetch(url.href, { headers: { Accept: "application/json" } });
      if (!res.ok) return new Map();

      const data = await res.json();
      const items = Array.isArray(data?.menu) ? data.menu : [];
      return new Map(items.filter((item) => item.id).map((item) => [item.id, item]));
    } catch {
      return new Map();
    }
  }

  async function initBanners() {
    const sections = Array.from(document.querySelectorAll("[data-banner-key], [data-banner-title]"));
    if (!sections.length) return;

    const lifecycleMap = await loadLifecycleMap("data/soy-una-organizacion/ciclo-de-vida.json");

    for (const section of sections) {
      if (!section.querySelector(".bannerGeneral")) continue;
      const key = (section.dataset.bannerKey || "").trim().toLowerCase();
      const fallbackItem = key ? lifecycleMap.get(key) : null;
      applyBannerData(section, fallbackItem);
    }
  }

  document.addEventListener("DOMContentLoaded", initBanners);
  document.addEventListener("componentsLoaded", initBanners);
})();