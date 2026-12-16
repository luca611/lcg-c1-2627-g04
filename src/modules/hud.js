import { LATO_SINISTRA, RITRATTI } from "../utils/dialoghi.js";
import { TASTO_CONTINUA, TASTO_DESTRA, TASTO_SINISTRA, TASTO_SALTO, TASTO_OCCHIALI, TASTO_FRECCIA_DESTRA, TASTO_PROVA_CONSAPEVOLEZZA_SU, TASTO_PROVA_CONSAPEVOLEZZA_GIU, TASTO_PROVA_VITA_SU } from "../utils/tasti.js";

const ANNERIMENTO_BORDO = "./resources/Hud/BordoAnnerito.png";

const IMMAGINE_SFONDO_TESTO = "./resources/Hud/dialoghi/sfondo_testo.png";
const IMMAGINE_SFONDO_NOME = "./resources/Hud/dialoghi/sfondo_nome.png";
const IMMAGINE_SFONDO_HINT = "./resources/Hud/dialoghi/sfondo_hint.png";
const IMMAGINE_TASTO_NORMALE = "./resources/Hud/dialoghi/tasto_normale.png";
const IMMAGINE_TASTO_FATTO = "./resources/Hud/dialoghi/tasto_fatto.png";
const IMMAGINE_TASTO_SPAZIO_NORMALE = "./resources/Hud/dialoghi/tasto_spazio_normale.png";
const IMMAGINE_TASTO_SPAZIO_FATTO = "./resources/Hud/dialoghi/tasto_spazio_fatto.png";

const IMMAGINE_LOGO_MENU = "./resources/Hud/menu/logo.png";
const IMMAGINE_PULSANTE_GIOCA = "./resources/Hud/menu/pulsante_gioca.png";
const IMMAGINE_PULSANTE_STORIA = "./resources/Hud/menu/pulsante_storia.png";
const IMMAGINE_PULSANTE_CREDITS = "./resources/Hud/menu/pulsante_credits.png";
const IMMAGINE_PULSANTE_INDIETRO = "./resources/Hud/menu/pulsante_indietro.png";
const IMMAGINE_PULSANTE_PRECEDENTE = "./resources/Hud/menu/pulsante_pagina_precedente.png";
const IMMAGINE_PULSANTE_SUCCESSIVA = "./resources/Hud/menu/pulsante_pagina_successiva.png";

export const LARGHEZZA_SCHERMO = 1280;
export const ALTEZZA_SCHERMO = 720;
export const HUD_Z_INDEX = 100;
const BORDO_Z_INDEX = HUD_Z_INDEX - 1;

const BOX_MARGINE = 24;
const BOX_ALTEZZA = 200;
const RITRATTO_LATO = 200;
const SPAZIO_RITRATTO_TESTO = 10;
const BOX_TESTO_LARGHEZZA = LARGHEZZA_SCHERMO - BOX_MARGINE * 2 - RITRATTO_LATO - SPAZIO_RITRATTO_TESTO;

const FONT = "Arial";
const TESTO_DIMENSIONE = 26;
const TESTO_COLORE = "0xFFFFFF";
const TESTO_PADDING = 28;

const NOME_ALTEZZA = 40;
const NOME_DIMENSIONE = 24;
const NOME_COLORE = "0xFFFFFF";

const INDICATORE_DIMENSIONE = 18;
const INDICATORE_COLORE = "0x3B1F33";
const INDICATORE_SFONDO = "0xF3E9DC";
const INDICATORE_MARGINE = 14;
const INDICATORE_TESTO = " Premi SPAZIO per continuare ";
const INDICATORE_PERIODO_LAMPEGGIO = 30;

const HINT_LARGHEZZA = 520;
const HINT_ALTEZZA = 140;
const HINT_PADDING = 16;
const HINT_SUGGERIMENTO_DIMENSIONE = 22;
const HINT_SUGGERIMENTO_COLORE = "0xFFFFFF";

const TASTO_LARGHEZZA = 70;
const TASTO_ALTEZZA = 70;
const TASTO_SPAZIO_LARGHEZZA = 260;
const TASTI_DISTANZA = 24;
const TASTO_ETICHETTA_DIMENSIONE = 30;
const TASTO_ETICHETTA_COLORE = "0x3B1F33";

