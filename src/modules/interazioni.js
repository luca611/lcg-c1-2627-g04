import * as Goody from "./goody.js";
import * as Hud from "./hud.js";
import * as Scelta from "./scelta.js";

const IMMAGINE_MARKER = "./resources/Hud/stato/tasto_e.png"; 
const MARKER_Z_INDEX = 50;
const PIVOT_CENTRO = 0.5;
const FRAME_TOLLERANZA = 3;

const COLORE_INTERAGIBILE = "0xFFFFFF";
const ALPHA_INTERAGIBILE = 0;

let img_marker;
let marker = null;
let interagibile_sovrapposto = null;
let interagibile_vicino = null;
let frame_senza_sovrapposizione = 0;
let interagibile_scelto = null;

export function carica(scene) {
    img_marker = PP.assets.image.load(scene, IMMAGINE_MARKER);
}

export function crea(scene, x, y, larghezza, altezza, azione, attiva) {
    const interagibile = PP.shapes.rectangle_add(scene, x, y, larghezza, altezza, COLORE_INTERAGIBILE, ALPHA_INTERAGIBILE);
    PP.physics.add(scene, interagibile, PP.physics.type.STATIC);
    interagibile.azione = azione;
    interagibile.attiva = attiva === true;
    interagibile.senza_animazione = false;
    return interagibile;
}

export function attiva_rilevamento(scene, player, interagibili) {
    interagibile_sovrapposto = null;
    interagibile_vicino = null;
    frame_senza_sovrapposizione = 0;
    for (let interagibile of interagibili) {
        PP.physics.add_overlap_f(scene, player, interagibile, segna_sovrapposto);
    }
    crea_marker(scene);
}

export function aggiungi_rilevamento(scene, player, interagibili) {
    for (let interagibile of interagibili) {
        PP.physics.add_overlap_f(scene, player, interagibile, segna_sovrapposto);
    }
}

function segna_sovrapposto(scene, giocatore, interagibile) {
    if (!interagibile.attiva) return;
    interagibile_sovrapposto = interagibile;
}

function crea_marker(scene) {
    const layer_marker = PP.layers.create(scene);
    PP.layers.set_z_index(layer_marker, MARKER_Z_INDEX);

    marker = PP.assets.image.add(scene, img_marker, 0, 0, PIVOT_CENTRO, PIVOT_CENTRO);
    marker.visibility.hidden = true;
    PP.layers.add_to_layer(layer_marker, marker);
}

function esegui_azione(scene) {
    if (!interagibile_scelto) return;
    interagibile_scelto.azione(scene, interagibile_scelto);
}

export function gestisci(scene, player) {
    if (interagibile_sovrapposto) {
        interagibile_vicino = interagibile_sovrapposto;
        frame_senza_sovrapposizione = 0;
    } else {
        frame_senza_sovrapposizione = frame_senza_sovrapposizione + 1;
        if (frame_senza_sovrapposizione > FRAME_TOLLERANZA) interagibile_vicino = null;
    }
    if (interagibile_vicino && !interagibile_vicino.attiva) interagibile_vicino = null;
    interagibile_sovrapposto = null;

    const interagibile = interagibile_vicino;

    marker.visibility.hidden = true;
    if (!interagibile) return;
    if (Hud.dialogo_attivo() || Scelta.attiva()) return;

    if (!player.interagendo) {
        marker.geometry.x = interagibile.geometry.x;
        marker.geometry.y = interagibile.geometry.y;
        marker.visibility.hidden = false;
    }

    interagibile_scelto = interagibile;
    if (!interagibile.senza_animazione) {
        Goody.interagisci(scene, player, esegui_azione);
    } else if (Goody.ha_chiesto_interazione(scene, player)) {
        esegui_azione(scene);
    }
}
