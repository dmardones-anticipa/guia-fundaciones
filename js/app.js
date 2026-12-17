document.addEventListener("DOMContentLoaded", () => {
    loadComponents();
});

function getProjectBaseUrl() {
    const scriptEl =
        document.currentScript ||
        document.querySelector('script[src*="js/app.js"]');

    if (!scriptEl) {
        return new URL("./", window.location.href);
    }
    return new URL("../", scriptEl.src);
}

const PROJECT_BASE_URL = getProjectBaseUrl();

async function executeScripts(container) {
    const scripts = Array.from(container.querySelectorAll("script"));
    for (const oldScript of scripts) {
        if (oldScript.dataset.executed === "true") continue;
        const newScript = document.createElement("script");
        for (const { name, value } of oldScript.attributes) {
            if (name === "src") {
                const resolvedSrc = new URL(value, PROJECT_BASE_URL).href;
                newScript.setAttribute("src", resolvedSrc);
            } else {
                newScript.setAttribute(name, value);
            }
        }
        newScript.dataset.executed = "true";
        if (oldScript.src) {
            await new Promise((resolve, reject) => {
                newScript.addEventListener("load", resolve, { once: true });
                newScript.addEventListener("error", () => {
                    reject(new Error(`Error cargando script: ${newScript.src}`));
                }, { once: true });
                oldScript.replaceWith(newScript);
            });
        } else {
            newScript.textContent = `(() => {\n${oldScript.textContent}\n})();`;
            oldScript.replaceWith(newScript);
        }
    }
}

async function loadComponents(container = document) {
    const elements = container.querySelectorAll("[data-component]");
    const loadTasks = Array.from(elements).map(async (element) => {
        const rawPath = element.getAttribute("data-component");
        const resolvedUrl = new URL(rawPath, PROJECT_BASE_URL);
        try {
            const response = await fetch(resolvedUrl.href);
            if (!response.ok) {
                throw new Error(`Error ${response.status} al cargar ${resolvedUrl.href}`);
            }
            const htmlContent = await response.text();
            element.innerHTML = htmlContent;
            element.removeAttribute("data-component");
            await executeScripts(element);
            await loadComponents(element);
        } catch (error) {
            console.error(error);
            element.innerHTML = `<p style="color:red; padding:1rem;">Error cargando: ${rawPath}</p>`;
        }
    });

    await Promise.all(loadTasks);
    if (container === document) {
        document.dispatchEvent(new CustomEvent("componentsLoaded"));
    }
}