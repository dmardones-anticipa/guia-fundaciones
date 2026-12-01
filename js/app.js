document.addEventListener("DOMContentLoaded", () =>{
    loadComponents();
});

async function loadComponents(container=document){
    const elements=container.querySelectorAll("[data-component]");
    const loadTasks=Array.from(elements).map(async (element) =>{
        const filePath=element.getAttribute("data-component");
        try{
            const response=await fetch(filePath);
            if(!response.ok){
                throw new Error(`Error ${response.status} al cargar ${filePath}`);
            }
            const htmlContent=await response.text();
            // Inyecta el contenido respetando la etiqueta contenedora (header, div, etc.)
            element.innerHTML=htmlContent;
            element.removeAttribute("data-component");
            // Busca y carga componentes anidados dentro del elemento recién inyectado
            await loadComponents(element);
        }catch(error){
            console.error(error);
            element.innerHTML=`<p style="color:red; padding:1rem;">Error cargando: ${filePath}</p>`;
        }
    });
    await Promise.all(loadTasks);
    // Se dispara una sola vez cuando TODOS los niveles terminaron de cargar
    if(container === document){
        document.dispatchEvent(new CustomEvent("componentsLoaded"));
    }
}