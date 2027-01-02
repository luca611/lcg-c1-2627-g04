import { LATO_SINISTRA, NOME_GOODY, RITRATTI, RITRATTI_BN } from "../utils/dialoghi.js";
import { TASTO_CONTINUA, TASTO_DESTRA, TASTO_SINISTRA, TASTO_SALTO, TASTO_OCCHIALI, TASTO_FRECCIA_DESTRA, TASTO_PROVA_CONSAPEVOLEZZA_SU, TASTO_PROVA_CONSAPEVOLEZZA_GIU, TASTO_PROVA_VITA_SU, TASTO_PROVA_ILLUMINATA } from "../utils/tasti.js";

const ANNERIMENTO_BORDO = "./resources/Hud/BordoAnnerito.png";

const IMMAGINE_SFONDO_TESTO = "./resources/Hud/dialoghi/sfondo_testo.png";
const IMMAGINE_SFONDO_TESTO_BN = "./resources/Hud/dialoghi/sfondo_testo_bn.png";
const IMMAGINE_SFONDO_NOME = "./resources/Hud/dialoghi/sfondo_nome.png";
const IMMAGINE_SFONDO_NOME_BN = "./resources/Hud/dialoghi/sfondo_nome_bn.png";
const IMMAGINE_SFONDO_HINT = "./resources/Hud/dialoghi/sfondo_hint.png";

const IMMAGINE_TASTO_A = "./resources/Hud/pulsanti/tasto_a.png";
const IMMAGINE_TASTO_A_OK = "./resources/Hud/pulsanti/tasto_a_ok.png";
const IMMAGINE_TASTO_D = "./resources/Hud/pulsanti/tasto_d.png";
const IMMAGINE_TASTO_D_OK = "./resources/Hud/pulsanti/tasto_d_ok.png";
const IMMAGINE_TASTO_SPAZIO = "./resources/Hud/pulsanti/tasto_spazio.png";
const IMMAGINE_TASTO_SPAZIO_OK = "./resources/Hud/pulsanti/tasto_spazio_premuto.png";
const IMMAGINE_TASTO_FRECCIA_DESTRA = "./resources/Hud/pulsanti/tasto_fd.png";
const IMMAGINE_TASTO_FRECCIA_DESTRA_OK = "./resources/Hud/pulsanti/tasto_fd.png";
const IMMAGINE_TASTO_G = "./resources/Hud/pulsanti/tasto_g.png";
const IMMAGINE_TASTO_G_OK = "./resources/Hud/pulsanti/tasto_g_ok.png";

const IMMAGINE_LOGO_MENU = "./resources/Hud/menu/logo.png";
const IMMAGINE_PULSANTE_GIOCA = "./resources/Hud/menu/pulsante_gioca.png";
const IMMAGINE_PULSANTE_GIOCA_OVER = "./resources/Hud/menu/pulsante_gioca_over.png";
const IMMAGINE_PULSANTE_STORIA = "./resources/Hud/menu/pulsante_storia.png";
const IMMAGINE_PULSANTE_STORIA_OVER = "./resources/Hud/menu/pulsante_storia_over.png";
const IMMAGINE_PULSANTE_CREDITS = "./resources/Hud/menu/pulsante_credits.png";
const IMMAGINE_PULSANTE_CREDITS_OVER = "./resources/Hud/menu/pulsante_crediti_over.png";
const IMMAGINE_PULSANTE_INDIETRO = "./resources/Hud/menu/pulsante_indietro.png";
const IMMAGINE_PULSANTE_AVANTI = "./resources/Hud/menu/pulsante_avanti.png";
const IMMAGINE_PULSANTE_AVANTI_COLORI = "./resources/Hud/menu/pulsante_avanti_colori.png";

export const LARGHEZZA_SCHERMO = 1280;
export const ALTEZZA_SCHERMO = 720;
export const HUD_Z_INDEX = 100;
const BORDO_Z_INDEX = HUD_Z_INDEX - 1;

const BOX_MARGINE = 24;
const BOX_ALTEZZA = 200;
const RITRATTO_LATO = 200;
const SPAZIO_RITRATTO_TESTO = 10;
const BOX_TESTO_LARGHEZZA = 1032;
const BOX_LARGHEZZA_TOTALE = RITRATTO_LATO + SPAZIO_RITRATTO_TESTO + BOX_TESTO_LARGHEZZA;
const BOX_X = (LARGHEZZA_SCHERMO - BOX_LARGHEZZA_TOTALE) / 2;

export const FONT = "Alasassy";
const TESTO_DIMENSIONE = 26;
export const TESTO_COLORE = "0x47233D";
const TESTO_COLORE_BN = "0xFFFFFF";
const TESTO_PADDING = 44;

