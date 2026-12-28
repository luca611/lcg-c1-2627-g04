import * as Hud from "../modules/hud.js";
import { TASTO_INDIETRO } from "../utils/tasti.js";

const NOME = "finale_1";

const IMMAGINE_SFONDO = "./resources/imgs/finali/finale1/sfondo_finale_1.jpeg";
const IMMAGINE_TESTO = "./resources/imgs/finali/finale1/testo_finale_1.png";

const COLORE_OSCURAMENTO = "0x000000";
const OSCURAMENTO_MASSIMO = 0.4;

const ATTESA_BIGLIETTO_MS = 2000;
const ATTESA_INDIETRO_MS = 2000;
const DURATA_FADE_MS = 1000;
const PASSI_AL_SECONDO = 60;
const PASSO_FADE = 1000 / (DURATA_FADE_MS * PASSI_AL_SECONDO);

let img_sfondo;
let img_testo;
let oscuramento;
let biglietto;
let apertura_in_corso;
let fade_in_corso;
let progresso_apertura;
let progresso_fade;
let puo_tornare;

function preload(scene) {
    img_sfondo = PP.assets.image.load(scene, IMMAGINE_SFONDO);
    img_testo = PP.assets.image.load(scene, IMMAGINE_TESTO);
    Hud.carica_pulsante_indietro(scene);
}

function create(scene) {
    PP.assets.image.add(scene, img_sfondo, 0, 0, 0, 0);
    oscuramento = PP.shapes.rectangle_add(scene, Hud.LARGHEZZA_SCHERMO / 2, Hud.ALTEZZA_SCHERMO / 2, Hud.LARGHEZZA_SCHERMO, Hud.ALTEZZA_SCHERMO, COLORE_OSCURAMENTO, 1);
    biglietto = PP.assets.image.add(scene, img_testo, 0, 0, 0, 0);
    biglietto.visibility.alpha = 0;

    apertura_in_corso = true;
    fade_in_corso = false;
    progresso_apertura = 0;
    progresso_fade = 0;
    puo_tornare = false;
}

function aggiorna_apertura(scene) {
    progresso_apertura = Math.min(progresso_apertura + PASSO_FADE, 1);
    oscuramento.visibility.alpha = 1 - progresso_apertura;

    if (progresso_apertura == 1) {
        apertura_in_corso = false;
        PP.timers.add_timer(scene, ATTESA_BIGLIETTO_MS, inizia_fade, false);
    }
}

function inizia_fade(scene) {
    fade_in_corso = true;
}

function aggiorna_fade(scene) {
    progresso_fade = Math.min(progresso_fade + PASSO_FADE, 1);
    oscuramento.visibility.alpha = progresso_fade * OSCURAMENTO_MASSIMO;
    biglietto.visibility.alpha = progresso_fade;

    if (progresso_fade == 1) {
        fade_in_corso = false;
        PP.timers.add_timer(scene, ATTESA_INDIETRO_MS, mostra_indietro, false);
    }
}

function mostra_indietro(scene) {
    Hud.crea_pulsante_indietro(scene, Hud.SCALA_PICCOLA);
    puo_tornare = true;
}

function update(scene) {
    if (apertura_in_corso) aggiorna_apertura(scene);
    if (fade_in_corso) aggiorna_fade(scene);

    if (puo_tornare && PP.interactive.kb.is_key_just_down(scene, TASTO_INDIETRO)) {
        Hud.torna_alla_home(scene);
    }
}

function destroy(scene) {
}

PP.scenes.add(NOME, preload, create, update, destroy);
