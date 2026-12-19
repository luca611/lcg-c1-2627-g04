import * as Hud from "../modules/hud.js";
import { goody_dice } from "./dialoghi.js";
import { PIATTAFORME_TUTORIAL } from "./piattaforme_tutorial.js";
import { TASTO_SINISTRA, TASTO_DESTRA } from "./tasti.js";

export const TIPO = {
    PASSAGGIO: "passaggio",
    INTERAZIONE: "interazione",
    TASTI: "tasti",
    SCELTA: "scelta"
};

export const ABILITA = {
    SALTO: "salto",
    SBIRCIO: "sbircio",
    OCCHIALI: "occhiali"
};

export const FINE = "fine";

const TUTORIAL = ["tutorial", "corridoio"];
const CORRIDOIO = ["corridoio"];
const STANZA_GENITORI = ["stanza", "stanzaBN"];
const SALOTTO = ["salotto", "salottoBN"];

const SCENA_FINALE_1 = "finale_1";

const MEZZO_SECONDO_MS = 500;

const INDICE_GRADINO_FINALE = 3;
const GRADINO_FINALE = PIATTAFORME_TUTORIAL[INDICE_GRADINO_FINALE];
const ULTIMA_PIATTAFORMA = PIATTAFORME_TUTORIAL[PIATTAFORME_TUTORIAL.length - 1];
const ZONA_PIATTAFORMA_ALTEZZA = 200;

const CORRIDOIO_LARGHEZZA = 2000;

const PULSANTE_CONTINUA = "./resources/Hud/scelta/pulsante_continua.png";
const PULSANTE_SCAPPA = "./resources/Hud/scelta/pulsante_scappa.png";

const STANZA_LARGHEZZA = 1978;
const STANZA_ALTEZZA = 720;
const STANZA_PAVIMENTO_Y = 600;

const MADRE_X = 1230;
const MADRE_LARGHEZZA = 200;
const MADRE_ALTEZZA = 370;

const SALOTTO_LARGHEZZA = 3086;
const SALOTTO_ALTEZZA = 720;
const SALOTTO_PAVIMENTO_Y = 600;

const USCITA_X = 1200;
const USCITA_LARGHEZZA = 150;
const USCITA_ALTEZZA = 370;

function zona_sopra_piattaforma(piattaforma) {
    return {
        x: piattaforma.x+60,
        y: piattaforma.y - ZONA_PIATTAFORMA_ALTEZZA / 2,
        larghezza: 50,
        altezza: 500
    };
}

function ripristina_vite_dopo_tutorial(scene) {
    Hud.ripristina_vite();
}

function avvia_finale_1(scene) {
    PP.scenes.start(SCENA_FINALE_1);
}