const NOME_ALTEZZA = 40;
const NOME_DIMENSIONE = 24;
const NOME_COLORE = "0xFFFFFF";

const INDICATORE_MARGINE_DESTRO = 60;
const INDICATORE_MARGINE_BASSO = 36;

const HINT_LARGHEZZA = 520;
const HINT_ALTEZZA = 140;
const HINT_PADDING = 16;
const HINT_SUGGERIMENTO_DIMENSIONE = 22;
const HINT_SUGGERIMENTO_COLORE = "0xFFFFFF";

const TASTO_LARGHEZZA = 50;
const TASTO_ALTEZZA = 70;
const TASTO_SPAZIO_LARGHEZZA = 260;
const TASTI_DISTANZA = 24;

// ripetuto: true = l'immagine "ok" si vede solo mentre il tasto e' premuto
const DEFINIZIONE_TASTI = {
    A: { codice: TASTO_SINISTRA, larghezza: TASTO_LARGHEZZA, immagine_normale: IMMAGINE_TASTO_A, immagine_fatto: IMMAGINE_TASTO_A_OK, ripetuto: false },
    D: { codice: TASTO_DESTRA, larghezza: TASTO_LARGHEZZA, immagine_normale: IMMAGINE_TASTO_D, immagine_fatto: IMMAGINE_TASTO_D_OK, ripetuto: false },
    SPAZIO: { codice: TASTO_SALTO, larghezza: TASTO_SPAZIO_LARGHEZZA, immagine_normale: IMMAGINE_TASTO_SPAZIO, immagine_fatto: IMMAGINE_TASTO_SPAZIO_OK, ripetuto: true },
    DESTRA: { codice: TASTO_FRECCIA_DESTRA, larghezza: TASTO_LARGHEZZA, immagine_normale: IMMAGINE_TASTO_FRECCIA_DESTRA, immagine_fatto: IMMAGINE_TASTO_FRECCIA_DESTRA_OK, ripetuto: false, nuova_pressione: true },
    G: { codice: TASTO_OCCHIALI, larghezza: TASTO_LARGHEZZA, immagine_normale: IMMAGINE_TASTO_G, immagine_fatto: IMMAGINE_TASTO_G_OK, ripetuto: false }
};

const SCENA_HOME = "schermata_home";
const SCENA_GIOCO = "tutorial";
const SCENA_STORIA = "storia";
const SCENA_CREDITS = "credits";
const SCENA_GAME_OVER = "game_over";
const SUFFISSO_SCENE_BN = "BN";

const MENU_MARGINE_DESTRO = 80;
const MENU_X = LARGHEZZA_SCHERMO - MENU_MARGINE_DESTRO;
const MENU_LOGO_Y = 60;
const MENU_LOGO_ALTEZZA = 200;
const MENU_PRIMO_PULSANTE_Y = MENU_LOGO_Y + MENU_LOGO_ALTEZZA + 50;
const MENU_PULSANTE_ALTEZZA = 80;
const MENU_SPAZIO_PULSANTI = 30;

const INDIETRO_MARGINE = 20;
const INDIETRO_Y = 16;
const INDIETRO_LATO = 50;
const INDIETRO_TESTO = "Esc";
const INDIETRO_TESTO_DIMENSIONE = 32;
const INDIETRO_TESTO_COLORE = "0xFFFFFF";
const INDIETRO_TESTO_SPAZIO = 20;
export const SCALA_PICCOLA = 0.7;

const NAVIGAZIONE_MARGINE_X = INDIETRO_MARGINE + INDIETRO_LATO * SCALA_PICCOLA / 2;
const NAVIGAZIONE_Y = ALTEZZA_SCHERMO - INDIETRO_Y;
const NAVIGAZIONE_TESTO_DISTANZA = (INDIETRO_LATO / 2 + INDIETRO_TESTO_SPAZIO) * SCALA_PICCOLA;
const NAVIGAZIONE_TESTO_DIMENSIONE = INDIETRO_TESTO_DIMENSIONE * SCALA_PICCOLA;


const VARIABILE_CONSAPEVOLEZZA = "consapevolezza";
const VARIABILE_VITE = "vite";
const VARIABILE_CONSAPEVOLEZZA_ILLUMINATA = "consapevolezza_illuminata";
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
const SPRITESHEET_CONSAPEVOLEZZA_ILLUMINATA = "./resources/Hud/stato/consapevolezza_illuminato.png";
const SPRITESHEET_VITE = "./resources/Hud/stato/vite.png"; 
const IMMAGINE_PAUSA = "./resources/Hud/stato/pausa.png";
const IMMAGINE_COMANDI = "./resources/Hud/stato/comandi.png"; 