const DEFINIZIONE_TASTI = {
    A: { etichetta: "A", codice: TASTO_SINISTRA, larghezza: TASTO_LARGHEZZA, immagine_normale: IMMAGINE_TASTO_NORMALE, immagine_fatto: IMMAGINE_TASTO_FATTO },
    D: { etichetta: "D", codice: TASTO_DESTRA, larghezza: TASTO_LARGHEZZA, immagine_normale: IMMAGINE_TASTO_NORMALE, immagine_fatto: IMMAGINE_TASTO_FATTO },
    SPAZIO: { etichetta: "SPAZIO", codice: TASTO_SALTO, larghezza: TASTO_SPAZIO_LARGHEZZA, immagine_normale: IMMAGINE_TASTO_SPAZIO_NORMALE, immagine_fatto: IMMAGINE_TASTO_SPAZIO_FATTO },
    DESTRA: { etichetta: "→", codice: TASTO_FRECCIA_DESTRA, larghezza: TASTO_LARGHEZZA, immagine_normale: IMMAGINE_TASTO_NORMALE, immagine_fatto: IMMAGINE_TASTO_FATTO },
    G: { etichetta: "G", codice: TASTO_OCCHIALI, larghezza: TASTO_LARGHEZZA, immagine_normale: IMMAGINE_TASTO_NORMALE, immagine_fatto: IMMAGINE_TASTO_FATTO }
};

const OBIETTIVO_MARGINE = 20;
const OBIETTIVO_DIMENSIONE = 24;
const OBIETTIVO_COLORE = "0x3B1F33";
const OBIETTIVO_SFONDO = "0xF3E9DC";
const OBIETTIVO_PREFISSO = " Obiettivo: ";
const OBIETTIVO_SUFFISSO = " ";

const SCENA_HOME = "schermata_home";
const SCENA_GIOCO = "tutorial";
const SCENA_STORIA = "storia";
const SCENA_CREDITS = "credits";
const SCENA_GAME_OVER = "game_over";

const MENU_MARGINE_DESTRO = 80;
const MENU_X = LARGHEZZA_SCHERMO - MENU_MARGINE_DESTRO;
const MENU_LOGO_Y = 60;
const MENU_LOGO_ALTEZZA = 200;
const MENU_PRIMO_PULSANTE_Y = MENU_LOGO_Y + MENU_LOGO_ALTEZZA + 50;
const MENU_PULSANTE_ALTEZZA = 80;
const MENU_SPAZIO_PULSANTI = 30;

const INDIETRO_MARGINE = 20;
const INDIETRO_LATO = 50;
const INDIETRO_TESTO = "Esc";
const INDIETRO_TESTO_DIMENSIONE = 32;
const INDIETRO_TESTO_COLORE = "0xFFFFFF";
const INDIETRO_TESTO_SPAZIO = 20;

const NAVIGAZIONE_MARGINE = 20;

const VARIABILE_CONSAPEVOLEZZA = "consapevolezza";
const VARIABILE_VITE = "vite";
const CONSAPEVOLEZZA_MINIMA = 0;
const CONSAPEVOLEZZA_MASSIMA = 5;
const VITE_MASSIME = 3;

const STATO_MARGINE = 20;
const STATO_SPAZIO = 10;
const CONSAPEVOLEZZA_LATO = 70;
const VITA_LATO = 40;
const OGGETTO_LARGHEZZA = 50;
const OGGETTO_ALTEZZA = 90;

const SPRITESHEET_CONSAPEVOLEZZA = "./resources/Hud/stato/consapevolezza.png"; 
const SPRITESHEET_VITE = "./resources/Hud/stato/vite.png"; 
const IMMAGINE_PAUSA = "./resources/Hud/stato/pausa.png";
const IMMAGINE_COMANDI = "./resources/Hud/stato/comandi.png"; 

const FRAME_VITA_ATTIVA = 0;
const FRAME_VITA_PERSA = 1;
const FRAME_RATE_STATO = 1;
const ANIM_CONSAPEVOLEZZA = "hud_consapevolezza_";
const ANIM_VITA_ATTIVA = "hud_vita_attiva";
const ANIM_VITA_PERSA = "hud_vita_persa";

