// Schemi della fotocamera, disegnati qui e semplificati: un nome di comando nel testo
// (span class="comando" con data-c) mostra la vista con quel comando evidenziato. E' testo e non un
// pulsante .btn perche' sta dentro la frase e deve leggersi come una parola.
// Posizioni e misure ricavate dalle foto della mia fotocamera (dall'alto, da davanti, da dietro), con i nomi
// del manuale X-T30 III, pag. 2-3. Ogni vista ha il suo riquadro (box), in proporzione con le foto.

const VISTE = {
    alto: { titolo: 'Dall\'alto: l\'obiettivo punta in avanti, tu sei dietro', box: '0 0 285 185', svg: `
        <rect class="sc-corpo" x="81" y="11" width="104" height="79" rx="4"/>
        <text class="sc-testo" x="133" y="55">obiettivo</text>
        <rect class="sc-corpo" x="11" y="90" width="263" height="77" rx="6"/>
        <rect class="sc-corpo" x="83" y="90" width="79" height="90" rx="4"/>
        <rect class="sc-parte" x="101" y="118" width="36" height="22" rx="2"/>
        <text class="sc-testo" x="122" y="175">mirino</text>
        <circle class="sc-parte" data-c="ghiera-film" cx="47" cy="124" r="22"/>
        <circle class="sc-parte" data-c="ghiera-tempi" cx="185" cy="126" r="22"/>
        <rect class="sc-parte" data-c="levetta-auto" x="205" y="135" width="12" height="8" rx="2"/>
        <circle class="sc-parte" data-c="accensione" cx="216" cy="108" r="10"/>
        <circle class="sc-parte" data-c="scatto" cx="216" cy="108" r="6"/>
        <circle class="sc-parte" data-c="fn" cx="245" cy="108" r="5"/>
        <circle class="sc-parte" data-c="ghiera-compensazione" cx="245" cy="133" r="19"/>` },
    fronte: { titolo: 'Da davanti: l\'impugnatura è a sinistra', box: '0 0 268 210', svg: `
        <rect class="sc-corpo" x="95" y="10" width="117" height="25" rx="4"/>
        <rect class="sc-parte" x="30" y="19" width="25" height="8" rx="2"/>
        <rect class="sc-parte" x="212" y="19" width="20" height="8" rx="2"/>
        <rect class="sc-corpo" x="10" y="27" width="248" height="165" rx="8"/>
        <rect class="sc-corpo" x="10" y="27" width="48" height="165" rx="10"/>
        <text class="sc-testo" x="34" y="120" transform="rotate(-90 34 120)">impugnatura</text>
        <circle class="sc-parte" cx="130" cy="130" r="76"/>
        <circle class="sc-foro" cx="130" cy="130" r="58"/>
        <rect class="sc-parte" data-c="ghiera-anteriore" x="28" y="38" width="24" height="9" rx="3"/>
        <circle class="sc-parte" cx="72" cy="42" r="3"/>
        <circle class="sc-parte" data-c="sblocco-obiettivo" cx="50" cy="172" r="6"/>
        <circle class="sc-parte" data-c="selettore-fuoco" cx="227" cy="167" r="9"/>` },
    retro: { titolo: 'Da dietro, come la tieni per scattare', box: '0 0 298 186', svg: `
        <rect class="sc-parte" x="35" y="9" width="30" height="10" rx="2"/>
        <rect class="sc-parte" x="185" y="9" width="32" height="10" rx="2"/>
        <rect class="sc-parte" x="237" y="9" width="28" height="10" rx="2"/>
        <rect class="sc-corpo" x="77" y="1" width="92" height="58" rx="6"/>
        <rect class="sc-corpo" x="9" y="19" width="280" height="162" rx="8"/>
        <rect class="sc-corpo sc-senza-bordo" x="78" y="18" width="90" height="40"/>
        <rect class="sc-parte" data-c="mirino" x="99" y="9" width="44" height="40" rx="10"/>
        <rect class="sc-parte" data-c="schermo" x="23" y="62" width="197" height="114" rx="3"/>
        <circle class="sc-parte" data-c="drive" cx="37" cy="42" r="6"/>
        <circle class="sc-parte" data-c="riproduzione" cx="61" cy="42" r="6"/>
        <circle class="sc-parte" data-c="view-mode" cx="159" cy="50" r="5"/>
        <circle class="sc-parte" data-c="ae-l" cx="197" cy="39" r="6"/>
        <rect class="sc-parte" data-c="ghiera-posteriore" x="209" y="23" width="32" height="12" rx="3"/>
        <circle class="sc-parte" data-c="af-l" cx="257" cy="39" r="6"/>
        <circle class="sc-parte" data-c="q" cx="275" cy="75" r="7"/>
        <circle class="sc-parte" data-c="levetta" cx="241" cy="109" r="8"/>
        <circle class="sc-parte" data-c="menu-ok" cx="241" cy="134" r="8"/>
        <circle class="sc-parte" data-c="disp-back" cx="241" cy="158" r="8"/>` },
};