const IMMAGINE_OBIETTIVO = "./resources/Hud/dialoghi/obiettivo_pezzi.png";
const OBIETTIVO_PEZZO_LARGHEZZA = 27;
const OBIETTIVO_ALTEZZA = 40;
const OBIETTIVO_CENTRALI_MASSIMI = 24;
const OBIETTIVO_DESTRA_X = LARGHEZZA_SCHERMO - STATO_MARGINE;
const OBIETTIVO_Y = STATO_MARGINE + (CONSAPEVOLEZZA_LATO - VITA_LATO) / 2;
const OBIETTIVO_TESTO_MARGINE = 12;
const OBIETTIVO_OMBRA = 2;
const OBIETTIVO_LARGHEZZA_CARATTERE = 7.6;
const OBIETTIVO_DIMENSIONE = 24;
const OBIETTIVO_COLORE = "0x3B1F33";
const FRAME_OBIETTIVO_SINISTRA = 0;
const FRAME_OBIETTIVO_CENTRO = 1;
const FRAME_OBIETTIVO_DESTRA = 2;
const ANIM_OBIETTIVO = "hud_obiettivo_";

const FRAME_VITA_ATTIVA = 0;
const FRAME_VITA_PERSA = 1;
const FRAME_RATE_STATO = 1;
const ANIM_CONSAPEVOLEZZA = "hud_consapevolezza_";
const ANIM_CONSAPEVOLEZZA_ILLUMINATA = "hud_consapevolezza_illuminata_";
const ANIM_VITA_ATTIVA = "hud_vita_attiva";
const ANIM_VITA_PERSA = "hud_vita_persa";

const PIVOT_ALTO_SINISTRA = 0;
const PIVOT_CENTRO = 0.5;
const PIVOT_BASSO_DESTRA = 1;

let img_annerimento_bordo;
let img_ritratti = {};
let img_sfondo_testo;
let img_sfondo_testo_bn;
let img_sfondo_nome;
let img_sfondo_nome_bn;
let img_sfondo_hint;
let img_tasti = {};
let img_logo_menu;
let img_pulsante_gioca;
let img_pulsante_gioca_over;
let img_pulsante_storia;
let img_pulsante_storia_over;
let img_pulsante_credits;
let img_pulsante_credits_over;
let pulsanti_menu = [];
let img_pulsante_indietro;
let img_pulsante_avanti;
let img_pulsante_avanti_colori;
let pulsante_precedente;
let pulsante_successiva;
let pulsante_successiva_scuro;
let testo_precedente;
let testo_successiva;
let testo_successiva_scuro;
let layer_hud;
let elementi_hud = [];

let spritesheet_consapevolezza;
let spritesheet_consapevolezza_illuminata;
let spritesheet_vite;
let img_pausa;
let img_comandi;
let indicatori = null;

let box = null;
let dialogo = null;
let hint = null;
let spritesheet_obiettivo;
let sfondo_obiettivo = null;
let testo_obiettivo = null;

export function rendi_fisso(oggetto) {
    oggetto.tile_geometry.scroll_factor_x = 0;
    oggetto.tile_geometry.scroll_factor_y = 0;
}

// il tutorial e' in bianco e nero anche se non finisce per BN
export function in_bianco_e_nero() {
    const scena = PP.game.current_main_scene_name;
    return scena === SCENA_GIOCO || scena.endsWith(SUFFISSO_SCENE_BN);
}

