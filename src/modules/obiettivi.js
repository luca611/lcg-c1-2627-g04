import * as Hud from "./hud.js";
import * as Interazioni from "./interazioni.js";
import * as Scelta from "./scelta.js";
import { OBIETTIVI, TIPO, FINE } from "../utils/elenco_obiettivi.js";

const VARIABILE_OBIETTIVO = "obiettivo";
const VARIABILE_ANNUNCIATO = "obiettivo_annunciato";
const VARIABILE_ABILITA = "abilita";

const COLORE_ZONA = "0xFFFFFF";
const ALPHA_ZONA = 0;
const PIVOT_CENTRO = 0.5;

const VALORI_PREDEFINITI = {
    nome: "",
    tasti: [],
    zona: null,
    sblocca: [],
    consapevolezza: false,
    dialogo: null,
    ritardo_chiusura_ms: 0,
    chiusura: null,
    immagine: null,
    esito: null,
    spawn: null,
    scelte: null,
    prossimo: null,
    senza_animazione: false
};

let nome_scena_corrente = "";
let risorse_immagini = [];
let zone = [];
let immagini = [];
let zona_passaggio_toccata = null;
let in_chiusura = false;
let risorse_scelte = [];
let prossimo_scelto = null;
let battute_in_corso = [];
let numero_battuta = 0;
let dopo_battute = null;

function completa_campi_mancanti() {
    for (const obiettivo of OBIETTIVI) {
        for (const campo in VALORI_PREDEFINITI) {
            if (obiettivo[campo] === undefined) obiettivo[campo] = VALORI_PREDEFINITI[campo];
        }
    }
}

completa_campi_mancanti();

function indice_da_nome(nome) {
    for (let i = 0; i < OBIETTIVI.length; i++) {
        if (OBIETTIVI[i].nome === nome) return i;
    }
    PP.debug.assert(false, "Obiettivi: nessun obiettivo si chiama " + nome);
    return OBIETTIVI.length;
}

export function spawn_corrente(nome_scena) {
    const corrente = indice_corrente();
    if (corrente >= OBIETTIVI.length) return null;
    const obiettivo = OBIETTIVI[corrente];
    if (obiettivo.spawn === null || !obiettivo.scene.includes(nome_scena)) return null;
    return obiettivo.spawn;
}

export function in_corso(nome) {
    const corrente = indice_corrente();
    return corrente < OBIETTIVI.length && OBIETTIVI[corrente].nome === nome;
}

export function reimposta() {
    PP.game_state.set_variable(VARIABILE_OBIETTIVO, 0);
    PP.game_state.set_variable(VARIABILE_ANNUNCIATO, -1);
    PP.game_state.set_variable(VARIABILE_ABILITA, []);
    PP.game_state.set_variable("G_Premuto", false);
}

function indice_corrente() {
    const indice = PP.game_state.get_variable(VARIABILE_OBIETTIVO);
    if (indice === undefined) return 0;
    return indice;
}

function indice_annunciato() {
    const indice = PP.game_state.get_variable(VARIABILE_ANNUNCIATO);
    if (indice === undefined) return -1;
    return indice;
}

export function ha_abilita(abilita) {
    const sbloccate = PP.game_state.get_variable(VARIABILE_ABILITA);
    if (sbloccate === undefined) return false;
    return sbloccate.includes(abilita);
}

function sblocca_abilita(corrente) {
    const sbloccate = [];
    for (let i = 0; i <= corrente && i < OBIETTIVI.length; i++) {
        for (const abilita of OBIETTIVI[i].sblocca) {
            if (!sbloccate.includes(abilita)) sbloccate.push(abilita);
        }
    }
    PP.game_state.set_variable(VARIABILE_ABILITA, sbloccate);
}

export function carica(scene, nome_scena) {
    Interazioni.carica(scene);
    risorse_immagini = [];
    for (const obiettivo of OBIETTIVI) {
        let risorsa = null;
        if (obiettivo.immagine !== null && obiettivo.scene.includes(nome_scena)) {
            risorsa = PP.assets.image.load(scene, obiettivo.immagine.file);
        }
        risorse_immagini.push(risorsa);
    }

    risorse_scelte = [];
    for (const obiettivo of OBIETTIVI) {
        let risorse = null;
        if (obiettivo.scelte !== null && obiettivo.scene.includes(nome_scena)) {
            risorse = Scelta.carica(scene, obiettivo.scelte);
        }
        risorse_scelte.push(risorse);
    }
}

