// Schemi della fotocamera, disegnati qui e semplificati: un nome di comando nel testo
// (span class="comando" con data-c) mostra la vista con quel comando evidenziato. E' testo e non un
// pulsante .btn perche' sta dentro la frase e deve leggersi come una parola.
// Posizioni ricavate dai disegni del manuale X-T30 III, pag. 2-3.

const VISTE = {
    alto: { titolo: 'Dall\'alto: l\'obiettivo punta in avanti, tu sei dietro', svg: `
        <rect class="sc-corpo" x="20" y="50" width="280" height="70" rx="6"/>
        <rect class="sc-corpo" x="228" y="38" width="72" height="20" rx="8"/>
        <rect class="sc-corpo" x="112" y="8" width="96" height="42" rx="4"/>
        <text class="sc-testo" x="160" y="33">obiettivo</text>
        <rect class="sc-corpo" x="125" y="50" width="70" height="82" rx="4"/>
        <rect class="sc-parte" x="140" y="68" width="40" height="18" rx="2"/>
        <text class="sc-testo" x="160" y="122">mirino</text>
        <circle class="sc-parte" data-c="ghiera-film" cx="75" cy="84" r="22"/>
        <circle class="sc-parte" data-c="ghiera-tempi" cx="232" cy="90" r="22"/>
        <rect class="sc-parte" data-c="levetta-auto" x="204" y="60" width="15" height="9" rx="2"/>
        <circle class="sc-parte" data-c="accensione" cx="266" cy="56" r="12"/>
        <circle class="sc-parte" data-c="scatto" cx="266" cy="56" r="7"/>
        <circle class="sc-parte" data-c="fn" cx="283" cy="78" r="5"/>
        <circle class="sc-parte" data-c="ghiera-compensazione" cx="282" cy="105" r="14"/>` },
    fronte: { titolo: 'Da davanti: l\'impugnatura è a sinistra', svg: `
        <rect class="sc-corpo" x="135" y="14" width="60" height="28" rx="4"/>
        <rect class="sc-parte" x="40" y="30" width="32" height="10" rx="2"/>
        <rect class="sc-parte" x="92" y="28" width="44" height="12" rx="2"/>
        <rect class="sc-parte" x="205" y="30" width="40" height="10" rx="2"/>
        <rect class="sc-corpo" x="20" y="40" width="280" height="92" rx="8"/>
        <rect class="sc-corpo" x="20" y="40" width="72" height="92" rx="10"/>
        <text class="sc-testo" x="56" y="118">impugnatura</text>
        <circle class="sc-parte" cx="165" cy="88" r="36"/>
        <circle class="sc-foro" cx="165" cy="88" r="27"/>
        <rect class="sc-parte" data-c="ghiera-anteriore" x="32" y="46" width="34" height="10" rx="3"/>
        <circle class="sc-parte" cx="104" cy="52" r="4"/>
        <circle class="sc-parte" data-c="sblocco-obiettivo" cx="120" cy="114" r="6"/>
        <rect class="sc-parte" data-c="selettore-fuoco" x="210" y="110" width="16" height="10" rx="2"/>` },
    retro: { titolo: 'Da dietro, come la tieni per scattare', svg: `
        <rect class="sc-corpo" x="100" y="12" width="60" height="30" rx="4"/>
        <rect class="sc-parte" data-c="mirino" x="112" y="16" width="36" height="22" rx="6"/>
        <rect class="sc-parte" data-c="ghiera-posteriore" x="228" y="33" width="30" height="11" rx="3"/>
        <rect class="sc-corpo" x="20" y="40" width="280" height="96" rx="8"/>
        <rect class="sc-parte" data-c="schermo" x="32" y="60" width="170" height="68" rx="3"/>
        <circle class="sc-parte" data-c="drive" cx="42" cy="50" r="5"/>
        <circle class="sc-parte" data-c="riproduzione" cx="60" cy="50" r="5"/>
        <circle class="sc-parte" data-c="view-mode" cx="176" cy="50" r="4"/>
        <circle class="sc-parte" data-c="ae-l" cx="214" cy="52" r="6"/>
        <circle class="sc-parte" data-c="af-l" cx="272" cy="52" r="6"/>
        <circle class="sc-parte" data-c="q" cx="287" cy="72" r="6"/>
        <circle class="sc-parte" data-c="levetta" cx="252" cy="80" r="7"/>
        <circle class="sc-parte" data-c="menu-ok" cx="252" cy="102" r="8"/>
        <circle class="sc-parte" data-c="disp-back" cx="252" cy="123" r="6"/>` },
};

