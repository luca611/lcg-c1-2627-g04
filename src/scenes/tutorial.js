import * as Goody from "../modules/goody.js";
import * as Bordi from "../modules/bordi.js";
import * as GameCamera from "../modules/camera.js";
import * as Piattaforme from "../modules/piattaforme.js";
import { PIATTAFORME_TUTORIAL, GRADINO_FINALE_Y, INIZIO_Y } from "../utils/piattaforme_tutorial.js";
import {TASTO_DESTRA, TASTO_SINISTRA, TASTO_SALTO, TASTO_OCCHIALI, TASTO_FRECCIA_DESTRA} from "../utils/tasti.js";

const NOME = "tutorial";
const DESTINAZIONE_OCCHIALI = "corridoio";

const LARGHEZZA_MONDO = 5000;
const ALTEZZA_MONDO = 1300;
const LARGHEZZA_SCHERMO = 1580;
const OFFSET_CAMERA_Y = 120;

const BORDO_SINISTRO_X = 120;
const BORDO_DESTRO_X = LARGHEZZA_MONDO - 1000;

const SPAWN_X = 300;
const SPAWN_Y = INIZIO_Y;
const SPAWN_DIREZIONE = 1;
const MARGINE_CADUTA = 10;

const MARGINE_APPOGGIO = 20;
const ULTIMA_PIATTAFORMA = PIATTAFORME_TUTORIAL[PIATTAFORME_TUTORIAL.length - 1];

const HUD_Z_INDEX = 100;
const RIQUADRO_X = LARGHEZZA_SCHERMO / 2;
const RIQUADRO_Y = 635;
const RIQUADRO_LARGHEZZA = 1120;
const RIQUADRO_ALTEZZA = 120;
const RIQUADRO_COLORE = "0x000000";
const RIQUADRO_ALPHA = 0.65;

const NARRAZIONE_Y = 615;
const NARRAZIONE_DIMENSIONE = 26;
const NARRAZIONE_FONT = "Arial";
const NARRAZIONE_STILE = "italic";
const NARRAZIONE_COLORE = "0xFFFFFF";

const SUGGERIMENTO_Y = 675;
const SUGGERIMENTO_DIMENSIONE = 20;
const SUGGERIMENTO_STILE = "bold";
const SUGGERIMENTO_COLORE = "0xFFD27F";

const PIVOT_CENTRO = 0.5;

const PAUSA_TRA_STADI_MS = 2600;

const TASTI_Y = 505;
const TASTI_Z_INDEX = HUD_Z_INDEX + 2;
const TASTO_LARGHEZZA = 70;
const TASTO_ALTEZZA = 70;
const TASTO_SPAZIO_LARGHEZZA = 260;
const TASTI_DISTANZA = 24;
const TASTO_ETICHETTA_DIMENSIONE = 30;
const TASTO_ETICHETTA_COLORE = "0x3B1F33";
const TASTO_COLORE_NORMALE = "0xF3E9DC";
const TASTO_COLORE_FATTO = "0x9BE29B";

const DEFINIZIONE_TASTI = {
    A: { etichetta: "A", codice: TASTO_SINISTRA, larghezza: TASTO_LARGHEZZA },
    D: { etichetta: "D", codice: TASTO_DESTRA, larghezza: TASTO_LARGHEZZA },
    SPAZIO: { etichetta: "SPAZIO", codice: TASTO_SALTO, larghezza: TASTO_SPAZIO_LARGHEZZA },
    DESTRA: { etichetta: "→", codice: TASTO_FRECCIA_DESTRA, larghezza: TASTO_LARGHEZZA },
    G: { etichetta: "G", codice: TASTO_OCCHIALI, larghezza: TASTO_LARGHEZZA }
};

const STADIO_SALTO = 1;
const STADIO_SBIRCIO = 3;
const STADIO_OCCHIALI = 4;


// ___ per comodita separerei in un altro file questo ____
const STADI = [
    {
        narrazione: "Oh cielo! Che sta succedendo? Dove sono finita?\nDevo trovare un modo per uscire di qui!",
        suggerimento: "Muoviti a sinistra e a destra",
        tasti: ["A", "D"],
        verifica: controlla_tasti_premuti,
        chiusura: "Davanti a me c'è qualcosa che sbarra la strada."
    },
    {
        narrazione: "Mi toccherà saltarci sopra, non so se ce la farò... ma devo provarci!",
        suggerimento: "Salta",
        tasti: ["SPAZIO"],
        verifica: controlla_salto,
        chiusura: "Ce l'ho fatta! Da quassù vedo un po' più lontano."
    },
    {
        narrazione: "Devo andare avanti\nfinché non trovo una via d'uscita.",
        suggerimento: "",
        tasti: [],
        verifica: controlla_fine_parkour,
        chiusura: "Sono arrivata in fondo... ma da che parte si va?"
    },
    {
        narrazione: "Sembra non esserci piu' nulla...\nma fammi sporgere per controllare.",
        suggerimento: "Guarda avanti",
        tasti: ["DESTRA"],
        verifica: controlla_tasti_premuti,
        chiusura: "Non c'è nulla... solo il vuoto."
    },
    {
        narrazione: "Sono bloccata... e ora dove vado?\nO forse sono i miei occhiali che stanno cambiando le cose!",
        suggerimento: "Togliti gli occhiali",
        tasti: ["G"],
        verifica: null,
        chiusura: null
    }
];

