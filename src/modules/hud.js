import { LATO_SINISTRA, RITRATTI } from "../utils/dialoghi.js";
import { TASTO_CONTINUA, TASTO_DESTRA, TASTO_SINISTRA, TASTO_SALTO, TASTO_OCCHIALI, TASTO_FRECCIA_DESTRA } from "../utils/tasti.js";

const ANNERIMENTO_BORDO = "./resources/Hud/BordoAnnerito.png";

export const LARGHEZZA_SCHERMO = 1280;
export const ALTEZZA_SCHERMO = 720;
export const HUD_Z_INDEX = 100;

const BOX_MARGINE = 24;
const BOX_ALTEZZA = 200;
const RITRATTO_LATO = 200;
const SPAZIO_RITRATTO_TESTO = 10;
const BOX_TESTO_LARGHEZZA = LARGHEZZA_SCHERMO - BOX_MARGINE * 2 - RITRATTO_LATO - SPAZIO_RITRATTO_TESTO;

const COLORE_SFONDO_TESTO = "0x2E7D32";
const COLORE_SFONDO_NOME = "0x4D203E";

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

const COLORE_SFONDO_HINT = "0x808080";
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
const TASTO_COLORE_NORMALE = "0xF3E9DC";
const TASTO_COLORE_FATTO = "0x9BE29B";

const DEFINIZIONE_TASTI = {
    A: { etichetta: "A", codice: TASTO_SINISTRA, larghezza: TASTO_LARGHEZZA },
    D: { etichetta: "D", codice: TASTO_DESTRA, larghezza: TASTO_LARGHEZZA },
    SPAZIO: { etichetta: "SPAZIO", codice: TASTO_SALTO, larghezza: TASTO_SPAZIO_LARGHEZZA },
    DESTRA: { etichetta: "→", codice: TASTO_FRECCIA_DESTRA, larghezza: TASTO_LARGHEZZA },
    G: { etichetta: "G", codice: TASTO_OCCHIALI, larghezza: TASTO_LARGHEZZA }
};

const PIVOT_ALTO_SINISTRA = 0;
const PIVOT_CENTRO = 0.5;
const PIVOT_BASSO_DESTRA = 1;

let img_annerimento_bordo;
let img_ritratti = {};
let img_sfondo_testo;
let img_sfondo_nome;
let img_sfondo_hint;
let layer_hud;
let elementi_hud = [];

let box = null;
let dialogo = null;
let hint = null;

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
    img_sfondo_testo = PP.assets.image.load_color(scene, COLORE_SFONDO_TESTO, BOX_TESTO_LARGHEZZA, BOX_ALTEZZA);
    img_sfondo_nome = PP.assets.image.load_color(scene, COLORE_SFONDO_NOME, RITRATTO_LATO, NOME_ALTEZZA);
    img_sfondo_hint = PP.assets.image.load_color(scene, COLORE_SFONDO_HINT, HINT_LARGHEZZA, HINT_ALTEZZA);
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

export function visualizza_HUD(scene) {
    crea_layer_HUD(scene);
    crea_box_dialogo(scene);
    crea_hint(scene);
}

export function aggiorna_HUD(scene) {
    aggiorna_hint(scene);
    aggiorna_dialogo(scene);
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

// va chiamata per ultima nell'update: lo spazio che chiude il dialogo non deve far saltare nello stesso frame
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

    tasto.cappuccio = PP.shapes.rectangle_add(scene, 0, 0, tasto.larghezza, TASTO_ALTEZZA, TASTO_COLORE_NORMALE, 1);
    tasto.cappuccio_fatto = PP.shapes.rectangle_add(scene, 0, 0, tasto.larghezza, TASTO_ALTEZZA, TASTO_COLORE_FATTO, 1);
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
