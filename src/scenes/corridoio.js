import * as Goody from "../modules/goody.js";
import * as Porte from "../modules/porte.js";
import * as Bordi from "../modules/bordi.js";
import * as GameCamera from "../modules/camera.js";
import * as Hud from "../modules/hud.js";
import * as Obiettivi from "../modules/obiettivi.js";
import * as Corridoi from "../modules/corridoi.js";

const ALTEZZA_SCHERMO = 720;
const LARGHEZZA_SCHERMO = 1280;

const NOME = "corridoio";

const SFONDO = "./resources/imgs/ambienti/corridoio/Corridoio.jpg";
const LARGHEZZA_MONDO = 2000;

const SFONDO_X = 0;
const SFONDO_Y = 0;
const SFONDO_ORIGINE = 0;

const PAVIMENTO_Y = 600;
const PAVIMENTO_COLORE = "0x000000";
const PAVIMENTO_ALPHA = 0;

const BORDO_SINISTRO_X = 120;
const BORDO_DESTRO_X = LARGHEZZA_MONDO-320;

const PUO_SALTARE = false;
const DESTINAZIONE_OCCHIALI = "corridoioBN";

const PORTA_1_X = Corridoi.PORTE_COLORI_X[0];
const PORTA_1_DESTINAZIONE = "stanza";
const PORTA_1_ATTIVA = true;
const PORTA_2_X = Corridoi.PORTE_COLORI_X[1];
const PORTA_2_DESTINAZIONE = "stanza_bimba";
const PORTA_2_ATTIVA = true;
const PORTA_3_X = Corridoi.PORTE_COLORI_X[2];
const PORTA_3_DESTINAZIONE = "stanza_goody";
const PORTA_3_ATTIVA = true;
const PORTA_4_X = Corridoi.PORTE_COLORI_X[3];
const PORTA_4_DESTINAZIONE = "salotto";
const PORTA_4_ATTIVA = true;

const assets = {};
let goody = null;

function imposta_mondo(scene) {
    PP.physics.set_world_bounds(scene, 0, 0, LARGHEZZA_MONDO, ALTEZZA_SCHERMO);
    GameCamera.inizializza(scene, LARGHEZZA_MONDO, ALTEZZA_SCHERMO);
}

function crea_sfondo(scene) {
    PP.assets.image.add(scene, assets.sfondo, SFONDO_X, SFONDO_Y, SFONDO_ORIGINE, SFONDO_ORIGINE);
}

function crea_pavimento(scene) {
    const altezza_pavimento = ALTEZZA_SCHERMO - PAVIMENTO_Y;
    const pavimento = PP.shapes.rectangle_add(scene, LARGHEZZA_MONDO / 2, PAVIMENTO_Y + altezza_pavimento / 2, LARGHEZZA_MONDO, altezza_pavimento, PAVIMENTO_COLORE, PAVIMENTO_ALPHA );
    PP.physics.add(scene, pavimento, PP.physics.type.STATIC);
    return pavimento;
}

function crea_bordi(scene) {
    return Bordi.crea(scene, BORDO_SINISTRO_X, BORDO_DESTRO_X, ALTEZZA_SCHERMO);
}

function crea_porte(scene) {
    const porta1 = Porte.crea(scene, PORTA_1_X, PAVIMENTO_Y, PORTA_1_DESTINAZIONE, PORTA_1_ATTIVA);
    const porta2 = Porte.crea(scene, PORTA_2_X, PAVIMENTO_Y, PORTA_2_DESTINAZIONE, PORTA_2_ATTIVA);
    const porta3 = Porte.crea(scene, PORTA_3_X, PAVIMENTO_Y, PORTA_3_DESTINAZIONE, PORTA_3_ATTIVA);
    const porta4 = Porte.crea(scene, PORTA_4_X, PAVIMENTO_Y, PORTA_4_DESTINAZIONE, PORTA_4_ATTIVA);
    return [porta1, porta2, porta3, porta4];
}

function crea_giocatore(scene, pavimento, porte, bordi) {
    let goody_spawn_x = null;
    let goody_spawn_direzione = 1;
    if(!PP.game_state.get_variable("stanzaPreSwap")){
        goody_spawn_x = 150;
    }
    else{
        switch(PP.game_state.get_variable("stanzaPreSwap")){
            case "salotto":
                goody_spawn_x = PORTA_4_X;
                goody_spawn_direzione = -1;
                break;
            case "stanza_goody":
                goody_spawn_x = PORTA_3_X;
                goody_spawn_direzione = -1;
                break;
            case "stanza_bimba":
                goody_spawn_x = PORTA_2_X;
                goody_spawn_direzione = -1;
                break;
            case "corridoioBN":
                goody_spawn_x = Corridoi.PORTE_COLORI_X[Corridoi.ultima_porta(1) - 1];
                break;
            default:
                goody_spawn_x = 150;
        }
    }
    
    const spawn = Obiettivi.spawn_corrente(NOME);
    if (spawn !== null) {
        goody_spawn_x = spawn.x;
        goody_spawn_direzione = spawn.direzione;
    }

    Corridoi.imposta_ultima_porta(Corridoi.porta_piu_vicina(goody_spawn_x));

    goody = Goody.inizializza(scene, goody_spawn_x, PAVIMENTO_Y, PUO_SALTARE, goody_spawn_direzione);
    PP.physics.add_collider(scene, goody, pavimento);
    for (const bordo of bordi) {
        PP.physics.add_collider(scene, goody, bordo);
    }
    Porte.attiva_rilevamento_porte(scene, goody, porte);
}

function imposta_camera(scene) {
    GameCamera.segui(scene, goody);
}

function preload(scene) {
    Goody.carica(scene);
    Porte.carica(scene);
    Hud.inizializza_HUD(scene);
    Obiettivi.carica(scene, NOME);
    assets.sfondo = PP.assets.image.load(scene, SFONDO);
}

function create(scene) {
    //Parallasse.imposta_dimensioni(LARGHEZZA_MONDO,ALTEZZA_SCHERMO);
    imposta_mondo(scene);
    Hud.visualizza_HUD(scene);
    crea_sfondo(scene);
    Obiettivi.crea(scene, NOME);
    const pavimento = crea_pavimento(scene);
    const bordi = crea_bordi(scene);
    const porte = crea_porte(scene);
    crea_giocatore(scene, pavimento, porte, bordi);
    Obiettivi.attiva_rilevamento(scene, goody);
    imposta_camera(scene);
}

function update(scene) {
    PP.game_state.set_variable("GoodyXstanza", goody.geometry.x);
    PP.game_state.set_variable("stanzaPreSwap", NOME);
    Goody.aggiorna(scene, goody, DESTINAZIONE_OCCHIALI);
    Porte.gestisci_interazione_porta(scene, goody);
    Obiettivi.aggiorna(scene);
    Hud.aggiorna_HUD(scene);
}

function destroy(scene) {
}

PP.scenes.add(NOME, preload, create, update, destroy);
