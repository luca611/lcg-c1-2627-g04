import * as Hud from "../modules/hud.js";

const NOME = "schermata_home";

const SFONDO_COLORI = "./resources/imgs/sfondi_schermate/Home_colori.png";
const SFONDO_BN = "./resources/imgs/sfondi_schermate/Home_bn.png";

const CREDITI_TESTO = "Politecnico di Milano - Corso di Laurea in Design della Comunicazione -\n" +
    "Laboratorio di Game Design C1, A.A. 2026/27\n" +
    "Proff. Maresa Bertolo e Alberto Archetti.\n" +
    "Cultori della materia: Paolo Boffi.\n" +
    "Progetto a cura di: Camilla Parma, Lavinia Beatrice Perini,\n" +
    "Luca Spoldi, Mario Tranchina.";
const CREDITI_X = 30;
const CREDITI_Y = 24;
const CREDITI_DIMENSIONE = 20;
const CREDITI_COLORE_BN = "0xFFFFFF";
const PIVOT_ALTO_SINISTRA = 0;

const ATTESA_GLITCH_MIN = 8000;
const ATTESA_GLITCH_MAX = 10000;
const DURATA_GLITCH_MIN = 500;
const DURATA_GLITCH_MAX = 1000;

let img_sfondo_colori;
let img_sfondo_bn;
let sfondo_bn;
let crediti_colori;
let crediti_bn;

function numero_casuale(minimo, massimo) {
    return Math.floor(minimo + Math.random() * (massimo - minimo + 1));
}

function programma_glitch(scene) {
    const attesa = numero_casuale(ATTESA_GLITCH_MIN, ATTESA_GLITCH_MAX);
    PP.timers.add_timer(scene, attesa, inizia_glitch, false);
}

function inizia_glitch(scene) {
    sfondo_bn.visibility.hidden = false;
    crediti_colori.visibility.hidden = true;
    crediti_bn.visibility.hidden = false;
    const durata = numero_casuale(DURATA_GLITCH_MIN, DURATA_GLITCH_MAX);
    PP.timers.add_timer(scene, durata, fine_glitch, false);
}

function fine_glitch(scene) {
    sfondo_bn.visibility.hidden = true;
    crediti_colori.visibility.hidden = false;
    crediti_bn.visibility.hidden = true;
    programma_glitch(scene);
}

function preload(scene) {
    img_sfondo_colori = PP.assets.image.load(scene, SFONDO_COLORI);
    img_sfondo_bn = PP.assets.image.load(scene, SFONDO_BN);
    Hud.carica_menu(scene);
}

function create(scene) {
    PP.assets.image.add(scene, img_sfondo_colori, 0, 0, 0, 0);
    sfondo_bn = PP.assets.image.add(scene, img_sfondo_bn, 0, 0, 0, 0);
    sfondo_bn.visibility.hidden = true;

    crediti_colori = PP.shapes.text_styled_add(scene, CREDITI_X, CREDITI_Y, CREDITI_TESTO, CREDITI_DIMENSIONE, Hud.FONT, "normal", Hud.TESTO_COLORE, null, PIVOT_ALTO_SINISTRA, PIVOT_ALTO_SINISTRA);
    crediti_bn = PP.shapes.text_styled_add(scene, CREDITI_X, CREDITI_Y, CREDITI_TESTO, CREDITI_DIMENSIONE, Hud.FONT, "normal", CREDITI_COLORE_BN, null, PIVOT_ALTO_SINISTRA, PIVOT_ALTO_SINISTRA);
    crediti_bn.visibility.hidden = true;

    Hud.crea_menu(scene);
    programma_glitch(scene);
}

function update(scene) {
}

function destroy(scene) {
}

PP.scenes.add(NOME, preload, create, update, destroy);