export function inizializza_HUD(scene) {
    img_annerimento_bordo = PP.assets.image.load(scene, ANNERIMENTO_BORDO);

    img_ritratti = {};
    let ritratti = RITRATTI;
    if (in_bianco_e_nero()) ritratti = RITRATTI_BN;
    for (const nome in ritratti) {
        img_ritratti[nome] = PP.assets.image.load(scene, ritratti[nome]);
    }
    img_sfondo_testo = PP.assets.image.load(scene, IMMAGINE_SFONDO_TESTO);
    img_sfondo_testo_bn = PP.assets.image.load(scene, IMMAGINE_SFONDO_TESTO_BN);
    img_sfondo_nome = PP.assets.image.load(scene, IMMAGINE_SFONDO_NOME);
    img_sfondo_nome_bn = PP.assets.image.load(scene, IMMAGINE_SFONDO_NOME_BN);
    img_sfondo_hint = PP.assets.image.load(scene, IMMAGINE_SFONDO_HINT);
    img_pulsante_avanti = PP.assets.image.load(scene, IMMAGINE_PULSANTE_AVANTI);
    img_pulsante_avanti_colori = PP.assets.image.load(scene, IMMAGINE_PULSANTE_AVANTI_COLORI);

    img_tasti = {};
    for (const id in DEFINIZIONE_TASTI) {
        img_tasti[id] = {
            normale: PP.assets.image.load(scene, DEFINIZIONE_TASTI[id].immagine_normale),
            fatto: PP.assets.image.load(scene, DEFINIZIONE_TASTI[id].immagine_fatto)
        };
    }

    spritesheet_consapevolezza = PP.assets.sprite.load_spritesheet(scene, SPRITESHEET_CONSAPEVOLEZZA, CONSAPEVOLEZZA_LATO, CONSAPEVOLEZZA_LATO);
    spritesheet_consapevolezza_illuminata = PP.assets.sprite.load_spritesheet(scene, SPRITESHEET_CONSAPEVOLEZZA_ILLUMINATA, CONSAPEVOLEZZA_LATO, CONSAPEVOLEZZA_LATO);
    spritesheet_vite = PP.assets.sprite.load_spritesheet(scene, SPRITESHEET_VITE, VITA_LATO, VITA_LATO);
    img_pausa = PP.assets.image.load(scene, IMMAGINE_PAUSA);
    img_comandi = PP.assets.image.load(scene, IMMAGINE_COMANDI);
    spritesheet_obiettivo = PP.assets.sprite.load_spritesheet(scene, IMMAGINE_OBIETTIVO, OBIETTIVO_PEZZO_LARGHEZZA, OBIETTIVO_ALTEZZA);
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
    box.sfondo_testo_bn = PP.assets.image.add(scene, img_sfondo_testo_bn, 0, 0, PIVOT_ALTO_SINISTRA, PIVOT_ALTO_SINISTRA);
    box.sfondo_nome = PP.assets.image.add(scene, img_sfondo_nome, 0, 0, PIVOT_ALTO_SINISTRA, PIVOT_ALTO_SINISTRA);
    box.sfondo_nome_bn = PP.assets.image.add(scene, img_sfondo_nome_bn, 0, 0, PIVOT_ALTO_SINISTRA, PIVOT_ALTO_SINISTRA);
    box.nome = PP.shapes.text_styled_add(scene, 0, 0, "", NOME_DIMENSIONE, FONT, "normal", NOME_COLORE, null, PIVOT_CENTRO, PIVOT_CENTRO);
    box.testo = PP.shapes.text_styled_add(scene, 0, 0, "", TESTO_DIMENSIONE, FONT, "normal", TESTO_COLORE, null, PIVOT_ALTO_SINISTRA, PIVOT_ALTO_SINISTRA);
    box.testo_bn = PP.shapes.text_styled_add(scene, 0, 0, "", TESTO_DIMENSIONE, FONT, "normal", TESTO_COLORE_BN, null, PIVOT_ALTO_SINISTRA, PIVOT_ALTO_SINISTRA);
    box.indicatore = PP.assets.image.add(scene, img_pulsante_avanti_colori, 0, 0, PIVOT_CENTRO, PIVOT_CENTRO);
    box.indicatore_bn = PP.assets.image.add(scene, img_pulsante_avanti, 0, 0, PIVOT_CENTRO, PIVOT_CENTRO);

    box.parti_fisse = [box.nome];
    box.parti_colori = [box.sfondo_testo, box.sfondo_nome, box.testo, box.indicatore];
    box.parti_bn = [box.sfondo_testo_bn, box.sfondo_nome_bn, box.testo_bn, box.indicatore_bn];
    const ordine = [box.sfondo_testo, box.sfondo_testo_bn, box.sfondo_nome, box.sfondo_nome_bn, box.nome, box.testo, box.testo_bn, box.indicatore, box.indicatore_bn];
    for (const parte of ordine) {
        aggiungi_a_HUD(parte);
    }
    nascondi_box_dialogo();
}

function nascondi_box_dialogo() {
    for (const parte of box.parti_fisse.concat(box.parti_colori, box.parti_bn)) {
        parte.visibility.hidden = true;
    }
    for (const nome in box.ritratti) {
        box.ritratti[nome].visibility.hidden = true;
    }
}

