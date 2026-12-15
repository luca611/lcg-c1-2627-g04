import * as Goody from "../modules/goody.js";
import * as Bordi from "../modules/bordi.js";
import * as GameCamera from "../modules/camera.js";
import * as Piattaforme from "../modules/piattaforme.js";
import * as Hud from "../modules/hud.js";
import { PIATTAFORME_TUTORIAL, GRADINO_FINALE_Y, INIZIO_Y } from "../utils/piattaforme_tutorial.js";
import { STADI_TUTORIAL } from "../utils/stadi/tutorial.js";
import { VERIFICA, ABILITA } from "../utils/stadi/tipi.js";
import { abilita_sbloccate } from "../utils/stadi/comuni.js";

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

const MARGINE_APPOGGIO = 20;
const ULTIMA_PIATTAFORMA = PIATTAFORME_TUTORIAL[PIATTAFORME_TUTORIAL.length - 1];

const STADI = STADI_TUTORIAL;

const VERIFICHE = {
    [VERIFICA.TASTI_PREMUTI]: Hud.hint_completato,
    [VERIFICA.SALTO]: controlla_salto,
    [VERIFICA.FINE_PARKOUR]: controlla_fine_parkour
};

let goody = null;
let piattaforme = [];

let stadio = 0;
let abilita = [];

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

function mostra_dialogo_stadio(scene, battuta, al_termine) {
    Hud.mostra_dialogo(scene, battuta.lato, battuta.nome, battuta.contenuto, al_termine);
}

function mostra_stadio(scene) {
    const dati = STADI[stadio];

    abilita = abilita_sbloccate(STADI, stadio);
    Hud.mostra_hint(dati.suggerimento, dati.tasti);
    mostra_dialogo_stadio(scene, dati.dialogo, null);
}

function stadio_completato(scene) {
    Hud.nascondi_hint();
    mostra_dialogo_stadio(scene, STADI[stadio].chiusura, passa_allo_stadio_successivo);
}

function passa_allo_stadio_successivo(scene) {
    stadio = stadio + 1;
    mostra_stadio(scene);
}

function controlla_salto() {
    return PP.physics.is_on_ground(goody) && goody.geometry.y <= GRADINO_FINALE_Y + MARGINE_APPOGGIO;
}

function controlla_fine_parkour() {
    const sulla_piattaforma = goody.geometry.x >= ULTIMA_PIATTAFORMA.x - ULTIMA_PIATTAFORMA.lunghezza / 2;
    return sulla_piattaforma && PP.physics.is_on_ground(goody) && goody.geometry.y <= ULTIMA_PIATTAFORMA.y + MARGINE_APPOGGIO;
}

function aggiorna_tutorial(scene) {
    if (Hud.dialogo_attivo()) return;

    const verifica = VERIFICHE[STADI[stadio].verifica];
    if (verifica && verifica()) stadio_completato(scene);
}

function ferma_goody() {
    PP.physics.set_acceleration_x(goody, 0);
    PP.physics.set_velocity_x(goody, 0);
}

function aggiorna_goody(scene) {
    if (Hud.dialogo_attivo()) {
        ferma_goody();
        Goody.aggiorna_fisica(scene, goody);
        Goody.anima(scene, goody);
        return;
    }

    goody.puo_saltare = abilita.includes(ABILITA.SALTO);

    Goody.muovi(scene, goody);
    Goody.salta(scene, goody);
    Goody.aggiorna_fisica(scene, goody);
    Goody.anima(scene, goody);

    if (abilita.includes(ABILITA.SBIRCIO)) {
        GameCamera.gestisci_sbircio(scene);
    }

    if (abilita.includes(ABILITA.OCCHIALI)) {
        Goody.metti_occhiali(scene, goody, DESTINAZIONE_OCCHIALI);
    }
}

function preload(scene) {
    Goody.carica(scene);
    Piattaforme.carica_immagini_piattaforme(scene, PIATTAFORME_TUTORIAL);
    Hud.inizializza_HUD(scene);
}

function create(scene) {
    stadio = 0;
    imposta_mondo(scene);
    piattaforme = Piattaforme.crea_piattaforme(scene, PIATTAFORME_TUTORIAL);
    const bordi = Bordi.crea(scene, BORDO_SINISTRO_X, BORDO_DESTRO_X, ALTEZZA_MONDO);
    crea_giocatore(scene, bordi);
    GameCamera.segui(scene, goody, OFFSET_CAMERA_Y);
    Hud.visualizza_HUD(scene);
    mostra_stadio(scene);
}

function update(scene) {
    PP.game_state.set_variable("stanzaPreSwap", NOME);
    Piattaforme.aggiorna(scene, goody, piattaforme);
    aggiorna_goody(scene);
    riporta_allo_spawn_se_caduto();
    aggiorna_tutorial(scene);
    Hud.aggiorna_HUD(scene);
}

function destroy(scene) {
}

PP.scenes.add(NOME, preload, create, update, destroy);
