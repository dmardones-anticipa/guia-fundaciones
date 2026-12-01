const root=document.documentElement;
// 1. Restaurar valores guardados inmediatamente en <html>
const saveContrast=localStorage.getItem('contrast') ?? 'normal';
const saveFontSize=localStorage.getItem('fontSize') ?? 'medium';
root.dataset.contrast=saveContrast;
root.dataset.size=saveFontSize;
// 2. Marcar visualmente los inputs una vez que app.js inyecte los componentes
document.addEventListener('componentsLoaded', () =>{
    const contrastInput=document.getElementById('contrastTheme');
    if(contrastInput){
        // Verifica si en tu CSS usas 'high' o 'hight' para que coincida
        contrastInput.checked=(saveContrast==='high');
    }
    const fontRadios=document.querySelectorAll('input[name="fontTheme"]');
    fontRadios.forEach(radio =>{
        const sizeValue=radio.id.replace('font', '').toLowerCase();
        if(saveFontSize.toLowerCase() === sizeValue){
            radio.checked=true;
        }
    });
});
// 3. Delegación de eventos para escuchar los cambios en cualquier momento
document.addEventListener('change', (e) =>{
    //===========================================
    /* Alto contraste */
    if(e.target.id === 'contrastTheme'){
        // Verifica si en tu CSS usas 'high' o 'hight'
        const contrast=e.target.checked ? 'high' : 'normal';
        root.dataset.contrast=contrast;
        localStorage.setItem('contrast', contrast);
    }
    //===========================================
    /* Cambio de tamaño de las fonts */
    if(e.target.name === 'fontTheme'){
        let selectedSize = 'medium';
        if (e.target.id === 'fontSmall') selectedSize='small';
        if (e.target.id === 'fontMedium') selectedSize='medium'; // Corregido 'meium' -> 'medium'
        if (e.target.id === 'fontLarge') selectedSize='large';

        root.dataset.size=selectedSize;
        localStorage.setItem('fontSize', selectedSize);
    }
});