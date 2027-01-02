import * as Hud from "./hud.js";
import * as Interazioni from "./interazioni.js";
import * as Obiettivi from "./obiettivi.js";
import { goody_dice, padre_dice } from "../utils/dialoghi.js";

const FOGLIO = "./resources/imgs/personaggio/padre/spritesheet_padre.png";
const FRAME_LARGHEZZA = 158;
const FRAME_ALTEZZA = 272;
const FRAMES_COLORI = [0, 1, 2, 3, 4, 5, 6, 7, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9];
const FRAMES_BN = [10, 11, 12, 13, 14, 15, 16, 17, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19];
const FPS = 4;
const ANIMAZIONE_INFINITA = -1;
const ANIM_COLORI = "padre_colori";
const ANIM_BN = "padre_bn";

const ORIGINE = 0;
const PADRE_X = 850;
const PADRE_Y = 300;
const CENTRO_X = PADRE_X + FRAME_LARGHEZZA / 2;

const ZONA_LARGHEZZA = 200;

const OBIETTIVO_DIALOGO = "jolene";
const VARIABILE_PARLATO = "padre_parlato";
const DURATA_DOMANDA_MS = 3000;

const ATTESA_DAVANTI_MS = 10000;
const DAVANTI_DISTANZA = 110;
const USCITA_DISTANZA = 160;

let foglio;
let zona;
let giocatore;
let inizio_davanti_ms = null;

export function reimposta() {
    PP.game_state.set_variable(VARIABILE_PARLATO, false);
}

export function carica(scene) {
    foglio = PP.assets.sprite.load_spritesheet(scene, FOGLIO, FRAME_LARGHEZZA, FRAME_ALTEZZA);
}

export function crea(scene) {
    const padre = PP.assets.sprite.add(scene, foglio, PADRE_X, PADRE_Y, ORIGINE, ORIGINE);

    let animazione = ANIM_COLORI;
    let frames = FRAMES_COLORI;
    if (Hud.in_bianco_e_nero()) {
        animazione = ANIM_BN;
        frames = FRAMES_BN;
    }
    if (scene.anims.exists(animazione)) {
        padre.list_of_animations.push(animazione);
    } else {
        PP.assets.sprite.animation_add_list(padre, animazione, frames, FPS, ANIMAZIONE_INFINITA);
    }
    PP.assets.sprite.animation_play(padre, animazione);

    inizio_davanti_ms = null;
}

export function attiva_rilevamento(scene, goody) {
    giocatore = goody;
    zona = Interazioni.crea(scene, CENTRO_X, PADRE_Y + FRAME_ALTEZZA / 2, ZONA_LARGHEZZA, FRAME_ALTEZZA, parla, false);
    zona.senza_animazione = true;
    Interazioni.aggiungi_rilevamento(scene, goody, [zona]);
}

function parla(scene) {
    PP.game_state.set_variable(VARIABILE_PARLATO, true);
    zona.attiva = false;
    const domanda = goody_dice("Mi scusi signor Smith, sa dove posso trovare...");
    Hud.mostra_dialogo_a_tempo(scene, domanda.lato, domanda.nome, domanda.contenuto, DURATA_DOMANDA_MS, rispondi);
}

function rispondi(scene) {
    const risposta = padre_dice("Non mi occupo io di queste cose, chieda a mia figlia!");
    Hud.mostra_dialogo(scene, risposta.lato, risposta.nome, risposta.contenuto);
}

function sposta_goody(scene) {
    giocatore.camminata_automatica = true;
}

function controlla_televisore(scene, goody) {
    const distanza = Math.abs(goody.geometry.x - CENTRO_X);

    if (goody.camminata_automatica) {
        if (distanza >= USCITA_DISTANZA) goody.camminata_automatica = false;
        return;
    }

    if (Hud.dialogo_attivo() || distanza > DAVANTI_DISTANZA) {
        inizio_davanti_ms = null;
        return;
    }

    if (inizio_davanti_ms === null) inizio_davanti_ms = Date.now();

    if (Date.now() - inizio_davanti_ms >= ATTESA_DAVANTI_MS) {
        inizio_davanti_ms = null;
        const protesta = padre_dice("Si può spostare? Non riesco a vedere il televisore!");
        Hud.mostra_dialogo(scene, protesta.lato, protesta.nome, protesta.contenuto, sposta_goody);
    }
}

export function aggiorna(scene, goody) {
    const gia_parlato = PP.game_state.get_variable(VARIABILE_PARLATO) === true;
    zona.attiva = !gia_parlato && Obiettivi.in_corso(OBIETTIVO_DIALOGO);
    controlla_televisore(scene, goody);
}
