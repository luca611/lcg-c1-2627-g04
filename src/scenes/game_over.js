import * as Hud from "../modules/hud.js";
import { TASTO_INDIETRO } from "../utils/tasti.js";

const NOME = "game_over";

const LARGHEZZA_SCHERMO = 1280;
const ALTEZZA_SCHERMO = 720;

const SFONDO_COLORE = "0x000000";
const SFONDO_ALPHA = 1;

const FONT = "Arial";
const TITOLO_TESTO = "Game Over";
const TITOLO_DIMENSIONE = 96;
const TITOLO_COLORE = "0xFFFFFF";
const TITOLO_Y = ALTEZZA_SCHERMO / 2 - 40;

const ISTRUZIONE_TESTO = "Premi ESC per tornare alla home";
const ISTRUZIONE_DIMENSIONE = 32;
const ISTRUZIONE_COLORE = "0xFFFFFF";
const ISTRUZIONE_Y = ALTEZZA_SCHERMO / 2 + 60;

const PIVOT_CENTRO = 0.5;

function preload(scene) {
}

function create(scene) {
    PP.shapes.rectangle_add(scene, LARGHEZZA_SCHERMO / 2, ALTEZZA_SCHERMO / 2, LARGHEZZA_SCHERMO, ALTEZZA_SCHERMO, SFONDO_COLORE, SFONDO_ALPHA);
    PP.shapes.text_styled_add(scene, LARGHEZZA_SCHERMO / 2, TITOLO_Y, TITOLO_TESTO, TITOLO_DIMENSIONE, FONT, "bold", TITOLO_COLORE, null, PIVOT_CENTRO, PIVOT_CENTRO);
    PP.shapes.text_styled_add(scene, LARGHEZZA_SCHERMO / 2, ISTRUZIONE_Y, ISTRUZIONE_TESTO, ISTRUZIONE_DIMENSIONE, FONT, "normal", ISTRUZIONE_COLORE, null, PIVOT_CENTRO, PIVOT_CENTRO);
}

function update(scene) {
    if (PP.interactive.kb.is_key_just_down(scene, TASTO_INDIETRO)) {
        Hud.torna_alla_home(scene);
    }
}

function destroy(scene) {
}

PP.scenes.add(NOME, preload, create, update, destroy);