const PIVOT_ALTO_SINISTRA = 0;
const PIVOT_CENTRO = 0.5;
const PIVOT_BASSO_DESTRA = 1;

let img_annerimento_bordo;
let img_ritratti = {};
let img_sfondo_testo;
let img_sfondo_nome;
let img_sfondo_hint;
let img_tasti = {};
let img_logo_menu;
let img_pulsante_gioca;
let img_pulsante_storia;
let img_pulsante_credits;
let img_pulsante_indietro;
let img_pulsante_precedente;
let img_pulsante_successiva;
let pulsante_precedente;
let layer_hud;
let elementi_hud = [];

let spritesheet_consapevolezza;
let spritesheet_vite;
let img_pausa;
let img_comandi;
let indicatori = null;

let box = null;
let dialogo = null;
let hint = null;
let testo_obiettivo = null;

export function rendi_fisso(oggetto) {
    oggetto.tile_geometry.scroll_factor_x = 0;
    oggetto.tile_geometry.scroll_factor_y = 0;
}

export function inizializza_HUD(scene) {
    img_annerimento_bordo = PP.assets.image.load(scene, ANNERIMENTO_BORDO);

    img_ritratti = {};
    for (const nome in RITRATTI) {
        img_ritratti[nome] = PP.assets.image.load(scene, RITRATTI[nome]);
    }
    img_sfondo_testo = PP.assets.image.load(scene, IMMAGINE_SFONDO_TESTO);
    img_sfondo_nome = PP.assets.image.load(scene, IMMAGINE_SFONDO_NOME);
    img_sfondo_hint = PP.assets.image.load(scene, IMMAGINE_SFONDO_HINT);

    img_tasti = {};
    for (const id in DEFINIZIONE_TASTI) {
        img_tasti[id] = {
            normale: PP.assets.image.load(scene, DEFINIZIONE_TASTI[id].immagine_normale),
            fatto: PP.assets.image.load(scene, DEFINIZIONE_TASTI[id].immagine_fatto)
        };
    }

    spritesheet_consapevolezza = PP.assets.sprite.load_spritesheet(scene, SPRITESHEET_CONSAPEVOLEZZA, CONSAPEVOLEZZA_LATO, CONSAPEVOLEZZA_LATO);
    spritesheet_vite = PP.assets.sprite.load_spritesheet(scene, SPRITESHEET_VITE, VITA_LATO, VITA_LATO);
    img_pausa = PP.assets.image.load(scene, IMMAGINE_PAUSA);
    img_comandi = PP.assets.image.load(scene, IMMAGINE_COMANDI);
}

export function crea_layer_HUD(scene) {
    elementi_hud = [];
    layer_hud = PP.layers.create(scene);
    PP.layers.set_z_index(layer_hud, HUD_Z_INDEX);
}

export function aggiungi_a_HUD(elemento) {
    rendi_fisso(elemento);
    PP.layers.add_to_layer(layer_hud, elemento);
    elementi_hud.push(elemento);
}

function crea_bordo(scene) {
    const layer_bordo = PP.layers.create(scene);
    PP.layers.set_z_index(layer_bordo, BORDO_Z_INDEX);

    const bordo = PP.assets.image.add(scene, img_annerimento_bordo, 0, 0, PIVOT_ALTO_SINISTRA, PIVOT_ALTO_SINISTRA);
    rendi_fisso(bordo);
    PP.layers.add_to_layer(layer_bordo, bordo);
}

export function visualizza_HUD(scene) {
    crea_bordo(scene);
    crea_layer_HUD(scene);
    crea_box_dialogo(scene);
    crea_hint(scene);
    crea_obiettivo(scene);

    if (PP.game_state.get_variable(VARIABILE_VITE) === undefined) reimposta_progressi();
    crea_indicatori(scene);
}

export function aggiorna_HUD(scene) {
    aggiorna_hint(scene);
    aggiorna_dialogo(scene);
    aggiorna_tasti_prova(scene);
    aggiorna_indicatori();
}