function crea_zona_passaggio(scene, obiettivo, indice) {
    const dati = obiettivo.zona;
    const zona = PP.shapes.rectangle_add(scene, dati.x, dati.y, dati.larghezza, dati.altezza, COLORE_ZONA, ALPHA_ZONA);
    PP.physics.add(scene, zona, PP.physics.type.STATIC);
    zona.attiva = false;
    zona.indice = indice;
    return zona;
}

function crea_zona_interazione(scene, obiettivo, indice) {
    const dati = obiettivo.zona;
    const zona = Interazioni.crea(scene, dati.x, dati.y, dati.larghezza, dati.altezza, esegui_interazione, false);
    zona.senza_animazione = obiettivo.senza_animazione;
    zona.indice = indice;
    return zona;
}

function crea_immagine(scene, indice) {
    const dati = OBIETTIVI[indice].immagine;
    const immagine = PP.assets.image.add(scene, risorse_immagini[indice], dati.x, dati.y, PIVOT_CENTRO, PIVOT_CENTRO);
    immagine.visibility.hidden = true;
    return immagine;
}

export function crea(scene, nome_scena) {
    nome_scena_corrente = nome_scena;
    zone = [];
    immagini = [];
    zona_passaggio_toccata = null;
    in_chiusura = false;
    prossimo_scelto = null;
    Scelta.reimposta();

    for (let i = 0; i < OBIETTIVI.length; i++) {
        const obiettivo = OBIETTIVI[i];
        let zona = null;
        let immagine = null;

        if (obiettivo.scene.includes(nome_scena)) {
            if (obiettivo.tipo === TIPO.PASSAGGIO) zona = crea_zona_passaggio(scene, obiettivo, i);
            if (obiettivo.tipo === TIPO.INTERAZIONE) zona = crea_zona_interazione(scene, obiettivo, i);
            if (obiettivo.immagine !== null) immagine = crea_immagine(scene, i);
        }
        zone.push(zona);
        immagini.push(immagine);
    }
    aggiorna_stato_obiettivi(scene);
}

export function attiva_rilevamento(scene, giocatore) {
    const interazioni = [];
    for (let i = 0; i < OBIETTIVI.length; i++) {
        if (zone[i] === null) continue;
        if (OBIETTIVI[i].tipo === TIPO.PASSAGGIO) {
            PP.physics.add_overlap_f(scene, giocatore, zone[i], segna_zona_passaggio);
        }
        if (OBIETTIVI[i].tipo === TIPO.INTERAZIONE) {
            interazioni.push(zone[i]);
        }
    }
    Interazioni.aggiungi_rilevamento(scene, giocatore, interazioni);
}

function segna_zona_passaggio(scene, giocatore, zona) {
    if (!zona.attiva) return;
    zona_passaggio_toccata = zona;
}

function esegui_interazione(scene, zona) {
    completa_obiettivo(scene, zona.indice);
}

function immagine_visibile(indice, corrente) {
    if (indice === corrente) return true;
    if (indice < corrente) return !OBIETTIVI[indice].immagine.scompare;
    return false;
}

function mostra_battute(scene, dialogo, al_termine) {
    if (Array.isArray(dialogo)) {
        battute_in_corso = dialogo;
    } else {
        battute_in_corso = [dialogo];
    }
    numero_battuta = 0;
    dopo_battute = al_termine;
    mostra_prossima_battuta(scene);
}

function mostra_prossima_battuta(scene) {
    if (numero_battuta >= battute_in_corso.length) {
        const funzione = dopo_battute;
        dopo_battute = null;
        if (funzione !== null) funzione(scene);
        return;
    }
    const battuta = battute_in_corso[numero_battuta];
    numero_battuta = numero_battuta + 1;
    Hud.mostra_dialogo(scene, battuta.lato, battuta.nome, battuta.contenuto, mostra_prossima_battuta);
}

