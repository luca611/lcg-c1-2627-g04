import * as Hud from "../modules/hud.js";
import { goody_dice, madre_dice, esther_dice, jolene_dice } from "./dialoghi.js";
import { PIATTAFORME_TUTORIAL } from "./piattaforme_tutorial.js";
import { TASTO_SCELTA_PRIMA, TASTO_SCELTA_SECONDA } from "./tasti.js";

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

const STANZA_PAVIMENTO_Y = 600;

const MADRE_X = 1230;
const MADRE_LARGHEZZA = 200;
const MADRE_ALTEZZA = 370;

const SALOTTO_LARGHEZZA = 3086;
const SALOTTO_ALTEZZA = 720;
const SALOTTO_PAVIMENTO_Y = 600;

const JOLENE_X = 2445;
const LATTE_X = 2650;
const CUCINA_LARGHEZZA = 100;
const CUCINA_ALTEZZA = 370;

const CULLA_X = 1140;
const CULLA_LARGHEZZA = 160;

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
    - senza_animazione (INTERAZIONE): true = premendo E Goody non fa l'animazione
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
        testo: "Raggiungi un punto sovraelevato per vedere meglio",
        tipo: TIPO.PASSAGGIO,
        scene: TUTORIAL,
        tasti: ["SPAZIO"],
        zona: zona_sopra_piattaforma(GRADINO_FINALE),
        sblocca: [ABILITA.SALTO],
        dialogo: goody_dice("Mi toccherà saltarci sopra, non so se ce la farò... ma devo provarci!"),
        chiusura: goody_dice("Ce l'ho fatta! Da quassù vedo un po' più lontano.")
    },
    {
        testo: "Prosegui avanti finché non trovi un'uscita",
        tipo: TIPO.PASSAGGIO,
        scene: TUTORIAL,
        zona: zona_sopra_piattaforma(ULTIMA_PIATTAFORMA),
        dialogo: goody_dice("Devo andare avanti\nfinché non trovo una via d'uscita."),
        chiusura: goody_dice("Sono arrivata in fondo... ma da che parte si va?")
    },
    {
        testo: "Sporgiti per vedere se c'è qualcosa oltre",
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
            { immagine: PULSANTE_CONTINUA, tasto: TASTO_SCELTA_PRIMA, vai_a: "camera_genitori" },
            { immagine: PULSANTE_SCAPPA, tasto: TASTO_SCELTA_SECONDA, vai_a: "fuga_salotto" }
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
        testo: "Parla con la madre",
        tipo: TIPO.INTERAZIONE,
        scene: STANZA_GENITORI,
        zona: { x: MADRE_X + 150, y: STANZA_PAVIMENTO_Y - MADRE_ALTEZZA / 2, larghezza: MADRE_LARGHEZZA, altezza: MADRE_ALTEZZA },
        senza_animazione: true,
        dialogo: goody_dice("Non ho tempo da perdere in queste sciocchezze! Il bambino avrà fame; devo andare in camera e controllare come sta."),
        chiusura: [
            madre_dice("Grazie al cielo, è venuta proprio al momento giusto."),
            madre_dice("Le presento il piccolo Alexander, le confesso che mio marito ci teneva tanto a\nchiamarlo così, anche se a me piacevano altri nomi, come Giovanni ad esempio."),
            madre_dice("Ma pensi, neanche il tempo che nascesse che era già andato all'anagrafe con il nome che ha scelto lui!"),
            madre_dice("Per bacco! troppe parole, il piccolo ha una fame da lupi, può\ntrovare il latte in cucina, se non lo trova chieda pure a mia figlia Jolene."),
            goody_dice("Certamente, signora Smith. Tuttavia, è sicura che sua figlia non abbia bisogno di una mano\ncon le faccende domestiche? Mi sembra un po' giovane per prendersi cura della casa…"),
            madre_dice("Oh, per favore, chiamami pure Esther. E non si preoccupi per\nJolene, le ho insegnato già da subito come si pulisce e si cucina."),
            esther_dice("Lei adora aiutarmi nelle faccende, sono certa che i ragazzi\nfaranno a gara per maritarla; sarà proprio una brava moglie."),
            goody_dice("Sembra una bambina d'oro, anche mia madre mi aveva istruito così, all'epoca."),
            goody_dice("Farò del mio meglio per non disturbarla. Ora vado a prendere il cibo per Alexander."),
            esther_dice("Oh, prima di andare, la prego di non disturbare mio marito. Dopo una dura\ngiornata di lavoro, è giusto che ora riposi un po', chissà come dev'essere stancante."),
            goody_dice("Certamente, Esther.")
        ]
    },
    {
        nome: "jolene",
        testo: "Parla con Jolene",
        tipo: TIPO.INTERAZIONE,
        scene: SALOTTO,
        zona: { x: JOLENE_X, y: SALOTTO_PAVIMENTO_Y - CUCINA_ALTEZZA / 2, larghezza: CUCINA_LARGHEZZA, altezza: CUCINA_ALTEZZA },
        senza_animazione: true,
        chiusura: [
            goody_dice("Scusami cara, dove posso trovare il latte?"),
            jolene_dice("Oh certo, l'ho messo già a bollire qui affiaco sul fornello come mi ha raccocmandato mamma")
        ]
    },
    {
        testo: "Prendi il latte",
        tipo: TIPO.INTERAZIONE,
        scene: SALOTTO,
        zona: { x: LATTE_X, y: SALOTTO_PAVIMENTO_Y - CUCINA_ALTEZZA / 2, larghezza: CUCINA_LARGHEZZA, altezza: CUCINA_ALTEZZA }
    },
    {
        testo: "Dai il latte ad Alexander",
        tipo: TIPO.INTERAZIONE,
        scene: STANZA_GENITORI,
        zona: { x: CULLA_X, y: STANZA_PAVIMENTO_Y - MADRE_ALTEZZA / 2, larghezza: CULLA_LARGHEZZA, altezza: MADRE_ALTEZZA },
        prossimo: FINE
    }
];