// comando: vista, nome, dove si trova, sezione della pagina I comandi che lo spiega
const COMANDI = {
    'ghiera-film': ['alto', 'Ghiera Film Simulation', 'In alto a sinistra del mirino, con le scritte PROVIA, Velvia, FS1... e C.', 'film'],
    'ghiera-tempi': ['alto', 'Ghiera dei tempi', 'In alto a destra del mirino, la più grande: 250, 500, la A rossa, T.', 'tempi'],
    'levetta-auto': ['alto', 'Levetta AUTO', 'Attaccata alla ghiera dei tempi, sul lato verso l\'obiettivo.', 'auto-fuoco'],
    'accensione': ['alto', 'Leva ON/OFF', 'L\'anello intorno al pulsante di scatto.', 'altri'],
    'scatto': ['alto', 'Pulsante di scatto', 'In alto a destra, sotto l\'indice. A metà mette a fuoco, in fondo scatta.', 'altri'],
    'fn': ['alto', 'Pulsante Fn', 'Il pulsantino fra il pulsante di scatto e la ghiera della compensazione.', 'pulsanti'],
    'ghiera-compensazione': ['alto', 'Ghiera della compensazione', 'Nell\'angolo in alto a destra, dietro: numeri con + e -, e C.', 'compensazione'],
    'ghiera-anteriore': ['fronte', 'Ghiera anteriore', 'Sul davanti dell\'impugnatura, appena sotto il pulsante di scatto: la giri con l\'indice.', 'ghiere'],
    'sblocco-obiettivo': ['fronte', 'Pulsante di sblocco dell\'obiettivo', 'Accanto all\'attacco, dal lato dell\'impugnatura: premuto, l\'obiettivo gira e si stacca.', 'altri'],
    'selettore-fuoco': ['fronte', 'Selettore della messa a fuoco', 'Sul davanti, in basso accanto all\'attacco, dal lato opposto all\'impugnatura: S, C, M.', 'auto-fuoco'],
    'mirino': ['retro', 'Mirino', 'Si accende da solo quando avvicini l\'occhio.', 'altri'],
    'ghiera-posteriore': ['retro', 'Ghiera posteriore', 'Sul retro, in alto a destra fra AE-L e AF-L: la giri con il pollice.', 'ghiere'],
    'schermo': ['retro', 'Schermo', 'Lo schermo posteriore, inclinabile.', 'altri'],
    'drive': ['retro', 'Pulsante DRIVE', 'In alto a sinistra sul retro, con il cestino.', 'pulsanti'],
    'riproduzione': ['retro', 'Pulsante di riproduzione', 'In alto a sinistra sul retro, accanto al cestino, con il triangolo.', 'pulsanti'],
    'view-mode': ['retro', 'Pulsante VIEW MODE', 'A destra del mirino.', 'altri'],
    'ae-l': ['retro', 'Pulsante AE-L', 'A sinistra della ghiera posteriore. Nella tua configurazione mette a fuoco (AF-ON).', 'pulsanti'],
    'af-l': ['retro', 'Pulsante AF-L', 'A destra della ghiera posteriore. Nella tua configurazione sceglie la Film Simulation.', 'pulsanti'],
    'q': ['retro', 'Pulsante Q', 'Sul bordo destro del retro, dove appoggi il pollice.', 'pulsanti'],
    'levetta': ['retro', 'Levetta', 'Il piccolo joystick sul retro: sposta il punto di fuoco e si muove nei menu.', 'pulsanti'],
    'menu-ok': ['retro', 'Pulsante MENU/OK', 'Sotto la levetta: apre i menu e conferma.', 'pulsanti'],
    'disp-back': ['retro', 'Pulsante DISP/BACK', 'Il più in basso a destra: torna indietro di un passo nei menu.', 'pulsanti'],
};

