import * as Interazioni from "./interazioni.js";

const LARGHEZZA_PORTA = 190;
const ALTEZZA_PORTA = 370;

export function carica(scene) {
    Interazioni.carica(scene);
}

// x e y sono la posizione dei piedi della porta; attiva = false la tiene chiusa
export function crea(scene, x, y, destinazione, attiva) {
    const porta = Interazioni.crea(scene, x, y - ALTEZZA_PORTA / 2, LARGHEZZA_PORTA, ALTEZZA_PORTA, cambia_scena, attiva);
    porta.scena_destinazione = destinazione;
    return porta;
}

export function attiva_rilevamento_porte(scene, player, porte) {
    Interazioni.attiva_rilevamento(scene, player, porte);
}

export function gestisci_interazione_porta(scene, player) {
    Interazioni.gestisci(scene, player);
}

function cambia_scena(scene, porta) {
    if (porta.scena_destinazione == null) return;
    PP.scenes.start(porta.scena_destinazione);
}
