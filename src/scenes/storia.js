import * as Hud from "../modules/hud.js";
import { TASTO_INDIETRO, TASTO_FRECCIA_DESTRA, TASTO_FRECCIA_SINISTRA } from "../utils/tasti.js";

const NOME = "storia";

const TAVOLE = [
    "./resources/imgs/sfondi_schermate/storia/tav_1.jpg",
    "./resources/imgs/sfondi_schermate/storia/tav_2.jpg",
    "./resources/imgs/sfondi_schermate/storia/tav_3.jpg"
];

const TAVOLA_SFONDO_CHIARO = 2;

let img_tavole = [];
let tavole = [];
let tavola_corrente = 0;

function mostra_tavola_corrente() {
    for (let i = 0; i < tavole.length; i++) {
        tavole[i].visibility.hidden = (i != tavola_corrente);
    }
    Hud.mostra_pulsante_precedente(tavola_corrente > 0);
    Hud.usa_freccia_avanti_scura(tavola_corrente == TAVOLA_SFONDO_CHIARO);
}

function vai_alla_tavola_precedente(scene) {
    tavola_corrente = tavola_corrente - 1;
    mostra_tavola_corrente();
}

function vai_alla_tavola_successiva(scene) {
    if (tavola_corrente == TAVOLE.length - 1) {
        Hud.avvia_gioco(scene);
        return;
    }
    tavola_corrente = tavola_corrente + 1;
    mostra_tavola_corrente();
}

function preload(scene) {
    img_tavole = [];
    for (let i = 0; i < TAVOLE.length; i++) {
        img_tavole.push(PP.assets.image.load(scene, TAVOLE[i]));
    }
    Hud.carica_pulsante_indietro(scene);
    Hud.carica_navigazione(scene);
}

function create(scene) {
    tavole = [];
    for (let i = 0; i < img_tavole.length; i++) {
        tavole.push(PP.assets.image.add(scene, img_tavole[i], 0, 0, 0, 0));
    }

    Hud.crea_pulsante_indietro(scene, Hud.SCALA_PICCOLA);
    Hud.crea_navigazione(scene, vai_alla_tavola_precedente, vai_alla_tavola_successiva);

    tavola_corrente = 0;
    mostra_tavola_corrente();
}

function update(scene) {
    if (PP.interactive.kb.is_key_just_down(scene, TASTO_FRECCIA_DESTRA)) {
        vai_alla_tavola_successiva(scene);
    }
    if (PP.interactive.kb.is_key_just_down(scene, TASTO_FRECCIA_SINISTRA) && tavola_corrente > 0) {
        vai_alla_tavola_precedente(scene);
    }
    if (PP.interactive.kb.is_key_just_down(scene, TASTO_INDIETRO)) {
        Hud.torna_alla_home(scene);
    }
}

function destroy(scene) {
}

PP.scenes.add(NOME, preload, create, update, destroy);