let goody = null;
let piattaforme = [];

let stadio = 0;
let in_pausa = false;

let testo_narrazione = null;
let testo_suggerimento = null;
let tasti = {};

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
    goody.geometry.x = SPAWN_X;
    goody.geometry.y = SPAWN_Y;
    PP.physics.set_velocity_x(goody, 0);
    PP.physics.set_velocity_y(goody, 0);
}

function rendi_fisso(oggetto) {
    oggetto.tile_geometry.scroll_factor_x = 0;
    oggetto.tile_geometry.scroll_factor_y = 0;
}

//potrebbero fare parte de l file hud.js
function metti_in_layer(scene, oggetto, z_index) {
    rendi_fisso(oggetto);
    const layer = PP.layers.create(scene);
    PP.layers.add_to_layer(layer, oggetto);
    PP.layers.set_z_index(layer, z_index);
}

function crea_riquadro_narrazione(scene) {
    const riquadro = PP.shapes.rectangle_add(scene, RIQUADRO_X, RIQUADRO_Y, RIQUADRO_LARGHEZZA, RIQUADRO_ALTEZZA, RIQUADRO_COLORE, RIQUADRO_ALPHA);
    metti_in_layer(scene, riquadro, HUD_Z_INDEX);

    testo_narrazione = PP.shapes.text_styled_add(scene, RIQUADRO_X, NARRAZIONE_Y, "", NARRAZIONE_DIMENSIONE, NARRAZIONE_FONT, NARRAZIONE_STILE, NARRAZIONE_COLORE, null, PIVOT_CENTRO, PIVOT_CENTRO);
    metti_in_layer(scene, testo_narrazione, HUD_Z_INDEX + 1);

    testo_suggerimento = PP.shapes.text_styled_add(scene, RIQUADRO_X, SUGGERIMENTO_Y, "", SUGGERIMENTO_DIMENSIONE, NARRAZIONE_FONT, SUGGERIMENTO_STILE, SUGGERIMENTO_COLORE, null, PIVOT_CENTRO, PIVOT_CENTRO);
    metti_in_layer(scene, testo_suggerimento, HUD_Z_INDEX + 1);
}

function mostra_stadio() {
    PP.shapes.text_change(testo_narrazione, STADI[stadio].narrazione);
    PP.shapes.text_change(testo_suggerimento, STADI[stadio].suggerimento);
    mostra_tasti();
}

function mostra_chiusura() {
    PP.shapes.text_change(testo_narrazione, STADI[stadio].chiusura);
    PP.shapes.text_change(testo_suggerimento, "");
}

function crea_rettangolo_tasto(scene, layer, larghezza, colore) {
    const rettangolo = PP.shapes.rectangle_add(scene, 0, 0, larghezza, TASTO_ALTEZZA, colore, 1);
    rendi_fisso(rettangolo);
    rettangolo.visibility.hidden = true;
    PP.layers.add_to_layer(layer, rettangolo);
    return rettangolo;
}

function crea_tasto(scene, layer, id) {
    const definizione = DEFINIZIONE_TASTI[id];
    const larghezza = definizione.larghezza;

    const tasto = {
        id: id,
        codice: definizione.codice,
        larghezza: larghezza,
        usato: false,
        attivo: false
    };

    tasto.cappuccio = crea_rettangolo_tasto(scene, layer, larghezza, TASTO_COLORE_NORMALE);
    tasto.cappuccio_fatto = crea_rettangolo_tasto(scene, layer, larghezza, TASTO_COLORE_FATTO);

    tasto.etichetta = PP.shapes.text_styled_add(scene, 0, 0, definizione.etichetta, TASTO_ETICHETTA_DIMENSIONE, NARRAZIONE_FONT, "bold", TASTO_ETICHETTA_COLORE, null, PIVOT_CENTRO, PIVOT_CENTRO);
    rendi_fisso(tasto.etichetta);
    tasto.etichetta.visibility.hidden = true;
    PP.layers.add_to_layer(layer, tasto.etichetta);

    tasto.parti = [ tasto.cappuccio, tasto.cappuccio_fatto, tasto.etichetta];
    return tasto;
}

function crea_tasti(scene) {
    const layer = PP.layers.create(scene);
    PP.layers.set_z_index(layer, TASTI_Z_INDEX);

    tasti = {};
    for (const id in DEFINIZIONE_TASTI) {
        tasti[id] = crea_tasto(scene, layer, id);
    }
}