function crea_box_dialogo(scene) {
    dialogo = null;
    box = { ritratti: {} };

    for (const nome in img_ritratti) {
        box.ritratti[nome] = PP.assets.image.add(scene, img_ritratti[nome], 0, 0, PIVOT_ALTO_SINISTRA, PIVOT_ALTO_SINISTRA);
        aggiungi_a_HUD(box.ritratti[nome]);
    }

    box.sfondo_testo = PP.assets.image.add(scene, img_sfondo_testo, 0, 0, PIVOT_ALTO_SINISTRA, PIVOT_ALTO_SINISTRA);
    box.sfondo_nome = PP.assets.image.add(scene, img_sfondo_nome, 0, 0, PIVOT_ALTO_SINISTRA, PIVOT_ALTO_SINISTRA);
    box.nome = PP.shapes.text_styled_add(scene, 0, 0, "", NOME_DIMENSIONE, FONT, "bold", NOME_COLORE, null, PIVOT_CENTRO, PIVOT_CENTRO);
    box.testo = PP.shapes.text_styled_add(scene, 0, 0, "", TESTO_DIMENSIONE, FONT, "normal", TESTO_COLORE, null, PIVOT_ALTO_SINISTRA, PIVOT_ALTO_SINISTRA);
    box.indicatore = PP.shapes.text_styled_add(scene, 0, 0, INDICATORE_TESTO, INDICATORE_DIMENSIONE, FONT, "bold", INDICATORE_COLORE, INDICATORE_SFONDO, PIVOT_BASSO_DESTRA, PIVOT_BASSO_DESTRA);

    box.parti_fisse = [box.sfondo_testo, box.sfondo_nome, box.nome, box.testo, box.indicatore];
    for (const parte of box.parti_fisse) {
        aggiungi_a_HUD(parte);
    }
    nascondi_box_dialogo();
}

function nascondi_box_dialogo() {
    for (const parte of box.parti_fisse) {
        parte.visibility.hidden = true;
    }
    for (const nome in box.ritratti) {
        box.ritratti[nome].visibility.hidden = true;
    }
}

function posiziona_box_dialogo(lato, ritratto) {
    const y = ALTEZZA_SCHERMO - BOX_MARGINE - BOX_ALTEZZA;

    let ritratto_x = BOX_MARGINE;
    let testo_x = BOX_MARGINE + RITRATTO_LATO + SPAZIO_RITRATTO_TESTO;
    if (lato !== LATO_SINISTRA) {
        testo_x = BOX_MARGINE;
        ritratto_x = BOX_MARGINE + BOX_TESTO_LARGHEZZA + SPAZIO_RITRATTO_TESTO;
    }

    ritratto.geometry.x = ritratto_x;
    ritratto.geometry.y = y;

    box.sfondo_testo.geometry.x = testo_x;
    box.sfondo_testo.geometry.y = y;

    box.sfondo_nome.geometry.x = ritratto_x;
    box.sfondo_nome.geometry.y = y - NOME_ALTEZZA;

    box.nome.geometry.x = ritratto_x + RITRATTO_LATO / 2;
    box.nome.geometry.y = y - NOME_ALTEZZA / 2;

    box.testo.geometry.x = testo_x + TESTO_PADDING;
    box.testo.geometry.y = y + TESTO_PADDING;

    box.indicatore.geometry.x = testo_x + BOX_TESTO_LARGHEZZA - INDICATORE_MARGINE;
    box.indicatore.geometry.y = y + BOX_ALTEZZA - INDICATORE_MARGINE;
}

// lato = 0 per sinistra, 1 per destra
export function mostra_dialogo(scene, lato, nome, contenuto, al_termine = null) {
    PP.debug.assert(box !== null, "Hud: chiamare visualizza_HUD(scene) in create prima di mostra_dialogo.");
    PP.debug.assert(box.ritratti[nome] !== undefined, "Hud: nessun ritratto per '" + nome + "', aggiungerlo a RITRATTI.");

    dialogo = { al_termine: al_termine, appena_aperto: true };

    const ritratto = box.ritratti[nome];
    posiziona_box_dialogo(lato, ritratto);

    PP.shapes.text_change(box.nome, nome);
    PP.shapes.text_change(box.testo, contenuto);

    for (const parte of box.parti_fisse) {
        parte.visibility.hidden = false;
    }
    ritratto.visibility.hidden = false;
}

