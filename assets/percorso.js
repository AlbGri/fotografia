// Spunte degli esercizi di "Percorso a casa": restano nel browser di chi le mette, una chiave per esercizio
const PREFISSO = 'fotografia/percorso/';

function salvaSpunta(casella) {
    try {
        if (casella.checked) localStorage.setItem(PREFISSO + casella.id, '1');
        else localStorage.removeItem(PREFISSO + casella.id);
    } catch (e) { /* archivio non disponibile: la spunta vale fino alla chiusura della pagina */ }
}

document.addEventListener('DOMContentLoaded', () => {
    for (const casella of document.querySelectorAll('.esercizio input[type="checkbox"]')) {
        try { casella.checked = localStorage.getItem(PREFISSO + casella.id) === '1'; } catch (e) { /* come sopra */ }
        casella.addEventListener('change', () => salvaSpunta(casella));
    }
});
