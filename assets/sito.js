// Guscio comune: tema, mappa del sito, briciole, riquadri della home, ricerca. Si carica nella <head>
// senza defer, cosi' il tema scelto vale prima che la pagina si disegni.

// Le pagine per gruppo: mappa, briciole e riquadri della home vengono da qui
const GRUPPI = [
    { nome: 'Per cominciare', pagine: [
        { file: 'primo-scatto', titolo: 'Primo scatto', nota: 'Dalla fotocamera spenta alla foto ingrandita per controllarla.' },
        { file: 'comandi', titolo: 'I comandi', nota: 'Dove sono ghiere e pulsanti, cosa leggere, come verificare.' },
        { file: 'configurazione', titolo: 'Configurazione', nota: 'Le impostazioni della fotocamera e dove si cambiano.' },
    ] },
    { nome: 'Capire', pagine: [
        { file: 'perche', titolo: 'Perché la foto cambia', nota: 'Diaframma, tempo, ISO: la formica, la luce, lo sfocato e il mosso.' },
        { file: 'obiettivi', titolo: 'I due obiettivi', nota: 'Lo zoom con l\'autofocus e il macro da mettere a fuoco a mano.' },
        { file: 'fuji-o-telefono', titolo: 'Fuji o telefono', nota: 'Quando conviene il telefono e quando la Fuji dà altro.' },
        { file: 'glossario', titolo: 'Parole e sigle', nota: 'Sigle e termini tecnici, con il rimando a dove se ne parla.' },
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

// Ricerca: il testo di tutte le pagine, diviso ai titoli con un id. Le pagine le serve sw.js, anche senza rete
let indice = null;
// minuscole e senza accenti; la lunghezza resta uguale, cosi' le posizioni valgono anche sul testo originale
const piega = t => t.replace(/[^\x00-\x7f]/g, c => c.normalize('NFD')[0]).toLowerCase();
// Fine di un blocco (paragrafo, cella) nel testo dell'indice: separa le parole e limita il contesto dei link
const CAPO = '\uE000';
const spazi = t => t.replace(/\s+/g, ' ').replace(/ ?\uE000[ \uE000]*/g, CAPO).trim();

function costruisciIndice() {
    return Promise.all(GRUPPI.flatMap(g => g.pagine).map(p => fetch(p.file + '.html').then(r => r.text()).then(html => {
        const doc = new DOMParser().parseFromString(html, 'text/html');
        const main = doc.querySelector('main');
        main.querySelectorAll('svg, script, .piede').forEach(e => e.remove());
        // senza un segno in fondo, il testo di celle e paragrafi vicini si salderebbe in una parola sola
        main.querySelectorAll('p, li, td, th, h1, h2, h3, div, figcaption, label, br').forEach(e => e.append(CAPO));
        const titoli = [...main.querySelectorAll('h2[id], h3[id]')];
        // la prima voce e' il testo prima del primo titolo
        return [null, ...titoli].map((h, i) => {
            const tratto = doc.createRange();
            if (h) tratto.setStartAfter(h); else tratto.setStart(main, 0);
            if (titoli[i]) tratto.setEndBefore(titoli[i]); else tratto.setEnd(main, main.childNodes.length);
            return { pagina: p, id: h ? h.id : '', titolo: h ? spazi(h.textContent).replaceAll(CAPO, '') : '', testo: spazi(tratto.toString()) };
        });
    }))).then(liste => liste.flat());
}

// Ogni parola cercata vale solo a inizio parola: "iso" trova "ISO" e non "lISOlato"
const esc = p => p.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const regola = p => new RegExp('(?<![a-z0-9])' + esc(p), 'g');
// Le parole in fila, separate solo da spazi o punteggiatura dello stesso blocco
const frase = parole => parole.length > 1
    ? new RegExp('(?<![a-z0-9])' + parole.map(esc).join('[^a-z0-9\\uE000]+'), 'g') : null;

// Cosa evidenziare in una voce: la frase intera, se le parole ci sono in fila; se no le parole di almeno tre
// lettere, la piu' lunga per prima, perche' da' l'estratto e il punto d'arrivo ("tranne" e non "il")
function chiavi(testo, parole) {
    const f = frase(parole);
    if (f && piega(testo).search(f) >= 0) return [f];
    const lunghe = parole.filter(p => p.length > 2);
    return (lunghe.length ? lunghe : [...parole]).sort((a, b) => b.length - a.length).map(regola);
}

// Coda "#:~:text=" del link: il browser scorre fino alla parola e la evidenzia, una direttiva per chiave. Va data
// intera, e con le parole prima e dopo nello stesso blocco, cosi' il browser non si ferma a una volta precedente
function codaTesto(testo, chiave) {
    const piegato = piega(testo);
    const m = new RegExp(chiave.source).exec(piegato);
    if (!m) return null;
    const dopo = m.index + m[0].length;
    const resto = piegato.slice(dopo).search(/[^a-z0-9]/);
    const fine = resto < 0 ? testo.length : dopo + resto;
    const prima = testo.slice(0, m.index).split(CAPO).pop().trim().split(' ').slice(-3).join(' ');
    const seguito = testo.slice(fine).split(CAPO)[0].trim().split(' ').slice(0, 3).join(' ');
    const codifica = t => encodeURIComponent(t).replace(/-/g, '%2D');
    return 'text=' + (prima ? codifica(prima) + '-,' : '') + codifica(testo.slice(m.index, fine))
        + (seguito ? ',-' + codifica(seguito) : '');
}

// Il browser scorre alla prima direttiva, quindi la chiave principale va per prima.
// Una parola solo nel titolo non serve, e' gia' in vista; il titolo vale se il testo non ha niente
function coda(v, parole) {
    let trovate = chiavi(v.testo, parole).map(k => codaTesto(v.testo, k)).filter(Boolean);
    if (!trovate.length) trovate = chiavi(v.titolo, parole).map(k => codaTesto(v.titolo, k)).filter(Boolean);
    return trovate.length ? ':~:' + trovate.join('&') : '';
}

// Un pezzo del testo attorno alla chiave principale, con le chiavi evidenziate
function estratto(blocchi, parole) {
    const testo = blocchi.replaceAll(CAPO, ' ');
    const piegato = piega(testo);
    const elenco = chiavi(blocchi, parole);
    const prima = Math.max(0, piegato.search(elenco[0]));
    const inizio = prima > 70 ? testo.indexOf(' ', prima - 70) + 1 : 0;
    const fine = testo.indexOf(' ', prima + 110) > 0 ? testo.indexOf(' ', prima + 110) : testo.length;
    const pezzo = testo.slice(inizio, fine);
    const span = document.createElement('span');
    span.className = 'ris-testo';
    span.append(inizio ? '…' : '');
    let da = 0;
    for (const m of piega(pezzo).matchAll(new RegExp(elenco.map(k => k.source).join('|'), 'g'))) {
        const segno = document.createElement('mark');
        segno.textContent = pezzo.slice(m.index, m.index + m[0].length);
        span.append(pezzo.slice(da, m.index), segno);
        da = m.index + m[0].length;
    }
    span.append(pezzo.slice(da), fine < testo.length ? '…' : '');
    return span;
}

async function mostraRisultati(domanda) {
    const risultati = document.getElementById('risultati');
    const parole = [...new Set(piega(domanda).split(/\s+/).filter(p => p.length > 1))];
    risultati.hidden = !parole.length;
    if (!parole.length) { risultati.replaceChildren(); return; }
    let voci;
    try { voci = await leggiIndice(); } catch (e) {
        risultati.textContent = 'Le pagine del sito non sono disponibili per la ricerca.';
        return;
    }
    const regole = parole.map(regola);
    const inFila = frase(parole);
    const trovate = voci.map(v => {
        const testo = piega(v.testo), titolo = piega(v.titolo);
        if (!regole.every(r => testo.search(r) >= 0 || titolo.search(r) >= 0)) return null;
        // prima le sezioni con le parole nel titolo, poi quelle con le parole in fila, poi quelle che le ripetono
        return { v, punti: regole.filter(r => titolo.search(r) >= 0).length * 100
            + (inFila && (testo + ' ' + titolo).search(inFila) >= 0 ? 50 : 0) + (testo.match(regole[0]) || []).length };
    }).filter(Boolean).sort((a, b) => b.punti - a.punti).slice(0, 15);
    if (!trovate.length) { risultati.textContent = `Nessun risultato per "${domanda.trim()}".`; return; }
    risultati.replaceChildren(...trovate.map(({ v }) => {
        const a = document.createElement('a');
        a.className = 'risultato';
        const evidenzia = coda(v, parole);
        a.href = v.pagina.file + '.html' + (v.id || evidenzia ? '#' + v.id + evidenzia : '');
        const dove = document.createElement('span');
        dove.className = 'ris-dove';
        dove.textContent = v.pagina.titolo + (v.titolo ? ' › ' + v.titolo : '');
        a.append(dove, estratto(v.testo, parole));
        return a;
    }));
}

// L'indice si costruisce al primo tocco sulla casella; se la lettura fallisce si riprova al successivo
const leggiIndice = () => indice ??= costruisciIndice().catch(e => { indice = null; throw e; });

// Casella sempre in vista nella barra, senza cursore automatico: le frecce e lo spazio restano alla pagina
function costruisciRicerca() {
    document.querySelector('.controlli').insertAdjacentHTML('afterbegin', '<input class="campo cerca" type="search"'
        + ' id="campo-ricerca" placeholder="Cerca" aria-label="Cerca nel manuale" aria-controls="risultati" autocomplete="off">');
    document.querySelector('.barra').insertAdjacentHTML('beforeend', '<div id="risultati" hidden></div>');
    const campo = document.getElementById('campo-ricerca');
    const risultati = document.getElementById('risultati');
    campo.addEventListener('focus', () => { leggiIndice().catch(() => undefined); if (campo.value.trim()) risultati.hidden = false; });
    campo.addEventListener('input', () => mostraRisultati(campo.value));
    campo.addEventListener('keydown', e => { if (e.key === 'Escape') { campo.value = ''; mostraRisultati(''); } });
    // un tocco fuori li chiude, e anche un risultato: nella stessa pagina sposta alla sezione senza ricaricare
    // un tocco sulla casella li riapre anche se il cursore e' gia' li', e il focus non scatta
    document.addEventListener('click', e => {
        if (e.target === campo) risultati.hidden = !campo.value.trim();
        else if (!risultati.contains(e.target) || e.target.closest('a')) risultati.hidden = true;
    });
}

function chiudiMappa() {
    document.body.classList.remove('mappa-aperta');
    document.getElementById('apri-mappa').textContent = 'Mappa';
}

document.addEventListener('DOMContentLoaded', () => {
    costruisciMappa();
    aggiungiSezioni();
    costruisciHome();
    costruisciRicerca();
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
