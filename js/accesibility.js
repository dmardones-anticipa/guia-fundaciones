const root=document.documentElement;
// 1. Restaurar valores guardados inmediatamente en <html>
const savedTheme=localStorage.getItem('theme') ?? root.dataset.theme ?? 'light';
const saveContrast=localStorage.getItem('contrast') ?? 'normal';
const saveFontSize=localStorage.getItem('fontSize') ?? 'medium';
root.dataset.theme=savedTheme;
root.dataset.contrast=saveContrast;
root.dataset.size=saveFontSize;

function syncInput(){
    const darckInput=document.getElementById('darkTheme');
    const lightInput=document.getElementById('lightTheme');
    if(darckInput && lightInput){
        darckInput.checked=(savedTheme==='dark');
        lightInput.checked=(savedTheme==='light');
    }
    const contrastInput=document.getElementById('contrastTheme');
    if(contrastInput){
        contrastInput.checked=(saveContrast==='high');
    }
    const fontRadios=document.querySelectorAll('input[name="fontTheme"]');
    fontRadios.forEach(radio =>{
        const sizeValue=radio.id.replace('font', '').toLowerCase();
        if(saveFontSize.toLowerCase() === sizeValue){
            radio.checked=true;
        }
    });
}
document.addEventListener('DOMContentLoaded', syncInput);

document.addEventListener('change', (e)=>{
    if(e.target.name==='themeMode'){
        const theme=e.target.id==='darkTheme' ? 'dark' : 'light';
        root.dataset.theme=theme;
        localStorage.setItem('theme', theme);
    }
    if(e.target.id==='contrastTheme'){
        const contrast=e.target.checked ? 'high' : 'normal';
        root.dataset.contrast=contrast;
        localStorage.setItem('contrast', contrast);
    }
    if(e.target.name === 'fontTheme'){
        let selectedSize = 'medium';
        if (e.target.id === 'fontSmall') selectedSize='small';
        if (e.target.id === 'fontMedium') selectedSize='medium'; // Corregido 'meium' -> 'medium'
        if (e.target.id === 'fontLarge') selectedSize='large';

        root.dataset.size=selectedSize;
        localStorage.setItem('fontSize', selectedSize);
    }
})
