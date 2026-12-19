import * as Goody from "../modules/goody.js";
import * as Piattaforme from "../modules/piattaforme.js";
import * as GameCamera from "../modules/camera.js";
import * as Hud from "../modules/hud.js";
import * as Obiettivi from "../modules/obiettivi.js";
import { PIATTAFORME } from "../utils/posizione_piattaforme.js";
import * as Porte from "../modules/porte.js";
import * as Corridoi from "../modules/corridoi.js";

const NOME = "corridoioBN";

const LARGHEZZA_MONDO = 12288;
const ALTEZZA_MONDO = 4500;

const PUO_SALTARE = true;
const DESTINAZIONE_OCCHIALI = "corridoio";

const PORTA_PREDEFINITA = 4;
const MARGINE_CADUTA = 10;

const PORTA_1_X = Corridoi.PORTE_BN[0].x;
const PORTA_1_Y = Corridoi.PORTE_BN[0].y;
const PORTA_1_DESTINAZIONE = "stanzaBN";
const PORTA_1_ATTIVA = true;
const PORTA_2_X = Corridoi.PORTE_BN[1].x;
const PORTA_2_Y = Corridoi.PORTE_BN[1].y;
const PORTA_2_DESTINAZIONE = "stanza_bimbaBN";
const PORTA_2_ATTIVA = true;
const PORTA_3_X = Corridoi.PORTE_BN[2].x;
const PORTA_3_Y = Corridoi.PORTE_BN[2].y;
const PORTA_3_DESTINAZIONE = "stanza_goodyBN";
const PORTA_3_ATTIVA = true;
const PORTA_4_X = Corridoi.PORTE_BN[3].x;
const PORTA_4_Y = Corridoi.PORTE_BN[3].y;
const PORTA_4_DESTINAZIONE = "salottoBN";
const PORTA_4_ATTIVA = true;

const OFFSET_CAMERA_Y = 120;

let goody = null;
let piattaforme = [];

function imposta_mondo(scene) {
    PP.physics.set_world_bounds(scene, 0, 0, LARGHEZZA_MONDO, ALTEZZA_MONDO);
    GameCamera.inizializza(scene, LARGHEZZA_MONDO, ALTEZZA_MONDO);
}
function crea_porte(scene) {
    const porta1 = Porte.crea(scene, PORTA_1_X, PORTA_1_Y, PORTA_1_DESTINAZIONE, PORTA_1_ATTIVA);
    porta1.numero = 1;
    const porta2 = Porte.crea(scene, PORTA_2_X, PORTA_2_Y, PORTA_2_DESTINAZIONE, PORTA_2_ATTIVA);
    porta2.numero = 2;
    const porta3 = Porte.crea(scene, PORTA_3_X, PORTA_3_Y, PORTA_3_DESTINAZIONE, PORTA_3_ATTIVA);
    porta3.numero = 3;
    const porta4 = Porte.crea(scene, PORTA_4_X, PORTA_4_Y, PORTA_4_DESTINAZIONE, PORTA_4_ATTIVA);
    porta4.numero = 4;
    return [porta1, porta2, porta3, porta4];
}

function crea_piattaforme(scene) {
    return Piattaforme.crea_piattaforme(scene, PIATTAFORME);
}

function porta_di_ingresso() {
    const precedente = PP.game_state.get_variable("stanzaPreSwap");
    if (precedente === "stanzaBN") return 1;
    if (precedente === "stanza_bimbaBN") return 2;
    if (precedente === "stanza_goodyBN") return 3;
    if (precedente === "corridoio") return Corridoi.porta_piu_vicina(PP.game_state.get_variable("GoodyXstanza"));
    return PORTA_PREDEFINITA;
}

function segna_porta_toccata(scene, giocatore, porta) {
    Corridoi.imposta_ultima_porta(porta.numero);
}

function crea_giocatore(scene, porte) {
    const numero_porta = porta_di_ingresso();
    const porta_ingresso = Corridoi.PORTE_BN[numero_porta - 1];

    let goody_spawn_direzione = 1;
    if (numero_porta < PORTA_PREDEFINITA && PP.game_state.get_variable("stanzaPreSwap") !== "corridoio") {
        goody_spawn_direzione = -1;
    }

    Corridoi.imposta_ultima_porta(numero_porta);
    goody = Goody.inizializza(scene, porta_ingresso.x, porta_ingresso.y, PUO_SALTARE, goody_spawn_direzione);
    Piattaforme.attiva_triggers_piattaforme(scene, goody, piattaforme);
    Porte.attiva_rilevamento_porte(scene, goody, porte);
    for (const porta of porte) {
        PP.physics.add_overlap_f(scene, goody, porta, segna_porta_toccata);
    }
}

function imposta_camera(scene) {
    GameCamera.segui(scene, goody, OFFSET_CAMERA_Y);
}

function riporta_allo_spawn_se_caduto() {
    if (goody.geometry.y < ALTEZZA_MONDO - MARGINE_CADUTA) return;
    Hud.perdi_vita();
    const porta = Corridoi.PORTE_BN[Corridoi.ultima_porta(PORTA_PREDEFINITA) - 1];
    Goody.teletrasporta(goody, porta.x, porta.y);
}

function preload(scene) {
    Goody.carica(scene);
    Porte.carica(scene);
    Hud.inizializza_HUD(scene);
    Obiettivi.carica(scene, NOME);
    Piattaforme.carica_immagini_piattaforme(scene, PIATTAFORME);
}

function create(scene) {
    imposta_mondo(scene);
    Hud.visualizza_HUD(scene);
    piattaforme = crea_piattaforme(scene);
    Obiettivi.crea(scene, NOME);

    const porte = crea_porte(scene);
    crea_giocatore(scene,porte);
    Obiettivi.attiva_rilevamento(scene, goody);
    imposta_camera(scene);
}

function update(scene) {
    PP.game_state.set_variable("stanzaPreSwap", NOME);
    Piattaforme.aggiorna(scene, goody, piattaforme);
    Goody.aggiorna(scene, goody, DESTINAZIONE_OCCHIALI);
    riporta_allo_spawn_se_caduto();
    Porte.gestisci_interazione_porta(scene, goody);
    Obiettivi.aggiorna(scene);
    Hud.aggiorna_HUD(scene);
}

function destroy(scene) {
}

PP.scenes.add(NOME, preload, create, update, destroy);
