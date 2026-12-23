(() => {
  function getProjectBaseUrl() {
    const scriptEl =
      document.currentScript ||
      document.querySelector('script[src*="js/stepper.js"], script[src*="js/app.js"]');

    if (!scriptEl) return new URL("./", window.location.href);
    return new URL("../", scriptEl.src);
  }

  const PROJECT_BASE_URL = getProjectBaseUrl();

  const STEP_SLUGS = ["crear", "financiamiento", "transparencia", "cerrar"];

  function inferStepIdFromHref(href) {
    if (!href) return "";
    const lower = href.toLowerCase();
    if (lower.includes("crear-una-organizacion")) return "crear";
    if (lower.includes("financiamiento")) return "financiamiento";
    if (lower.includes("transparencia")) return "transparencia";
    if (lower.includes("cerrar-una-organizacion")) return "cerrar";
    return "";
  }

  function applyStepStates(listEl, activeStepId) {
    const steps = Array.from(listEl.querySelectorAll(":scope > li.step"));
    if (!steps.length) return;

    const activeIndex = STEP_SLUGS.indexOf(activeStepId);

    steps.forEach((li, index) => {
      const link = li.querySelector("a");
      const stepId =
        li.dataset.stepId ||
        inferStepIdFromHref(link?.getAttribute("href")) ||
        STEP_SLUGS[index] ||
        "";

      if (stepId && !li.dataset.stepId) {
        li.dataset.stepId = stepId;
      }

      const isCurrent = activeStepId ? stepId === activeStepId : index === 0;
      const isBeforeCurrent = activeIndex > -1 && index < activeIndex;

      li.classList.toggle("completed", isCurrent);
      li.classList.toggle("is-done", isBeforeCurrent);

      if (isCurrent) {
        li.setAttribute("aria-current", "step");
        if (link) {
          link.setAttribute("aria-current", "step");
        }
      } else {
        li.removeAttribute("aria-current");
        if (link) {
          link.removeAttribute("aria-current");
        }
      }
    });
  }

  async function hydrateFromJson(listEl, sourcePath) {
    try {
      const url = new URL(sourcePath, PROJECT_BASE_URL);
      const res = await fetch(url.href, { headers: { Accept: "application/json" } });
      if (!res.ok) return;

      const data = await res.json();
      const items = Array.isArray(data?.menu) ? data.menu : [];
      if (!items.length) return;

      const steps = Array.from(listEl.querySelectorAll(":scope > li.step"));
      steps.forEach((li, index) => {
        const item = items[index];
        if (!item) return;

        const titleEl = li.querySelector(".step__label h3");
        const descEl = li.querySelector(".step__label p");
        const linkEl = li.querySelector("a");

        if (item.id) li.dataset.stepId = item.id;
        if (titleEl && item.name) titleEl.textContent = item.name;
        if (descEl && item.descrip) descEl.textContent = item.descrip;

        if (linkEl && item.link) {
          linkEl.href = new URL(item.link, PROJECT_BASE_URL).href;
        }
      });
    } catch (err) {
      console.warn("[stepper.js] No se pudo hidratar desde JSON, se mantiene el HTML base:", err);
    }
  }

  async function initSteppers() {
    const sections = Array.from(document.querySelectorAll("[data-active-step]"));

    for (const section of sections) {
      const activeStep = (section.dataset.activeStep || "").trim().toLowerCase();
      const listEl = section.querySelector("ul.steppers");
      if (!listEl) continue;

      const jsonSource =
        listEl.dataset.stepperSource ||
        section.dataset.stepperSource ||
        "data/soy-una-organizacion/ciclo-de-vida.json";

      await hydrateFromJson(listEl, jsonSource);
      applyStepStates(listEl, activeStep);
    }
  }

  document.addEventListener("DOMContentLoaded", initSteppers);
  document.addEventListener("componentsLoaded", initSteppers);
})();