/*
    Obbligatori: testo, tipo, scene. Tutto il resto si può omettere.
    - nome: serve solo se un'altra scelta deve puntare a questo obiettivo
    - tipo: PASSAGGIO, INTERAZIONE, TASTI o SCELTA
    - scene: stanze in cui funziona
    - tasti: id dei tasti da premere (hint)
    - zona: x, y (centro), larghezza, altezza (PASSAGGIO e INTERAZIONE)
    - sblocca: abilità nuove
    - consapevolezza: true = la barra della consapevolezza è illuminata durante l'obiettivo (default false)
    - dialogo: battuta all'inizio (o lista di battute)
    - ritardo_chiusura_ms: attesa prima della chiusura
    - chiusura: battuta alla fine (o lista di battute)
    - immagine: figura da mostrare
    - esito: funzione chiamata alla fine
    - spawn: x e direzione di Goody quando la scena parte con questo obiettivo in corso
    - scelte (SCELTA): due voci con immagine, tasto e vai_a (nome dell'obiettivo)
    - prossimo: FINE per chiudere un ramo (altrimenti si passa al successivo dell'elenco)
*/
export const OBIETTIVI = [
    {
        testo: "Muoviti a sinistra e a destra",
        tipo: TIPO.TASTI,
        scene: TUTORIAL,
        tasti: ["A", "D"],
        dialogo: goody_dice("Oh cielo! Che sta succedendo? Dove sono finita?\nDevo trovare un modo per uscire di qui!"),
        chiusura: goody_dice("Davanti a me c'è qualcosa che sbarra la strada.")
    },
    {
        testo: "Salta",
        tipo: TIPO.PASSAGGIO,
        scene: TUTORIAL,
        tasti: ["SPAZIO"],
        zona: zona_sopra_piattaforma(GRADINO_FINALE),
        sblocca: [ABILITA.SALTO],
        dialogo: goody_dice("Mi toccherà saltarci sopra, non so se ce la farò... ma devo provarci!"),
        chiusura: goody_dice("Ce l'ho fatta! Da quassù vedo un po' più lontano.")
    },
    {
        testo: "Vai avanti fino in fondo",
        tipo: TIPO.PASSAGGIO,
        scene: TUTORIAL,
        zona: zona_sopra_piattaforma(ULTIMA_PIATTAFORMA),
        dialogo: goody_dice("Devo andare avanti\nfinché non trovo una via d'uscita."),
        chiusura: goody_dice("Sono arrivata in fondo... ma da che parte si va?")
    },
    {
        testo: "Guarda avanti",
        tipo: TIPO.TASTI,
        scene: TUTORIAL,
        tasti: ["DESTRA"],
        sblocca: [ABILITA.SBIRCIO],
        dialogo: goody_dice("Sembra non esserci piu' nulla...\nma fammi sporgere per controllare."),
        ritardo_chiusura_ms: MEZZO_SECONDO_MS,
        chiusura: goody_dice("Non c'è nulla... solo il vuoto.")
    },
    {
        testo: "Togli gli occhiali",
        tipo: TIPO.TASTI,
        scene: TUTORIAL,
        tasti: ["G"],
        sblocca: [ABILITA.OCCHIALI],
        dialogo: goody_dice("Sono bloccata... e ora dove vado?\nO forse sono i miei occhiali che stanno cambiando le cose!"),
        spawn: { x: CORRIDOIO_LARGHEZZA / 2, direzione: 1 },
        esito: ripristina_vite_dopo_tutorial
    },
    {
        testo: "Decidi cosa fare",
        tipo: TIPO.SCELTA,
        scene: CORRIDOIO,
        dialogo: [
            goody_dice("È proprio così! Questi occhiali alterano la vista. Che cosa strana…"),
            goody_dice("Forse dovrei andarmene… questo è troppo per un’anziana signora come me.")
        ],
        scelte: [
            { immagine: PULSANTE_CONTINUA, tasto: TASTO_SINISTRA, vai_a: "camera_genitori" },
            { immagine: PULSANTE_SCAPPA, tasto: TASTO_DESTRA, vai_a: "fuga_salotto" }
        ]
    },
    {
        nome: "fuga_salotto",
        testo: "Vai in salotto",
        tipo: TIPO.PASSAGGIO,
        scene: SALOTTO,
        zona: { x: SALOTTO_LARGHEZZA / 2, y: SALOTTO_ALTEZZA / 2, larghezza: SALOTTO_LARGHEZZA, altezza: SALOTTO_ALTEZZA }
    },
    {
        testo: "Raggiungi l'uscita",
        tipo: TIPO.INTERAZIONE,
        scene: SALOTTO,
        zona: { x: USCITA_X, y: SALOTTO_PAVIMENTO_Y - USCITA_ALTEZZA / 2, larghezza: USCITA_LARGHEZZA, altezza: USCITA_ALTEZZA },
        esito: avvia_finale_1,
        prossimo: FINE
    },
    {
        nome: "camera_genitori",
        testo: "Vai nella camera dei genitori",
        tipo: TIPO.PASSAGGIO,
        scene: STANZA_GENITORI,
        zona: { x: STANZA_LARGHEZZA / 2, y: STANZA_ALTEZZA / 2, larghezza: STANZA_LARGHEZZA, altezza: STANZA_ALTEZZA }
    },
    {
        testo: "Parla con la mamma",
        tipo: TIPO.INTERAZIONE,
        scene: STANZA_GENITORI,
        zona: { x: MADRE_X + 150, y: STANZA_PAVIMENTO_Y - MADRE_ALTEZZA / 2, larghezza: MADRE_LARGHEZZA, altezza: MADRE_ALTEZZA },
        prossimo: FINE
    }
];
