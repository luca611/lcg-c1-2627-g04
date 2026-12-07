import { goody_dice } from "../dialoghi.js";
import { VERIFICA, ABILITA } from "./tipi.js";

export const STADI_TUTORIAL = [
    {
        dialogo: goody_dice("Oh cielo! Che sta succedendo? Dove sono finita?\nDevo trovare un modo per uscire di qui!"),
        suggerimento: "Muoviti a sinistra e a destra",
        tasti: ["A", "D"],
        sblocca: [],
        verifica: VERIFICA.TASTI_PREMUTI,
        chiusura: goody_dice("Davanti a me c'è qualcosa che sbarra la strada.")
    },
    {
        dialogo: goody_dice("Mi toccherà saltarci sopra, non so se ce la farò... ma devo provarci!"),
        suggerimento: "Salta",
        tasti: ["SPAZIO"],
        sblocca: [ABILITA.SALTO],
        verifica: VERIFICA.SALTO,
        chiusura: goody_dice("Ce l'ho fatta! Da quassù vedo un po' più lontano.")
    },
    {
        dialogo: goody_dice("Devo andare avanti\nfinché non trovo una via d'uscita."),
        suggerimento: "",
        tasti: [],
        sblocca: [],
        verifica: VERIFICA.FINE_PARKOUR,
        chiusura: goody_dice("Sono arrivata in fondo... ma da che parte si va?")
    },
    {
        dialogo: goody_dice("Sembra non esserci piu' nulla...\nma fammi sporgere per controllare."),
        suggerimento: "Guarda avanti",
        tasti: ["DESTRA"],
        sblocca: [ABILITA.SBIRCIO],
        verifica: VERIFICA.TASTI_PREMUTI,
        chiusura: goody_dice("Non c'è nulla... solo il vuoto.")
    },
    {
        dialogo: goody_dice("Sono bloccata... e ora dove vado?\nO forse sono i miei occhiali che stanno cambiando le cose!"),
        suggerimento: "Togliti gli occhiali",
        tasti: ["G"],
        sblocca: [ABILITA.OCCHIALI],
        verifica: VERIFICA.NESSUNA,
        chiusura: null
    }
];