function apri_scelta(scene) {
    const corrente = indice_corrente();
    if (corrente >= OBIETTIVI.length) return;
    const obiettivo = OBIETTIVI[corrente];
    if (obiettivo.tipo !== TIPO.SCELTA || !obiettivo.scene.includes(nome_scena_corrente)) return;
    Scelta.mostra(scene, obiettivo.scelte, risorse_scelte[corrente], esegui_scelta);
}

function esegui_scelta(scene, numero) {
    const corrente = indice_corrente();
    prossimo_scelto = indice_da_nome(OBIETTIVI[corrente].scelte[numero].vai_a);
    completa_obiettivo(scene, corrente);
}

function annuncia_obiettivo(scene, corrente) {
    if (indice_annunciato() < corrente) {
        PP.game_state.set_variable(VARIABILE_ANNUNCIATO, corrente);
        const dialogo = OBIETTIVI[corrente].dialogo;
        if (dialogo !== null) {
            mostra_battute(scene, dialogo, apri_scelta);
            return;
        }
    }
    apri_scelta(scene);
}

function aggiorna_stato_obiettivi(scene) {
    const corrente = indice_corrente();
    sblocca_abilita(corrente);

    for (let i = 0; i < OBIETTIVI.length; i++) {
        if (zone[i] !== null) zone[i].attiva = (i === corrente);
        if (immagini[i] !== null) immagini[i].visibility.hidden = !immagine_visibile(i, corrente);
    }

    if (corrente >= OBIETTIVI.length) {
        Hud.imposta_consapevolezza_illuminata(false);
        Hud.nascondi_obiettivo();
        Hud.nascondi_hint();
        return;
    }

    const obiettivo = OBIETTIVI[corrente];
    Hud.imposta_consapevolezza_illuminata(obiettivo.consapevolezza);
    Hud.mostra_obiettivo(obiettivo.testo);
    if (obiettivo.tasti.length > 0) {
        Hud.mostra_hint(obiettivo.testo, obiettivo.tasti);
    } else {
        Hud.nascondi_hint();
    }
    annuncia_obiettivo(scene, corrente);
}

function completa_obiettivo(scene, indice) {
    if (in_chiusura) return;
    if (indice !== indice_corrente()) return;

    in_chiusura = true;
    Hud.nascondi_hint();
    if (zone[indice] !== null) zone[indice].attiva = false;

    const ritardo = OBIETTIVI[indice].ritardo_chiusura_ms;
    if (ritardo > 0) {
        PP.timers.add_timer(scene, ritardo, chiudi_obiettivo, false);
    } else {
        chiudi_obiettivo(scene);
    }
}

function chiudi_obiettivo(scene) {
    const chiusura = OBIETTIVI[indice_corrente()].chiusura;
    if (chiusura !== null) {
        mostra_battute(scene, chiusura, passa_al_successivo);
    } else {
        passa_al_successivo(scene);
    }
}

function calcola_successivo(indice) {
    if (prossimo_scelto !== null) {
        const scelto = prossimo_scelto;
        prossimo_scelto = null;
        return scelto;
    }
    if (OBIETTIVI[indice].prossimo === FINE) return OBIETTIVI.length;
    return indice + 1;
}

function passa_al_successivo(scene) {
    const indice = indice_corrente();
    in_chiusura = false;
    PP.game_state.set_variable(VARIABILE_OBIETTIVO, calcola_successivo(indice));
    aggiorna_stato_obiettivi(scene);

    const esito = OBIETTIVI[indice].esito;
    if (esito !== null) esito(scene);
}

export function aggiorna(scene) {
    if (Scelta.attiva()) {
        Scelta.aggiorna(scene);
        return;
    }

    const corrente = indice_corrente();
    if (in_chiusura || Hud.dialogo_attivo() || corrente >= OBIETTIVI.length) {
        zona_passaggio_toccata = null;
        return;
    }

    if (zona_passaggio_toccata !== null) {
        const indice = zona_passaggio_toccata.indice;
        zona_passaggio_toccata = null;
        completa_obiettivo(scene, indice);
        return;
    }

    const obiettivo = OBIETTIVI[corrente];
    if (obiettivo.tipo === TIPO.TASTI && obiettivo.scene.includes(nome_scena_corrente) && Hud.hint_completato()) {
        completa_obiettivo(scene, corrente);
    }
}
