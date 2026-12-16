import * as Goody from "../modules/goody.js";
import * as Bordi from "../modules/bordi.js";
import * as GameCamera from "../modules/camera.js";
import * as Piattaforme from "../modules/piattaforme.js";
import * as Hud from "../modules/hud.js";
import * as Obiettivi from "../modules/obiettivi.js";
import { PIATTAFORME_TUTORIAL, INIZIO_Y } from "../utils/piattaforme_tutorial.js";
import { ABILITA } from "../utils/elenco_obiettivi.js";

const NOME = "tutorial";
const DESTINAZIONE_OCCHIALI = "corridoio";

const LARGHEZZA_MONDO = 5000;
const ALTEZZA_MONDO = 1300;
const OFFSET_CAMERA_Y = 120;

const BORDO_SINISTRO_X = 120;
const BORDO_DESTRO_X = LARGHEZZA_MONDO - 1000;

const SPAWN_X = 300;
const SPAWN_Y = INIZIO_Y;
const SPAWN_DIREZIONE = 1;
const MARGINE_CADUTA = 10;

let goody = null;
let piattaforme = [];

function imposta_mondo(scene) {
    PP.physics.set_world_bounds(scene, 0, 0, LARGHEZZA_MONDO, ALTEZZA_MONDO);
    GameCamera.inizializza(scene, LARGHEZZA_MONDO, ALTEZZA_MONDO);
}

function crea_giocatore(scene, bordi) {
    goody = Goody.inizializza(scene, SPAWN_X, SPAWN_Y, false, SPAWN_DIREZIONE);
    for (const bordo of bordi) {
        PP.physics.add_collider(scene, goody, bordo);
    }
    Piattaforme.attiva_triggers_piattaforme(scene, goody, piattaforme);
}

function riporta_allo_spawn_se_caduto() {
    if (goody.geometry.y < ALTEZZA_MONDO - MARGINE_CADUTA) return;
    Hud.perdi_vita();
    goody.geometry.x = SPAWN_X;
    goody.geometry.y = SPAWN_Y;
    PP.physics.set_velocity_x(goody, 0);
    PP.physics.set_velocity_y(goody, 0);
}

function aggiorna_goody(scene) {
    if (Hud.dialogo_attivo()) {
        Goody.resta_fermo(scene, goody);
        return;
    }

    goody.puo_saltare = Obiettivi.ha_abilita(ABILITA.SALTO);

    Goody.muovi(scene, goody);
    Goody.salta(scene, goody);
    Goody.aggiorna_fisica(scene, goody);
    Goody.anima(scene, goody);

    if (Obiettivi.ha_abilita(ABILITA.SBIRCIO)) {
        GameCamera.gestisci_sbircio(scene);
    }

    if (Obiettivi.ha_abilita(ABILITA.OCCHIALI)) {
        Goody.metti_occhiali(scene, goody, DESTINAZIONE_OCCHIALI);
    }
}

function preload(scene) {
    Goody.carica(scene);
    Piattaforme.carica_immagini_piattaforme(scene, PIATTAFORME_TUTORIAL);
    Hud.inizializza_HUD(scene);
    Obiettivi.carica(scene, NOME);
}

function create(scene) {
    Obiettivi.reimposta();
    imposta_mondo(scene);
    Hud.visualizza_HUD(scene);
    piattaforme = Piattaforme.crea_piattaforme(scene, PIATTAFORME_TUTORIAL);
    Obiettivi.crea(scene, NOME);
    const bordi = Bordi.crea(scene, BORDO_SINISTRO_X, BORDO_DESTRO_X, ALTEZZA_MONDO);
    crea_giocatore(scene, bordi);
    Obiettivi.attiva_rilevamento(scene, goody);
    GameCamera.segui(scene, goody, OFFSET_CAMERA_Y);
}

function update(scene) {
    PP.game_state.set_variable("stanzaPreSwap", NOME);
    Piattaforme.aggiorna(scene, goody, piattaforme);
    riporta_allo_spawn_se_caduto();
    Obiettivi.aggiorna(scene);
    aggiorna_goody(scene);
    Hud.aggiorna_HUD(scene);
}

function destroy(scene) {
}

PP.scenes.add(NOME, preload, create, update, destroy);
