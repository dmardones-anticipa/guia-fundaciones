function getProjectBaseUrl() {
    const scriptEl =
        document.currentScript ||
        document.querySelector('script[src*="js/app.js"], script[src*="js/menu.js"]');

    if (!scriptEl) return new URL("./", window.location.href);
    return new URL("../", scriptEl.src);
}

const PROJECT_BASE_URL = getProjectBaseUrl();

function normalizePath(pathname) {
    return pathname
        .replace(/index\.html$/i, "")
        .replace(/\/+$/, "") || "/";
}

export async function renderHeaderMenu(menuJsonUrl = "data/menu.json") {
    const nav = document.querySelector("[data-menu-container]");
    if (!nav) return;

    // Ajusta logo y enlace de inicio según la profundidad real del proyecto
    const homeLink = document.querySelector("[data-nav-home]");
    if (homeLink) homeLink.setAttribute("href", new URL("index.html", PROJECT_BASE_URL).href);

    const logoImg = document.querySelector("[data-asset-src]");
    if (logoImg) {
        logoImg.setAttribute("src", new URL(logoImg.dataset.assetSrc, PROJECT_BASE_URL).href);
    }

    try {
        const resolvedUrl = new URL(menuJsonUrl, PROJECT_BASE_URL);
        const res = await fetch(resolvedUrl.href, { headers: { Accept: "application/json" } });
        if (!res.ok) throw new Error(`Error ${res.status} al cargar ${resolvedUrl.href}`);

        const data = await res.json();
        const items = Array.isArray(data?.menu) ? data.menu : [];

        const currentPath = normalizePath(window.location.pathname);
        const fragment = document.createDocumentFragment();

        for (const item of items) {
            const a = document.createElement("a");
            a.className = "nav__button";

            const targetUrl = item.link
                ? new URL(item.link, PROJECT_BASE_URL)
                : new URL("index.html", PROJECT_BASE_URL);

            a.href = targetUrl.href;

            if (normalizePath(targetUrl.pathname) === currentPath) {
                a.classList.add("is-active");
                a.setAttribute("aria-current", "page");
            }

            const span = document.createElement("p");
            span.textContent = item.name ?? "";
            a.appendChild(span);

            fragment.appendChild(a);
        }

        nav.replaceChildren(fragment);
        document.dispatchEvent(new CustomEvent("headerMenuRendered", { bubbles: true }));
    } catch (err) {
        console.error(err);
    }
}

document.addEventListener("componentsLoaded", () => {
    renderHeaderMenu();
});