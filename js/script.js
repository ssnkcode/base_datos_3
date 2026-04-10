async function copyCommand(elementId) {
    const element = document.getElementById(elementId);
    const text = element.innerText;
    
    try {
        await navigator.clipboard.writeText(text);
        const btn = event.target;
        const originalText = btn.innerHTML;
        btn.innerHTML = '✅ Copiado!';
        setTimeout(() => {
            btn.innerHTML = originalText;
        }, 1500);
    } catch (err) {
        alert('Error al copiar');
    }
}