const scheda = document.createElement('div');
scheda.className = 'schema-comando';
scheda.hidden = true;
let aperto = null;

function mostra(pulsante) {
    const [vista, nome, dove] = COMANDI[pulsante.dataset.c];
    scheda.innerHTML = `<p class="sc-nome">${nome}</p><svg viewBox="0 0 320 140" role="img" aria-label="${VISTE[vista].titolo}">`
        + VISTE[vista].svg + `</svg><p class="sc-vista">${VISTE[vista].titolo}</p><p>${dove}</p>`;
    scheda.querySelector(`[data-c="${pulsante.dataset.c}"]`).classList.add('evidente');
    scheda.hidden = false;
    // sotto il nome, dentro lo schermo; se sotto non c'e' posto, sopra. Coordinate della pagina:
    // il disegno scorre col testo, anche quando la pagina si sposta da sola all'arrivo dei caratteri
    const r = pulsante.getBoundingClientRect();
    const larghezza = scheda.offsetWidth;
    scheda.style.left = scrollX + Math.max(8, Math.min(r.left, innerWidth - larghezza - 8)) + 'px';
    const sotto = r.bottom + 6 + scheda.offsetHeight < innerHeight;
    scheda.style.top = scrollY + (sotto ? r.bottom + 6 : Math.max(8, r.top - scheda.offsetHeight - 6)) + 'px';
    aperto = pulsante;
}

function chiudi() {
    scheda.hidden = true;
    aperto = null;
}

// Viste intere (<figure class="schema-intero" data-vista="...">): accanto l'elenco dei comandi di quella vista,
// che porta alla spiegazione; passando su una voce o su una parte del disegno, la parte si accende
function disegnaViste() {
    for (const figura of document.querySelectorAll('figure.schema-intero')) {
        const vista = VISTE[figura.dataset.vista];
        const voci = Object.entries(COMANDI).filter(([, v]) => v[0] === figura.dataset.vista);
        figura.innerHTML = `<figcaption>${vista.titolo}</figcaption><svg viewBox="0 0 320 140" role="img" aria-label="${vista.titolo}">`
            + vista.svg + '</svg><ul class="legenda">'
            + voci.map(([c, [, nome, , sezione]]) => `<li><a href="#${sezione}" data-c="${c}">${nome}</a></li>`).join('') + '</ul>';
        const accendi = (c, si) => {
            figura.querySelector(`svg [data-c="${c}"]`).classList.toggle('evidente', si);
            figura.querySelector(`.legenda [data-c="${c}"]`).classList.toggle('acceso', si);
        };
        for (const el of figura.querySelectorAll('[data-c]')) {
            el.addEventListener('mouseenter', () => accendi(el.dataset.c, true));
            el.addEventListener('mouseleave', () => accendi(el.dataset.c, false));
            el.addEventListener('focus', () => accendi(el.dataset.c, true));
            el.addEventListener('blur', () => accendi(el.dataset.c, false));
        }
        for (const parte of figura.querySelectorAll('svg [data-c]')) {
            parte.addEventListener('click', () => figura.querySelector(`.legenda [data-c="${parte.dataset.c}"]`).click());
        }
    }
}

document.addEventListener('DOMContentLoaded', () => {
    disegnaViste();
    document.body.append(scheda);
    for (const pulsante of document.querySelectorAll('.comando')) {
        // col mouse basta passarci sopra; col dito il tocco apre e un secondo tocco chiude
        const mouse = () => matchMedia('(hover: hover)').matches;
        pulsante.addEventListener('click', e => {
            e.stopPropagation();
            if (aperto === pulsante && !mouse()) chiudi(); else mostra(pulsante);
        });
        pulsante.addEventListener('mouseenter', () => { if (mouse()) mostra(pulsante); });
        pulsante.addEventListener('mouseleave', () => { if (mouse()) chiudi(); });
        // e' testo con role="button": Invio e spazio come in un pulsante vero
        pulsante.addEventListener('keydown', e => {
            if (e.key !== 'Enter' && e.key !== ' ') return;
            e.preventDefault();
            if (aperto === pulsante) chiudi(); else mostra(pulsante);
        });
    }
    document.addEventListener('click', e => { if (!scheda.contains(e.target)) chiudi(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') chiudi(); });
});