function posiziona_box_dialogo(lato, ritratto) {
    const y = ALTEZZA_SCHERMO - BOX_MARGINE - BOX_ALTEZZA;

    let ritratto_x = BOX_X;
    let testo_x = BOX_X + RITRATTO_LATO + SPAZIO_RITRATTO_TESTO;
    if (lato !== LATO_SINISTRA) {
        testo_x = BOX_X;
        ritratto_x = BOX_X + BOX_TESTO_LARGHEZZA + SPAZIO_RITRATTO_TESTO;
    }

    ritratto.geometry.x = ritratto_x;
    ritratto.geometry.y = y;

    box.sfondo_testo.geometry.x = testo_x;
    box.sfondo_testo.geometry.y = y;
    box.sfondo_testo_bn.geometry.x = testo_x;
    box.sfondo_testo_bn.geometry.y = y;

    box.sfondo_nome.geometry.x = ritratto_x;
    box.sfondo_nome.geometry.y = y - NOME_ALTEZZA;

    box.sfondo_nome_bn.geometry.x = ritratto_x;
    box.sfondo_nome_bn.geometry.y = y - NOME_ALTEZZA;

    box.nome.geometry.x = ritratto_x + RITRATTO_LATO / 2;
    box.nome.geometry.y = y - NOME_ALTEZZA / 2;

    box.testo.geometry.x = testo_x + TESTO_PADDING;
    box.testo.geometry.y = y + TESTO_PADDING;
    box.testo_bn.geometry.x = testo_x + TESTO_PADDING;
    box.testo_bn.geometry.y = y + TESTO_PADDING;

    box.indicatore.geometry.x = testo_x + BOX_TESTO_LARGHEZZA - INDICATORE_MARGINE_DESTRO;
    box.indicatore.geometry.y = y + BOX_ALTEZZA - INDICATORE_MARGINE_BASSO;
    box.indicatore_bn.geometry.x = box.indicatore.geometry.x;
    box.indicatore_bn.geometry.y = box.indicatore.geometry.y;
}

// lato = 0 per sinistra, 1 per destra
export function mostra_dialogo(scene, lato, nome, contenuto, al_termine = null) {
    PP.debug.assert(box !== null, "Hud: chiamare visualizza_HUD(scene) in create prima di mostra_dialogo.");
    PP.debug.assert(box.ritratti[nome] !== undefined, "Hud: nessun ritratto per '" + nome + "', aggiungerlo a RITRATTI.");

    dialogo = { al_termine: al_termine, appena_aperto: true, scadenza_ms: null };

    const ritratto = box.ritratti[nome];
    posiziona_box_dialogo(lato, ritratto);

    PP.shapes.text_change(box.nome, nome);
    PP.shapes.text_change(box.testo, contenuto);
    PP.shapes.text_change(box.testo_bn, contenuto);

    // Goody ha sempre la nuvola colorata, gli altri personaggi la hanno grigia nel mondo in BN
    let parti_testo = box.parti_colori;
    if (in_bianco_e_nero() && nome !== NOME_GOODY) parti_testo = box.parti_bn;

    for (const parte of box.parti_fisse.concat(parti_testo)) {
        parte.visibility.hidden = false;
    }
    ritratto.visibility.hidden = false;
}

export function mostra_dialogo_a_tempo(scene, lato, nome, contenuto, durata_ms, al_termine) {
    mostra_dialogo(scene, lato, nome, contenuto, al_termine);
    dialogo.scadenza_ms = Date.now() + durata_ms;
    box.indicatore.visibility.hidden = true;
    box.indicatore_bn.visibility.hidden = true;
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

    if (dialogo.scadenza_ms !== null) {
        if (Date.now() >= dialogo.scadenza_ms) chiudi_dialogo(scene);
        return;
    }

    if (PP.interactive.kb.is_key_just_down(scene, TASTO_CONTINUA)) {
        chiudi_dialogo(scene);
    }
}

function crea_tasto(scene, id) {
    const definizione = DEFINIZIONE_TASTI[id];

    const tasto = { codice: definizione.codice, larghezza: definizione.larghezza, ripetuto: definizione.ripetuto, nuova_pressione: definizione.nuova_pressione, usato: false };

    tasto.cappuccio = PP.assets.image.add(scene, img_tasti[id].normale, 0, 0, PIVOT_CENTRO, PIVOT_CENTRO);
    tasto.cappuccio_fatto = PP.assets.image.add(scene, img_tasti[id].fatto, 0, 0, PIVOT_CENTRO, PIVOT_CENTRO);

    tasto.parti = [tasto.cappuccio, tasto.cappuccio_fatto];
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

    hint.suggerimento = PP.shapes.text_styled_add(scene, LARGHEZZA_SCHERMO / 2, y + HINT_PADDING, "", HINT_SUGGERIMENTO_DIMENSIONE, FONT, "normal", HINT_SUGGERIMENTO_COLORE, null, PIVOT_CENTRO, PIVOT_ALTO_SINISTRA);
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
        if (tasto.codice === TASTO_OCCHIALI) return PP.game_state.get_variable("G_Premuto") === true;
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
        const premuto = PP.interactive.kb.is_key_down(scene, tasto.codice);
        if (tasto.nuova_pressione) {
            if (PP.interactive.kb.is_key_just_down(scene, tasto.codice)) tasto.usato = true;
        } else if (premuto) {
            tasto.usato = true;
        }

        let mostra_fatto = tasto.usato;
        if (tasto.ripetuto) mostra_fatto = premuto;
        if (tasto.codice === TASTO_OCCHIALI) mostra_fatto = PP.game_state.get_variable("G_Premuto") === true;

        tasto.cappuccio.visibility.hidden = mostra_fatto;
        tasto.cappuccio_fatto.visibility.hidden = !mostra_fatto;
    }
}