export function dialogo_attivo() {
    return dialogo !== null;
}

function chiudi_dialogo(scene) {
    const al_termine = dialogo.al_termine;
    dialogo = null;
    nascondi_box_dialogo();
    if (al_termine) al_termine(scene);
}

export function aggiorna_dialogo(scene) {
    if (dialogo === null) return;

    if (dialogo.appena_aperto) {
        dialogo.appena_aperto = false;
        return;
    }

    const acceso = Math.floor(PP.game.time_frame_nr() / INDICATORE_PERIODO_LAMPEGGIO) % 2 === 0;
    box.indicatore.visibility.hidden = !acceso;

    if (PP.interactive.kb.is_key_just_down(scene, TASTO_CONTINUA)) {
        chiudi_dialogo(scene);
    }
}

function crea_tasto(scene, id) {
    const definizione = DEFINIZIONE_TASTI[id];

    const tasto = { codice: definizione.codice, larghezza: definizione.larghezza, usato: false };

    tasto.cappuccio = PP.assets.image.add(scene, img_tasti[id].normale, 0, 0, PIVOT_CENTRO, PIVOT_CENTRO);
    tasto.cappuccio_fatto = PP.assets.image.add(scene, img_tasti[id].fatto, 0, 0, PIVOT_CENTRO, PIVOT_CENTRO);
    tasto.etichetta = PP.shapes.text_styled_add(scene, 0, 0, definizione.etichetta, TASTO_ETICHETTA_DIMENSIONE, FONT, "bold", TASTO_ETICHETTA_COLORE, null, PIVOT_CENTRO, PIVOT_CENTRO);

    tasto.parti = [tasto.cappuccio, tasto.cappuccio_fatto, tasto.etichetta];
    for (const parte of tasto.parti) {
        aggiungi_a_HUD(parte);
    }
    return tasto;
}

function crea_hint(scene) {
    const x = (LARGHEZZA_SCHERMO - HINT_LARGHEZZA) / 2;
    const y = ALTEZZA_SCHERMO - BOX_MARGINE - HINT_ALTEZZA;

    hint = { attivo: false, tasti: {}, tasti_attivi: [], y_tasti: y + HINT_ALTEZZA - HINT_PADDING - TASTO_ALTEZZA / 2 };

    hint.sfondo = PP.assets.image.add(scene, img_sfondo_hint, x, y, PIVOT_ALTO_SINISTRA, PIVOT_ALTO_SINISTRA);
    aggiungi_a_HUD(hint.sfondo);

    hint.suggerimento = PP.shapes.text_styled_add(scene, LARGHEZZA_SCHERMO / 2, y + HINT_PADDING, "", HINT_SUGGERIMENTO_DIMENSIONE, FONT, "bold", HINT_SUGGERIMENTO_COLORE, null, PIVOT_CENTRO, PIVOT_ALTO_SINISTRA);
    aggiungi_a_HUD(hint.suggerimento);

    for (const id in DEFINIZIONE_TASTI) {
        hint.tasti[id] = crea_tasto(scene, id);
    }
    nascondi_parti_hint();
}

function nascondi_parti_hint() {
    hint.sfondo.visibility.hidden = true;
    hint.suggerimento.visibility.hidden = true;
    for (const id in hint.tasti) {
        for (const parte of hint.tasti[id].parti) {
            parte.visibility.hidden = true;
        }
    }
}

export function mostra_hint(suggerimento, ids_tasti) {
    PP.shapes.text_change(hint.suggerimento, suggerimento);

    hint.tasti_attivi = [];
    let larghezza_totale = TASTI_DISTANZA * (ids_tasti.length - 1);
    for (const id of ids_tasti) {
        hint.tasti_attivi.push(hint.tasti[id]);
        larghezza_totale = larghezza_totale + hint.tasti[id].larghezza;
    }

    let x = LARGHEZZA_SCHERMO / 2 - larghezza_totale / 2;
    for (const tasto of hint.tasti_attivi) {
        tasto.usato = false;
        for (const parte of tasto.parti) {
            parte.geometry.x = x + tasto.larghezza / 2;
            parte.geometry.y = hint.y_tasti;
        }
        x = x + tasto.larghezza + TASTI_DISTANZA;
    }

    hint.attivo = ids_tasti.length > 0;
}

