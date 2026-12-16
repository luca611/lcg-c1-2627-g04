import * as Hud from "./hud.js";

const PIVOT_CENTRO = 0.5;

const PULSANTE_Y = Hud.ALTEZZA_SCHERMO / 2;
const PULSANTI_DISTANZA = 460;

const CLICK_PULSANTI = [scegli_prima, scegli_seconda];

let scelte = [];
let elementi = [];
let dopo_scelta = null;
let aperta = false;

export function carica(scene, elenco_scelte) {
    const risorse = [];
    for (const scelta of elenco_scelte) {
        risorse.push(PP.assets.image.load(scene, scelta.immagine));
    }
    return risorse;
}

export function reimposta() {
    scelte = [];
    elementi = [];
    dopo_scelta = null;
    aperta = false;
}

export function attiva() {
    return aperta;
}

export function mostra(scene, elenco_scelte, risorse, funzione_dopo_scelta) {
    PP.debug.assert(elenco_scelte.length <= CLICK_PULSANTI.length, "Scelta: massimo " + CLICK_PULSANTI.length + " pulsanti.");

    scelte = elenco_scelte;
    dopo_scelta = funzione_dopo_scelta;
    elementi = [];

    for (let i = 0; i < scelte.length; i++) {
        const x = Hud.LARGHEZZA_SCHERMO / 2 + (i - (scelte.length - 1) / 2) * PULSANTI_DISTANZA;

        const pulsante = PP.assets.image.add(scene, risorse[i], x, PULSANTE_Y, PIVOT_CENTRO, PIVOT_CENTRO);
        Hud.aggiungi_a_HUD(pulsante);
        PP.interactive.mouse.add(pulsante, "pointerdown", CLICK_PULSANTI[i]);
        elementi.push(pulsante);
    }
    aperta = true;
}

export function aggiorna(scene) {
    if (!aperta) return;
    for (let i = 0; i < scelte.length; i++) {
        if (PP.interactive.kb.is_key_just_down(scene, scelte[i].tasto)) {
            conferma(scene, i);
            return;
        }
    }
}

function scegli_prima(scene) {
    conferma(scene, 0);
}

function scegli_seconda(scene) {
    conferma(scene, 1);
}

function conferma(scene, numero) {
    if (!aperta) return;
    aperta = false;
    for (const elemento of elementi) {
        elemento.visibility.hidden = true;
    }
    dopo_scelta(scene, numero);
}