// ===================== OBIETTIVO =====================

function crea_pezzo_obiettivo(scene, x, frame) {
    const pezzo = PP.assets.sprite.add(scene, spritesheet_obiettivo, x, OBIETTIVO_Y, PIVOT_ALTO_SINISTRA, PIVOT_ALTO_SINISTRA);
    aggiungi_animazione_frame(scene, pezzo, ANIM_OBIETTIVO + frame, frame);
    PP.assets.sprite.animation_play(pezzo, ANIM_OBIETTIVO + frame);
    aggiungi_a_HUD(pezzo);
    pezzo.visibility.hidden = true;
    return pezzo;
}

function crea_obiettivo(scene) {
    sfondo_obiettivo = { centrali: [] };
    sfondo_obiettivo.sinistra = crea_pezzo_obiettivo(scene, 0, FRAME_OBIETTIVO_SINISTRA);
    for (let i = 0; i < OBIETTIVO_CENTRALI_MASSIMI; i++) {
        sfondo_obiettivo.centrali.push(crea_pezzo_obiettivo(scene, 0, FRAME_OBIETTIVO_CENTRO));
    }
    sfondo_obiettivo.destra = crea_pezzo_obiettivo(scene, OBIETTIVO_DESTRA_X - OBIETTIVO_PEZZO_LARGHEZZA, FRAME_OBIETTIVO_DESTRA);

    testo_obiettivo = PP.shapes.text_styled_add(scene, 0, OBIETTIVO_Y + OBIETTIVO_ALTEZZA / 2 - OBIETTIVO_OMBRA, "", OBIETTIVO_DIMENSIONE, FONT, "normal", OBIETTIVO_COLORE, null, PIVOT_CENTRO, PIVOT_CENTRO);
    aggiungi_a_HUD(testo_obiettivo);
    testo_obiettivo.visibility.hidden = true;
}

/*In breve stima quanto può essere lungo il testo circa circa, in modo che so quanti pezzi centnrli prendere, poi
li mette in fila, e mi calcolo il margine che ho avanzato siccome alcune lettere sono piu' condensed e così sembra bello centrato
*/
export function mostra_obiettivo(testo) {
    const larghezza_stimata = testo.length * OBIETTIVO_LARGHEZZA_CARATTERE + 2 * OBIETTIVO_TESTO_MARGINE;
    const centrali = Math.min(Math.ceil(larghezza_stimata / OBIETTIVO_PEZZO_LARGHEZZA) - 2, OBIETTIVO_CENTRALI_MASSIMI);
    const sinistra_x = OBIETTIVO_DESTRA_X - (centrali + 2) * OBIETTIVO_PEZZO_LARGHEZZA;

    nascondi_obiettivo();
    sfondo_obiettivo.sinistra.geometry.x = sinistra_x;
    sfondo_obiettivo.sinistra.visibility.hidden = false;
    for (let i = 0; i < centrali; i++) {
        sfondo_obiettivo.centrali[i].geometry.x = sinistra_x + (i + 1) * OBIETTIVO_PEZZO_LARGHEZZA;
        sfondo_obiettivo.centrali[i].visibility.hidden = false;
    }
    sfondo_obiettivo.destra.visibility.hidden = false;

    testo_obiettivo.geometry.x = (sinistra_x + OBIETTIVO_DESTRA_X) / 2;
    PP.shapes.text_change(testo_obiettivo, testo);
    testo_obiettivo.visibility.hidden = false;
}

export function nascondi_obiettivo() {
    sfondo_obiettivo.sinistra.visibility.hidden = true;
    sfondo_obiettivo.destra.visibility.hidden = true;
    for (const pezzo of sfondo_obiettivo.centrali) {
        pezzo.visibility.hidden = true;
    }
    testo_obiettivo.visibility.hidden = true;
}


// ===================== CONSAPEVOLEZZA E VITE =====================

export function reimposta_progressi() {
    PP.game_state.set_variable(VARIABILE_CONSAPEVOLEZZA, CONSAPEVOLEZZA_MINIMA);
    PP.game_state.set_variable(VARIABILE_VITE, VITE_MASSIME);
    PP.game_state.set_variable(VARIABILE_CONSAPEVOLEZZA_ILLUMINATA, false);
}

export function imposta_consapevolezza_illuminata(illuminata) {
    PP.game_state.set_variable(VARIABILE_CONSAPEVOLEZZA_ILLUMINATA, illuminata);
}