function nascondi_tutti_i_tasti() {
    for (const id in tasti) {
        const tasto = tasti[id];
        tasto.attivo = false;
        for (const parte of tasto.parti) {
            parte.visibility.hidden = true;
        }
    }
}

function posiziona_tasto(tasto, x) {
    for (const parte of [tasto.cappuccio, tasto.cappuccio_fatto, tasto.etichetta]) {
        parte.geometry.x = x;
        parte.geometry.y = TASTI_Y;
    }
}

function mostra_tasti() {
    nascondi_tutti_i_tasti();

    const ids = STADI[stadio].tasti;
    if (ids.length === 0) return;

    let larghezza_totale = TASTI_DISTANZA * (ids.length - 1);
    for (const id of ids) {
        larghezza_totale = larghezza_totale + tasti[id].larghezza;
    }

    let x = LARGHEZZA_SCHERMO / 2 - larghezza_totale / 2;
    for (const id of ids) {
        const tasto = tasti[id];
        posiziona_tasto(tasto, x + tasto.larghezza / 2);
        tasto.usato = false;
        tasto.attivo = true;
        tasto.cappuccio.visibility.hidden = false;
        tasto.etichetta.visibility.hidden = false;
        x = x + tasto.larghezza + TASTI_DISTANZA;
    }
}

function aggiorna_tasto(scene, tasto) {
    if (!tasto.attivo) return;

    if (PP.interactive.kb.is_key_down(scene, tasto.codice)) tasto.usato = true;

    tasto.cappuccio.visibility.hidden = tasto.usato;
    tasto.cappuccio_fatto.visibility.hidden = !tasto.usato;
}

function aggiorna_tasti(scene) {
    if (in_pausa) {
        nascondi_tutti_i_tasti();
        return;
    }
    for (const id in tasti) {
        aggiorna_tasto(scene, tasti[id]);
    }
}

function passa_allo_stadio_successivo(scene) {
    stadio = stadio + 1;
    in_pausa = false;
    mostra_stadio();
}

function stadio_completato(scene) {
    in_pausa = true;
    mostra_chiusura();
    PP.timers.add_timer(scene, PAUSA_TRA_STADI_MS, passa_allo_stadio_successivo, false);
}

function controlla_tasti_premuti() {
    for (const id of STADI[stadio].tasti) {
        if (!tasti[id].usato) return false;
    }
    return true;
}

function controlla_salto() {
    return PP.physics.is_on_ground(goody) && goody.geometry.y <= GRADINO_FINALE_Y + MARGINE_APPOGGIO;
}

function controlla_fine_parkour() {
    const sulla_piattaforma = goody.geometry.x >= ULTIMA_PIATTAFORMA.x - ULTIMA_PIATTAFORMA.lunghezza / 2;
    return sulla_piattaforma && PP.physics.is_on_ground(goody) && goody.geometry.y <= ULTIMA_PIATTAFORMA.y + MARGINE_APPOGGIO;
}

function aggiorna_tutorial(scene) {
    if (in_pausa) return;

    const verifica = STADI[stadio].verifica;
    if (verifica && verifica()) stadio_completato(scene);
}

function aggiorna_goody(scene) {
    goody.puo_saltare = stadio >= STADIO_SALTO;

    Goody.muovi(scene, goody);
    Goody.salta(scene, goody);
    Goody.aggiorna_fisica(scene, goody);
    Goody.anima(scene, goody);

    if (stadio >= STADIO_SBIRCIO) {
        GameCamera.gestisci_sbircio(scene);
    }

    if (stadio >= STADIO_OCCHIALI && !in_pausa) {
        Goody.metti_occhiali(scene, goody, DESTINAZIONE_OCCHIALI);
    }
}

function preload(scene) {
    Goody.carica(scene);
    Piattaforme.carica_immagini_piattaforme(scene, PIATTAFORME_TUTORIAL);
}

function create(scene) {
    stadio = 0;
    in_pausa = false;
    imposta_mondo(scene);
    piattaforme = Piattaforme.crea_piattaforme(scene, PIATTAFORME_TUTORIAL);
    const bordi = Bordi.crea(scene, BORDO_SINISTRO_X, BORDO_DESTRO_X, ALTEZZA_MONDO);
    crea_giocatore(scene, bordi);
    GameCamera.segui(scene, goody, OFFSET_CAMERA_Y);
    crea_riquadro_narrazione(scene);
    crea_tasti(scene);
    mostra_stadio();
}

function update(scene) {
    PP.game_state.set_variable("stanzaPreSwap", NOME);
    Piattaforme.aggiorna(scene, goody, piattaforme);
    aggiorna_goody(scene);
    riporta_allo_spawn_se_caduto();
    aggiorna_tasti(scene);
    aggiorna_tutorial(scene);
}

function destroy(scene) {
}

PP.scenes.add(NOME, preload, create, update, destroy);