// comando: vista, nome, dove si trova, sezione della pagina I comandi che lo spiega
const COMANDI = {
    'ghiera-film': ['alto', 'Ghiera Film Simulation', 'A sinistra del mirino, con le scritte FILM, PROVIA, Velvia, FS1... e C.', 'film'],
    'ghiera-tempi': ['alto', 'Ghiera dei tempi', 'A destra del mirino: la A rossa, i tempi da 4000 a 1, T e B.', 'tempi'],
    'levetta-auto': ['alto', 'Levetta AUTO', 'Dietro la ghiera dei tempi, dal lato verso di te, accanto alla scritta AUTO.', 'auto-fuoco'],
    'accensione': ['alto', 'Leva ON/OFF', 'L\'anello intorno al pulsante di scatto.', 'altri'],
    'scatto': ['alto', 'Pulsante di scatto', 'In alto a destra, sotto l\'indice. A metà mette a fuoco, in fondo scatta.', 'altri'],
    'fn': ['alto', 'Pulsante Fn', 'Il pulsantino davanti alla ghiera della compensazione.', 'pulsanti'],
    'ghiera-compensazione': ['alto', 'Ghiera della compensazione', 'Nell\'angolo a destra, dietro il pulsante Fn: numeri con + e -, e C.', 'compensazione'],
    'ghiera-anteriore': ['fronte', 'Ghiera anteriore', 'Sul davanti dell\'impugnatura, appena sotto il pulsante di scatto: la giri con l\'indice.', 'ghiere'],
    'sblocco-obiettivo': ['fronte', 'Pulsante di sblocco dell\'obiettivo', 'Accanto all\'attacco, dal lato dell\'impugnatura: premuto, l\'obiettivo gira e si stacca.', 'altri'],
    'selettore-fuoco': ['fronte', 'Selettore della messa a fuoco', 'Una manopolina rotonda con M, C e S, sul davanti in basso a destra dell\'obiettivo.', 'auto-fuoco'],
    'mirino': ['retro', 'Mirino', 'Si accende da solo quando avvicini l\'occhio.', 'altri'],
    'ghiera-posteriore': ['retro', 'Ghiera posteriore', 'Sul retro, in alto a destra fra AE-L e AF-L: la giri con il pollice.', 'ghiere'],
    'schermo': ['retro', 'Schermo', 'Lo schermo posteriore, inclinabile.', 'altri'],
    'drive': ['retro', 'Pulsante DRIVE', 'In alto a sinistra sul retro, con il cestino.', 'pulsanti'],
    'riproduzione': ['retro', 'Pulsante di riproduzione', 'In alto a sinistra sul retro, accanto al cestino, con il triangolo.', 'pulsanti'],
    'view-mode': ['retro', 'Pulsante VIEW MODE', 'A destra del mirino.', 'altri'],
    'ae-l': ['retro', 'Pulsante AE-L', 'A sinistra della ghiera posteriore. Nella mia configurazione mette a fuoco (AF-ON).', 'pulsanti'],
    'af-l': ['retro', 'Pulsante AF-L', 'A destra della ghiera posteriore. Nella mia configurazione sceglie la Film Simulation.', 'pulsanti'],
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
    scheda.innerHTML = `<p class="sc-nome">${nome}</p><svg viewBox="${VISTE[vista].box}" role="img" aria-label="${VISTE[vista].titolo}">`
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
        figura.innerHTML = `<figcaption>${vista.titolo}</figcaption><svg viewBox="${vista.box}" role="img" aria-label="${vista.titolo}">`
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