function inverti_consapevolezza_illuminata() {
    const illuminata = PP.game_state.get_variable(VARIABILE_CONSAPEVOLEZZA_ILLUMINATA) === true;
    imposta_consapevolezza_illuminata(!illuminata);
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
    indicatori.consapevolezza_illuminata = PP.assets.sprite.add(scene, spritesheet_consapevolezza_illuminata, consapevolezza_x, consapevolezza_y, PIVOT_ALTO_SINISTRA, PIVOT_ALTO_SINISTRA);
    for (let livello = CONSAPEVOLEZZA_MINIMA; livello <= CONSAPEVOLEZZA_MASSIMA; livello++) {
        aggiungi_animazione_frame(scene, indicatori.consapevolezza, ANIM_CONSAPEVOLEZZA + livello, livello);
        aggiungi_animazione_frame(scene, indicatori.consapevolezza_illuminata, ANIM_CONSAPEVOLEZZA_ILLUMINATA + livello, livello);
    }
    aggiungi_a_HUD(indicatori.consapevolezza);
    aggiungi_a_HUD(indicatori.consapevolezza_illuminata);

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
        PP.assets.sprite.animation_play(indicatori.consapevolezza_illuminata, ANIM_CONSAPEVOLEZZA_ILLUMINATA + livello);
        indicatori.consapevolezza_mostrata = livello;
    }

    const illuminata = PP.game_state.get_variable(VARIABILE_CONSAPEVOLEZZA_ILLUMINATA) === true;
    indicatori.consapevolezza.visibility.hidden = illuminata;
    indicatori.consapevolezza_illuminata.visibility.hidden = !illuminata;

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
    if (PP.interactive.kb.is_key_just_down(scene, TASTO_PROVA_ILLUMINATA)) inverti_consapevolezza_illuminata();
}


// ===================== INTERFACCIA MENU HOME =====================

export function carica_menu(scene) {
    img_logo_menu = PP.assets.image.load(scene, IMMAGINE_LOGO_MENU);
    img_pulsante_gioca = PP.assets.image.load(scene, IMMAGINE_PULSANTE_GIOCA);
    img_pulsante_gioca_over = PP.assets.image.load(scene, IMMAGINE_PULSANTE_GIOCA_OVER);
    img_pulsante_storia = PP.assets.image.load(scene, IMMAGINE_PULSANTE_STORIA);
    img_pulsante_storia_over = PP.assets.image.load(scene, IMMAGINE_PULSANTE_STORIA_OVER);
    img_pulsante_credits = PP.assets.image.load(scene, IMMAGINE_PULSANTE_CREDITS);
    img_pulsante_credits_over = PP.assets.image.load(scene, IMMAGINE_PULSANTE_CREDITS_OVER);
}

export function crea_menu(scene) {
    crea_layer_HUD(scene);

    const logo = PP.assets.image.add(scene, img_logo_menu, MENU_X, MENU_LOGO_Y, PIVOT_BASSO_DESTRA, PIVOT_ALTO_SINISTRA);
    aggiungi_a_HUD(logo);

    pulsanti_menu = [];
    crea_pulsante_menu(scene, img_pulsante_storia, img_pulsante_storia_over, 0, avvia_storia, entra_su_storia, esci_da_storia);
    crea_pulsante_menu(scene, img_pulsante_gioca, img_pulsante_gioca_over, 1, avvia_gioco, entra_su_gioca, esci_da_gioca);
    crea_pulsante_menu(scene, img_pulsante_credits, img_pulsante_credits_over, 2, avvia_credits, entra_su_credits, esci_da_credits);
}

function crea_pulsante_menu(scene, immagine, immagine_over, posizione, azione, quando_entra, quando_esce) {
    const y = MENU_PRIMO_PULSANTE_Y + posizione * (MENU_PULSANTE_ALTEZZA + MENU_SPAZIO_PULSANTI);
    const normale = PP.assets.image.add(scene, immagine, MENU_X, y, PIVOT_BASSO_DESTRA, PIVOT_ALTO_SINISTRA);
    const over = PP.assets.image.add(scene, immagine_over, MENU_X, y, PIVOT_BASSO_DESTRA, PIVOT_ALTO_SINISTRA);
    over.visibility.hidden = true;
    aggiungi_a_HUD(normale);
    aggiungi_a_HUD(over);

    PP.interactive.mouse.add(normale, "pointerover", quando_entra);
    PP.interactive.mouse.add(normale, "pointerdown", azione);
    PP.interactive.mouse.add(over, "pointerout", quando_esce);
    PP.interactive.mouse.add(over, "pointerdown", azione);
    pulsanti_menu.push({ normale: normale, over: over });
}

function mostra_over_menu(posizione) {
    pulsanti_menu[posizione].normale.visibility.hidden = true;
    pulsanti_menu[posizione].over.visibility.hidden = false;
}

function mostra_normale_menu(posizione) {
    pulsanti_menu[posizione].normale.visibility.hidden = false;
    pulsanti_menu[posizione].over.visibility.hidden = true;
}

