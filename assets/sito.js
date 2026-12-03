// Guscio comune: tema, mappa del sito, briciole, riquadri della home. Si carica nella <head>
// senza defer, cosi' il tema scelto vale prima che la pagina si disegni.

// Le pagine per gruppo: mappa, briciole e riquadri della home vengono da qui
const GRUPPI = [
    { nome: 'Per cominciare', pagine: [
        { file: 'primo-scatto', titolo: 'Primo scatto', nota: 'Dalla fotocamera spenta alla foto ingrandita per controllarla.' },
        { file: 'comandi', titolo: 'I comandi', nota: 'Dove sono ghiere e pulsanti, cosa leggere, come verificare.' },
        { file: 'configurazione', titolo: 'La mia configurazione', nota: 'Come ho impostato la fotocamera e dove si cambia.' },
    ] },
    { nome: 'Capire', pagine: [
        { file: 'perche', titolo: 'Perché la foto cambia', nota: 'Diaframma, tempo, ISO: la formica, la luce, lo sfocato e il mosso.' },
        { file: 'obiettivi', titolo: 'I due obiettivi', nota: 'Lo zoom con l\'autofocus e il macro da mettere a fuoco a mano.' },
        { file: 'fuji-o-telefono', titolo: 'Fuji o telefono', nota: 'Quando conviene il telefono e quando la Fuji dà altro.' },
    ] },
    { nome: 'Fare pratica', pagine: [
        { file: 'percorso', titolo: 'Percorso a casa', nota: 'Esercizi brevi, con la fotocamera in mano.' },
        { file: 'campo', titolo: 'Schede sul campo', nota: 'Fiori, insetti, monumenti: da dove partire e come correggere.' },
        { file: 'cambio-obiettivo', titolo: 'Cambio obiettivo', nota: 'Cosa sistemare quando passi dal macro allo zoom e viceversa.' },
    ] },
];
const CHIAVE_TEMA = 'fotografia/tema';

const PAGINA = document.documentElement.dataset.pagina || '';
const GRUPPO = GRUPPI.find(g => g.pagine.some(p => p.file === PAGINA));

// Tema: segue il sistema finche' non si sceglie, poi la scelta resta salvata
let temaScelto = null;
try { temaScelto = localStorage.getItem(CHIAVE_TEMA); } catch (e) { /* archivio non disponibile */ }
if (temaScelto) document.documentElement.dataset.tema = temaScelto;
const scuro = () => (temaScelto || (matchMedia('(prefers-color-scheme: dark)').matches ? 'scuro' : 'chiaro')) === 'scuro';

// La barra del telefono prende il colore della barra del sito; con il tema scelto a mano vale quello
const BARRA = { chiaro: '#f4f6fa', scuro: '#232025' }; // stile:consentito: colori di --surface, servono come testo nei meta

function aggiornaTema() {
    if (temaScelto) for (const m of document.querySelectorAll('meta[name="theme-color"]')) m.content = BARRA[temaScelto];
    const pulsante = document.getElementById('tema');
    pulsante.querySelector('.et').textContent = scuro() ? 'Chiaro' : 'Scuro';
    pulsante.setAttribute('aria-label', 'Passa al tema ' + (scuro() ? 'chiaro' : 'scuro'));
}

function costruisciMappa() {
    const mappa = document.getElementById('mappa');
    mappa.innerHTML = '<h2>Mappa del sito</h2><ul><li><a href="./" data-pagina="">Home</a></li>'
        + GRUPPI.map(g => `<li><details${g === GRUPPO ? ' open' : ''}><summary>${g.nome}</summary><ul>`
            + g.pagine.map(p =>
                `<li><a href="${p.file}.html" data-pagina="${p.file}">${p.titolo}</a></li>`).join('')
            + '</ul></details></li>').join('') + '</ul>';
    mappa.querySelector(`[data-pagina="${PAGINA}"]`)?.setAttribute('aria-current', 'page');
    // sul telefono la mappa e' un foglio: un clic su una voce la chiude
    mappa.addEventListener('click', e => { if (e.target.closest('a')) chiudiMappa(); });
}

// Le sezioni della pagina corrente, sotto la sua voce: sul telefono la mappa fa da indice
function aggiungiSezioni() {
    const qui = document.querySelector('#mappa [aria-current]');
    const titoli = document.querySelectorAll('main h2[id]');
    if (!qui || !PAGINA || !titoli.length) return;
    const ul = document.createElement('ul');
    for (const h of titoli) {
        const a = document.createElement('a');
        a.href = '#' + h.id;
        a.textContent = h.dataset.mappa || h.textContent;
        ul.append(document.createElement('li'));
        ul.lastChild.append(a);
    }
    qui.after(ul);
}

function costruisciHome() {
    const contenitore = document.getElementById('gruppi');
    if (!contenitore) return;
    contenitore.innerHTML = GRUPPI.map(g => `<section class="fila"><h2>${g.nome}</h2><div class="riquadri larghi">`
        + g.pagine.map(p =>
            `<a class="riquadro" href="${p.file}.html"><span class="r-titolo">${p.titolo}</span><span class="r-nota">${p.nota}</span></a>`).join('')
        + '</div></section>').join('');
}

function chiudiMappa() {
    document.body.classList.remove('mappa-aperta');
    document.getElementById('apri-mappa').textContent = 'Mappa';
}

document.addEventListener('DOMContentLoaded', () => {
    costruisciMappa();
    aggiungiSezioni();
    costruisciHome();
    if (GRUPPO) document.querySelector('.briciole').innerHTML =
        `<a href="./">Home</a> › ${GRUPPO.nome} › ${GRUPPO.pagine.find(p => p.file === PAGINA).titolo}`;

    document.getElementById('apri-mappa').addEventListener('click', e => {
        e.target.textContent = document.body.classList.toggle('mappa-aperta') ? 'Chiudi' : 'Mappa';
    });
    document.getElementById('tema').addEventListener('click', () => {
        temaScelto = scuro() ? 'chiaro' : 'scuro';
        document.documentElement.dataset.tema = temaScelto;
        try { localStorage.setItem(CHIAVE_TEMA, temaScelto); } catch (e) { /* come sopra */ }
        aggiornaTema();
    });
    aggiornaTema();
});

// Copia del sito sul telefono per usarlo senza rete (sw.js)
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => undefined);