export function nascondi_hint() {
    hint.attivo = false;
    hint.tasti_attivi = [];
}

export function hint_completato() {
    for (const tasto of hint.tasti_attivi) {
        if (tasto.codice === TASTO_OCCHIALI && PP.game_state.get_variable("G_Premuto")) return true;
        if (!tasto.usato) return false;
    }
    return true;
}

function aggiorna_hint(scene) {
    nascondi_parti_hint();
    if (!hint.attivo || dialogo !== null) return;

    hint.sfondo.visibility.hidden = false;
    hint.suggerimento.visibility.hidden = false;

    for (const tasto of hint.tasti_attivi) {
        if (PP.interactive.kb.is_key_down(scene, tasto.codice)) tasto.usato = true;

        tasto.cappuccio.visibility.hidden = tasto.usato;
        tasto.cappuccio_fatto.visibility.hidden = !tasto.usato;
        tasto.etichetta.visibility.hidden = false;
    }
}


// ===================== OBIETTIVO =====================

function crea_obiettivo(scene) {
    testo_obiettivo = PP.shapes.text_styled_add(scene, LARGHEZZA_SCHERMO - OBIETTIVO_MARGINE, OBIETTIVO_MARGINE, "", OBIETTIVO_DIMENSIONE, FONT, "bold", OBIETTIVO_COLORE, OBIETTIVO_SFONDO, PIVOT_BASSO_DESTRA, PIVOT_ALTO_SINISTRA);
    aggiungi_a_HUD(testo_obiettivo);
    testo_obiettivo.visibility.hidden = true;
}

export function mostra_obiettivo(testo) {
    PP.shapes.text_change(testo_obiettivo, OBIETTIVO_PREFISSO + testo + OBIETTIVO_SUFFISSO);
    testo_obiettivo.visibility.hidden = false;
}

export function nascondi_obiettivo() {
    testo_obiettivo.visibility.hidden = true;
}


// ===================== CONSAPEVOLEZZA E VITE =====================

export function reimposta_progressi() {
    PP.game_state.set_variable(VARIABILE_CONSAPEVOLEZZA, CONSAPEVOLEZZA_MINIMA);
    PP.game_state.set_variable(VARIABILE_VITE, VITE_MASSIME);
}

export function aumenta_consapevolezza() {
    const livello = PP.game_state.get_variable(VARIABILE_CONSAPEVOLEZZA);
    if (livello < CONSAPEVOLEZZA_MASSIMA) {
        PP.game_state.set_variable(VARIABILE_CONSAPEVOLEZZA, livello + 1);
    }
}

export function diminuisci_consapevolezza() {
    const livello = PP.game_state.get_variable(VARIABILE_CONSAPEVOLEZZA);
    if (livello > CONSAPEVOLEZZA_MINIMA) {
        PP.game_state.set_variable(VARIABILE_CONSAPEVOLEZZA, livello - 1);
    }
}

export function perdi_vita() {
    const vite = PP.game_state.get_variable(VARIABILE_VITE);
    if (vite > 0) {
        PP.game_state.set_variable(VARIABILE_VITE, vite - 1);
    }
    if (vite === 1) {
        PP.scenes.start(SCENA_GAME_OVER);
    }
}

export function aggiungi_vita() {
    const vite = PP.game_state.get_variable(VARIABILE_VITE);
    if (vite < VITE_MASSIME) {
        PP.game_state.set_variable(VARIABILE_VITE, vite + 1);
    }
}

export function ripristina_vite() {
    PP.game_state.set_variable(VARIABILE_VITE, VITE_MASSIME);
}

function aggiungi_animazione_frame(scene, sprite, nome, frame) {
    if (scene.anims.exists(nome)) {
        sprite.list_of_animations.push(nome);
    } else {
        PP.assets.sprite.animation_add_list(sprite, nome, [frame], FRAME_RATE_STATO, 0);
    }
}

