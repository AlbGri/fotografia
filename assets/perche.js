// Calcolatore di "Perche' la foto cambia": profondita' di campo nel macro e cosa fa la fotocamera
// con ISO e tempo, con la mia configurazione (AUTO1: ISO 160-1600, tempo minimo 1/250).

// Cerchio di confusione per il sensore APS-C (23,5 mm di larghezza): la misura usata di solito
const CERCHIO = 0.02;
const SENSORE = 23.5;
const FORMICA = 8;
const ISO_MIN = 160;
const ISO_MAX = 1600;
const TEMPO_MIN = 1 / 250;
// Luce di riferimento: in ombra luminosa f/2.8, 1/250 e ISO 160 danno la foto giusta.
// Ogni scena vale N^2 / (tempo * ISO): il sole ha 8 volte quella luce, una stanza un ottavo
const LUCI = { sole: 12.25 * 8, ombra: 12.25, stanza: 12.25 / 8 };
const ISO_SCALA = [160, 200, 250, 320, 400, 500, 640, 800, 1000, 1250, 1600];

const stato = { diaframma: 2.8, tempo: 'A', luce: 'ombra', campo: 48 };

// Profondita' di campo totale nel macro: 2 N c (1 + m) / m^2, con m l'ingrandimento
function profondita(diaframma, campo) {
    const m = SENSORE / campo;
    return 2 * diaframma * CERCHIO * (1 + m) / (m * m);
}

// Quello che sceglie la fotocamera. Con la ghiera dei tempi su A: tempo almeno 1/250 e ISO fino
// a 1600, poi allunga il tempo. Con 250 o 500: tempo fisso, ISO fino a 1600, poi la foto si scurisce
function esposizione() {
    const luce = LUCI[stato.luce];
    const n2 = stato.diaframma * stato.diaframma;
    if (stato.tempo === 'A') {
        let iso = n2 / (TEMPO_MIN * luce);
        let tempo = TEMPO_MIN;
        if (iso < ISO_MIN) { iso = ISO_MIN; tempo = n2 / (ISO_MIN * luce); }
        if (iso > ISO_MAX) { iso = ISO_MAX; tempo = n2 / (ISO_MAX * luce); }
        return { iso, tempo, scarto: 0 };
    }
    const tempo = 1 / Number(stato.tempo);
    const serve = n2 / (tempo * luce);
    const iso = Math.min(ISO_MAX, Math.max(ISO_MIN, serve));
    return { iso, tempo, scarto: Math.log2(iso / serve) };
}

const numero = (x, cifre) => x.toLocaleString('it-IT', { maximumFractionDigits: cifre });
const isoScala = iso => ISO_SCALA.reduce((a, b) => Math.abs(b - iso) < Math.abs(a - iso) ? b : a);
function tempoFuji(tempo) {
    return tempo >= 0.3 ? numero(tempo, 1) + '"' : String(Math.round(1 / tempo));
}

function aggiorna() {
    const mm = profondita(stato.diaframma, stato.campo);
    document.getElementById('campo-valore').textContent = numero(stato.campo / 10, 1) + ' cm';
    document.getElementById('r-profondita').textContent = mm < 10 ? numero(mm, 1) + ' mm' : numero(mm / 10, 1) + ' cm';
    const { iso, tempo, scarto } = esposizione();
    document.getElementById('r-tempo').textContent = tempoFuji(tempo)
        + (tempo > 1 / 60 ? ', a mano viene mossa' : tempo > TEMPO_MIN ? ', rischio di mosso da vicino' : '');
    document.getElementById('r-iso').textContent = isoScala(iso);
    document.getElementById('r-luce').textContent = Math.abs(scarto) < 0.17 ? 'giusta'
        : (scarto < 0 ? 'più scura' : 'più chiara') + ' di ' + numero(Math.abs(scarto), 1) + ' stop';

    // la formica e' lunga 8 mm e punta verso l'obiettivo, con il fuoco sulla punta della testa: la zona
    // nitida si stende per meta' davanti alla testa, nell'aria, e per meta' dietro, sul corpo
    const scala = 260 / FORMICA;
    const meta = mm / 2;
    const fascia = document.getElementById('fascia');
    fascia.setAttribute('x', 20 - Math.min(20, meta * scala));
    fascia.setAttribute('width', Math.min(20, meta * scala) + Math.min(300, meta * scala));
    document.getElementById('r-formica').textContent = meta >= FORMICA ? 'tutta la formica'
        : 'i primi ' + numero(meta, 1) + ' mm su ' + FORMICA;
}

function scegli(gruppo, chiave) {
    for (const b of document.querySelectorAll(`[data-gruppo="${gruppo}"] .btn`)) {
        b.addEventListener('click', () => {
            stato[chiave] = chiave === 'diaframma' ? Number(b.dataset.v) : b.dataset.v;
            for (const altro of b.parentElement.children) altro.setAttribute('aria-pressed', altro === b);
            aggiorna();
        });
    }
}

document.addEventListener('DOMContentLoaded', () => {
    scegli('diaframma', 'diaframma');
    scegli('tempo', 'tempo');
    scegli('luce', 'luce');
    document.getElementById('campo').addEventListener('input', e => { stato.campo = Number(e.target.value); aggiorna(); });
    aggiorna();
});
