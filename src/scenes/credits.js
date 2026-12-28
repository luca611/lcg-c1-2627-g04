import * as Hud from "../modules/hud.js";
import { TASTO_INDIETRO } from "../utils/tasti.js";

const NOME = "credits";

const SFONDO_COLORI = "./resources/imgs/sfondi_schermate/Credits_colori.jpeg";
const SFONDO_BN = "./resources/imgs/sfondi_schermate/Credits_bn.jpeg";

const ATTESA_GLITCH_MIN = 8000;
const ATTESA_GLITCH_MAX = 10000;
const DURATA_GLITCH_MIN = 500;
const DURATA_GLITCH_MAX = 2000;

let img_sfondo_colori;
let img_sfondo_bn;
let sfondo_bn;

function numero_casuale(minimo, massimo) {
    return Math.floor(minimo + Math.random() * (massimo - minimo + 1));
}

function programma_glitch(scene) {
    const attesa = numero_casuale(ATTESA_GLITCH_MIN, ATTESA_GLITCH_MAX);
    PP.timers.add_timer(scene, attesa, inizia_glitch, false);
}

function inizia_glitch(scene) {
    sfondo_bn.visibility.hidden = false;
    const durata = numero_casuale(DURATA_GLITCH_MIN, DURATA_GLITCH_MAX);
    PP.timers.add_timer(scene, durata, fine_glitch, false);
}

function fine_glitch(scene) {
    sfondo_bn.visibility.hidden = true;
    programma_glitch(scene);
}

function preload(scene) {
    img_sfondo_colori = PP.assets.image.load(scene, SFONDO_COLORI);
    img_sfondo_bn = PP.assets.image.load(scene, SFONDO_BN);
    Hud.carica_pulsante_indietro(scene);
}

function create(scene) {
    PP.assets.image.add(scene, img_sfondo_colori, 0, 0, 0, 0);
    sfondo_bn = PP.assets.image.add(scene, img_sfondo_bn, 0, 0, 0, 0);
    sfondo_bn.visibility.hidden = true;

    Hud.crea_pulsante_indietro(scene, Hud.SCALA_PICCOLA);
    programma_glitch(scene);
}

function update(scene) {
    if (PP.interactive.kb.is_key_just_down(scene, TASTO_INDIETRO)) {
        Hud.torna_alla_home(scene);
    }
}

function destroy(scene) {
}

PP.scenes.add(NOME, preload, create, update, destroy);