function entra_su_gioca(scene) {
    mostra_over_menu(1);
}

function esci_da_gioca(scene) {
    mostra_normale_menu(1);
}

function entra_su_storia(scene) {
    mostra_over_menu(0);
}

function esci_da_storia(scene) {
    mostra_normale_menu(0);
}

function entra_su_credits(scene) {
    mostra_over_menu(2);
}

function esci_da_credits(scene) {
    mostra_normale_menu(2);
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

export function crea_pulsante_indietro(scene, scala = 1) {
    crea_layer_HUD(scene);

    const pulsante = PP.assets.image.add(scene, img_pulsante_indietro, INDIETRO_MARGINE, INDIETRO_Y, PIVOT_ALTO_SINISTRA, PIVOT_CENTRO);
    pulsante.geometry.scale_x = scala;
    pulsante.geometry.scale_y = scala;
    aggiungi_a_HUD(pulsante);
    PP.interactive.mouse.add(pulsante, "pointerdown", torna_alla_home);

    const testo_x = INDIETRO_MARGINE + (INDIETRO_LATO + INDIETRO_TESTO_SPAZIO) * scala;
    const testo = PP.shapes.text_styled_add(scene, testo_x, INDIETRO_Y, INDIETRO_TESTO, INDIETRO_TESTO_DIMENSIONE * scala, FONT, "normal", INDIETRO_TESTO_COLORE, null, PIVOT_ALTO_SINISTRA, PIVOT_CENTRO);
    aggiungi_a_HUD(testo);
}

export function torna_alla_home(scene) {
    PP.scenes.start(SCENA_HOME);
}


export function carica_navigazione(scene) {
    img_pulsante_avanti = PP.assets.image.load(scene, IMMAGINE_PULSANTE_AVANTI);
    img_pulsante_avanti_colori = PP.assets.image.load(scene, IMMAGINE_PULSANTE_AVANTI_COLORI);
}

export function crea_navigazione(scene, azione_precedente, azione_successiva) {
    const x_destra = LARGHEZZA_SCHERMO - NAVIGAZIONE_MARGINE_X;
    const x_testo_sinistra = NAVIGAZIONE_MARGINE_X + NAVIGAZIONE_TESTO_DISTANZA;
    const x_testo_destra = x_destra - NAVIGAZIONE_TESTO_DISTANZA;

    pulsante_precedente = crea_freccia(scene, img_pulsante_indietro, NAVIGAZIONE_MARGINE_X, azione_precedente);
    pulsante_successiva = crea_freccia(scene, img_pulsante_avanti, x_destra, azione_successiva);
    pulsante_successiva_scuro = crea_freccia(scene, img_pulsante_avanti_colori, x_destra, azione_successiva);

    testo_precedente = crea_scritta(scene, "Indietro", x_testo_sinistra, PIVOT_ALTO_SINISTRA, INDIETRO_TESTO_COLORE, azione_precedente);
    testo_successiva = crea_scritta(scene, "Avanti", x_testo_destra, PIVOT_BASSO_DESTRA, INDIETRO_TESTO_COLORE, azione_successiva);
    testo_successiva_scuro = crea_scritta(scene, "Avanti", x_testo_destra, PIVOT_BASSO_DESTRA, TESTO_COLORE, azione_successiva);
}

function crea_freccia(scene, immagine, x, azione) {
    const freccia = PP.assets.image.add(scene, immagine, x, NAVIGAZIONE_Y, PIVOT_CENTRO, PIVOT_CENTRO);
    freccia.geometry.scale_x = SCALA_PICCOLA;
    freccia.geometry.scale_y = SCALA_PICCOLA;
    aggiungi_a_HUD(freccia);
    PP.interactive.mouse.add(freccia, "pointerdown", azione);
    return freccia;
}

function crea_scritta(scene, contenuto, x, pivot_x, colore, azione) {
    const scritta = PP.shapes.text_styled_add(scene, x, NAVIGAZIONE_Y, contenuto, NAVIGAZIONE_TESTO_DIMENSIONE, FONT, "normal", colore, null, pivot_x, PIVOT_CENTRO);
    aggiungi_a_HUD(scritta);
    PP.interactive.mouse.add(scritta, "pointerdown", azione);
    return scritta;
}

export function mostra_pulsante_precedente(visibile) {
    pulsante_precedente.visibility.hidden = !visibile;
    testo_precedente.visibility.hidden = !visibile;
}

export function usa_freccia_avanti_scura(scura) {
    pulsante_successiva.visibility.hidden = scura;
    testo_successiva.visibility.hidden = scura;
    pulsante_successiva_scuro.visibility.hidden = !scura;
    testo_successiva_scuro.visibility.hidden = !scura;
}