function crea_indicatori(scene) {
    const consapevolezza_x = STATO_MARGINE;
    const consapevolezza_y = STATO_MARGINE;
    const vite_x = consapevolezza_x + CONSAPEVOLEZZA_LATO + STATO_SPAZIO;
    const vite_y = consapevolezza_y + (CONSAPEVOLEZZA_LATO - VITA_LATO) / 2;
    const oggetti_y = consapevolezza_y + CONSAPEVOLEZZA_LATO + STATO_SPAZIO;

    indicatori = { consapevolezza_mostrata: -1, vite_mostrate: -1, vite: [] };

    indicatori.consapevolezza = PP.assets.sprite.add(scene, spritesheet_consapevolezza, consapevolezza_x, consapevolezza_y, PIVOT_ALTO_SINISTRA, PIVOT_ALTO_SINISTRA);
    for (let livello = CONSAPEVOLEZZA_MINIMA; livello <= CONSAPEVOLEZZA_MASSIMA; livello++) {
        aggiungi_animazione_frame(scene, indicatori.consapevolezza, ANIM_CONSAPEVOLEZZA + livello, livello);
    }
    aggiungi_a_HUD(indicatori.consapevolezza);

    for (let i = 0; i < VITE_MASSIME; i++) {
        const x = vite_x + i * (VITA_LATO + STATO_SPAZIO);
        const vita = PP.assets.sprite.add(scene, spritesheet_vite, x, vite_y, PIVOT_ALTO_SINISTRA, PIVOT_ALTO_SINISTRA);
        aggiungi_animazione_frame(scene, vita, ANIM_VITA_ATTIVA, FRAME_VITA_ATTIVA);
        aggiungi_animazione_frame(scene, vita, ANIM_VITA_PERSA, FRAME_VITA_PERSA);
        aggiungi_a_HUD(vita);
        indicatori.vite.push(vita);
    }

    const pausa_x = STATO_MARGINE;
    const comandi_x = STATO_MARGINE + OGGETTO_LARGHEZZA + STATO_SPAZIO;
    const pausa = PP.assets.image.add(scene, img_pausa, pausa_x, oggetti_y, PIVOT_ALTO_SINISTRA, PIVOT_ALTO_SINISTRA);
    const comandi = PP.assets.image.add(scene, img_comandi, comandi_x, oggetti_y, PIVOT_ALTO_SINISTRA, PIVOT_ALTO_SINISTRA);
    aggiungi_a_HUD(pausa);
    aggiungi_a_HUD(comandi);
}

function aggiorna_indicatori() {
    const livello = PP.game_state.get_variable(VARIABILE_CONSAPEVOLEZZA);
    if (livello !== indicatori.consapevolezza_mostrata) {
        PP.assets.sprite.animation_play(indicatori.consapevolezza, ANIM_CONSAPEVOLEZZA + livello);
        indicatori.consapevolezza_mostrata = livello;
    }

    const vite = PP.game_state.get_variable(VARIABILE_VITE);
    if (vite !== indicatori.vite_mostrate) {
        for (let i = 0; i < VITE_MASSIME; i++) {
            let animazione = ANIM_VITA_PERSA;
            if (i < vite) animazione = ANIM_VITA_ATTIVA;
            PP.assets.sprite.animation_play(indicatori.vite[i], animazione);
        }
        indicatori.vite_mostrate = vite;
    }
}

// DA TOGLIERE NEL GIOCO DEFINITIV
function aggiorna_tasti_prova(scene) {
    if (PP.interactive.kb.is_key_just_down(scene, TASTO_PROVA_CONSAPEVOLEZZA_SU)) aumenta_consapevolezza();
    if (PP.interactive.kb.is_key_just_down(scene, TASTO_PROVA_CONSAPEVOLEZZA_GIU)) diminuisci_consapevolezza();
    if (PP.interactive.kb.is_key_just_down(scene, TASTO_PROVA_VITA_SU)) aggiungi_vita();
}


// ===================== INTERFACCIA MENU HOME =====================

export function carica_menu(scene) {
    img_logo_menu = PP.assets.image.load(scene, IMMAGINE_LOGO_MENU);
    img_pulsante_gioca = PP.assets.image.load(scene, IMMAGINE_PULSANTE_GIOCA);
    img_pulsante_storia = PP.assets.image.load(scene, IMMAGINE_PULSANTE_STORIA);
    img_pulsante_credits = PP.assets.image.load(scene, IMMAGINE_PULSANTE_CREDITS);
}

