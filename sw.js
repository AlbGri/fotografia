// Copia del sito sul telefono, per usarlo senza rete. Risponde sempre con la copia salvata, se c'e', e intanto
// la aggiorna dalla rete: una modifica pubblicata si vede dalla visita successiva.
// Si aumenta VERSIONE quando cambia l'elenco dei file, cosi' la copia vecchia viene cancellata.
const VERSIONE = 'fotografia-2';
const FILE = [
    './', 'index.html', 'primo-scatto.html', 'comandi.html', 'configurazione.html', 'perche.html', 'obiettivi.html',
    'fuji-o-telefono.html', 'glossario.html', 'percorso.html', 'campo.html', 'cambio-obiettivo.html',
    'manifest.webmanifest', 'assets/stile-comune.css', 'assets/fotografia.css', 'assets/sito.js', 'assets/schemi.js', 'assets/perche.js',
    'assets/percorso.js', 'assets/icona-192.png', 'assets/icona-512.png', 'assets/caratteri/caratteri.css',
    'assets/caratteri/alegreya-latin.woff2', 'assets/caratteri/alegreya-latin-ext.woff2',
    'assets/caratteri/atkinson-next-latin.woff2', 'assets/caratteri/atkinson-next-latin-ext.woff2',
];

self.addEventListener('install', evento => {
    evento.waitUntil(caches.open(VERSIONE).then(cache => cache.addAll(FILE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', evento => {
    evento.waitUntil(caches.keys()
        .then(nomi => Promise.all(nomi.filter(nome => nome !== VERSIONE).map(nome => caches.delete(nome))))
        .then(() => self.clients.claim()));
});

self.addEventListener('fetch', evento => {
    const richiesta = evento.request;
    if (richiesta.method !== 'GET' || new URL(richiesta.url).origin !== location.origin) return;
    evento.respondWith(caches.open(VERSIONE).then(async cache => {
        // ignoreSearch: primo-scatto.html?x e' la stessa pagina; l'ancora (#sezione) non arriva qui
        const salvata = await cache.match(richiesta, { ignoreSearch: true });
        const dallaRete = fetch(richiesta).then(risposta => {
            if (risposta.ok) cache.put(richiesta, risposta.clone());
            return risposta;
        });
        if (salvata) {
            evento.waitUntil(dallaRete.catch(() => undefined));
            return salvata;
        }
        return dallaRete;
    }));
});