export function crea_menu(scene) {
    crea_layer_HUD(scene);

    const logo = PP.assets.image.add(scene, img_logo_menu, MENU_X, MENU_LOGO_Y, PIVOT_BASSO_DESTRA, PIVOT_ALTO_SINISTRA);
    aggiungi_a_HUD(logo);

    crea_pulsante_menu(scene, img_pulsante_gioca, 0, avvia_gioco);
    crea_pulsante_menu(scene, img_pulsante_storia, 1, avvia_storia);
    crea_pulsante_menu(scene, img_pulsante_credits, 2, avvia_credits);
}

function crea_pulsante_menu(scene, immagine, posizione, azione) {
    const y = MENU_PRIMO_PULSANTE_Y + posizione * (MENU_PULSANTE_ALTEZZA + MENU_SPAZIO_PULSANTI);
    const pulsante = PP.assets.image.add(scene, immagine, MENU_X, y, PIVOT_BASSO_DESTRA, PIVOT_ALTO_SINISTRA);
    aggiungi_a_HUD(pulsante);
    PP.interactive.mouse.add(pulsante, "pointerdown", azione);
}

export function avvia_gioco(scene) {
    reimposta_progressi();
    PP.scenes.start(SCENA_GIOCO);
}

function avvia_storia(scene) {
    PP.scenes.start(SCENA_STORIA);
}

function avvia_credits(scene) {
    PP.scenes.start(SCENA_CREDITS);
}

export function carica_pulsante_indietro(scene) {
    img_pulsante_indietro = PP.assets.image.load(scene, IMMAGINE_PULSANTE_INDIETRO);
}

export function crea_pulsante_indietro(scene) {
    crea_layer_HUD(scene);

    const pulsante = PP.assets.image.add(scene, img_pulsante_indietro, INDIETRO_MARGINE, INDIETRO_MARGINE, PIVOT_ALTO_SINISTRA, PIVOT_ALTO_SINISTRA);
    aggiungi_a_HUD(pulsante);
    PP.interactive.mouse.add(pulsante, "pointerdown", torna_alla_home);

    const testo_x = INDIETRO_MARGINE + INDIETRO_LATO + INDIETRO_TESTO_SPAZIO;
    const testo_y = INDIETRO_MARGINE + INDIETRO_LATO / 2;
    const testo = PP.shapes.text_styled_add(scene, testo_x, testo_y, INDIETRO_TESTO, INDIETRO_TESTO_DIMENSIONE, FONT, "bold", INDIETRO_TESTO_COLORE, null, PIVOT_ALTO_SINISTRA, PIVOT_CENTRO);
    aggiungi_a_HUD(testo);
}

export function torna_alla_home(scene) {
    PP.scenes.start(SCENA_HOME);
}


export function carica_navigazione(scene) {
    img_pulsante_precedente = PP.assets.image.load(scene, IMMAGINE_PULSANTE_PRECEDENTE);
    img_pulsante_successiva = PP.assets.image.load(scene, IMMAGINE_PULSANTE_SUCCESSIVA);
}

export function crea_navigazione(scene, azione_precedente, azione_successiva) {
    const x_sinistra = NAVIGAZIONE_MARGINE;
    const x_destra = LARGHEZZA_SCHERMO - NAVIGAZIONE_MARGINE;
    const y = ALTEZZA_SCHERMO - NAVIGAZIONE_MARGINE;

    pulsante_precedente = PP.assets.image.add(scene, img_pulsante_precedente, x_sinistra, y, PIVOT_ALTO_SINISTRA, PIVOT_BASSO_DESTRA);
    aggiungi_a_HUD(pulsante_precedente);
    PP.interactive.mouse.add(pulsante_precedente, "pointerdown", azione_precedente);

    const pulsante_successiva = PP.assets.image.add(scene, img_pulsante_successiva, x_destra, y, PIVOT_BASSO_DESTRA, PIVOT_BASSO_DESTRA);
    aggiungi_a_HUD(pulsante_successiva);
    PP.interactive.mouse.add(pulsante_successiva, "pointerdown", azione_successiva);
}

export function mostra_pulsante_precedente(visibile) {
    pulsante_precedente.visibility.hidden = !visibile;
}
