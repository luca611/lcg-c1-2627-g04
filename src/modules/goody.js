import * as Camera from "./camera.js";
import * as Hud from "./hud.js";
import * as Scelta from "./scelta.js";
import { TASTO_DESTRA, TASTO_SINISTRA, TASTO_SALTO, TASTO_INTERAZIONE, TASTO_OCCHIALI } from "../utils/tasti.js";

const PERCORSO_SPRITE = "./resources/imgs/personaggio/spritesheetGoody.png";
const FRAME_LARGHEZZA = 223;
const FRAME_ALTEZZA = 360;
const ORIGINE_X = 0.5;
const ORIGINE_Y = 1;

const HITBOX_LARGHEZZA = 70;
const HITBOX_ALTEZZA = 340;
const HITBOX_OFFSET_X = 65;
const HITBOX_OFFSET_Y = 20;

const VELOCITA_MAX = 320;
const ACCELERAZIONE_TERRA = 2400;
const ACCELERAZIONE_ARIA = 1400;
const MOLTIPLICATORE_INVERSIONE = 2;
const ATTRITO_TERRA = 2600;
const ATTRITO_ARIA = 500;

const FORZA_SALTO = 660;
const TAGLIO_SALTO = 0.5;
const VELOCITA_CADUTA_MAX = 900;
const TOLLERANZA_ACCELERAZIONE_TERRENO = 900 / 60 * 0.9;

const TELETRASPORTO_SOLLEVAMENTO = 3;

const ALTEZZA_CADUTA_LUNGA = 300;
const TEMPO_ARIA_MIN_ATTERRAGGIO_MS = 150;

const ANIMAZIONE_INFINITA = -1;
const ANIMAZIONE_UNA_VOLTA = 0;

const ANIM_FERMO_NOME = "goody_fermo";
const ANIM_FERMO_FRAMES = intervallo(0, 3);
const ANIM_FERMO_FPS = 2;

const ANIM_FERMO_OCCHIALI_NOME = "goody_fermo_occhiali";
const ANIM_FERMO_OCCHIALI_FRAMES = intervallo(4, 5);
const ANIM_FERMO_OCCHIALI_FPS = 1;

const ANIM_CAMMINA_NOME = "goody_cammina";
const ANIM_CAMMINA_FRAMES = intervallo(6, 13);
const ANIM_CAMMINA_FPS = 8;

const ANIM_CAMMINA_OCCHIALI_NOME = "goody_cammina_occhiali";
const ANIM_CAMMINA_OCCHIALI_FRAMES = intervallo(14, 21);
const ANIM_CAMMINA_OCCHIALI_FPS = 8;

const ANIM_PREPARA_SALTO_NOME = "goody_prepara_salto";
const ANIM_PREPARA_SALTO_FRAMES = intervallo(22, 24);
const ANIM_PREPARA_SALTO_FPS = 16;

const ANIM_SALTA_NOME = "goody_salta";
const ANIM_SALTA_FRAMES = intervallo(25, 29);
const ANIM_SALTA_FPS = 8;

const ANIM_ATTERRA_SALTO_NOME = "goody_atterra_salto";
const ANIM_ATTERRA_SALTO_FRAMES = intervallo(30, 32);
const ANIM_ATTERRA_SALTO_FPS = 12;

const ANIM_CADE_NOME = "goody_cade";
const ANIM_CADE_FRAMES = intervallo(33, 38);
const ANIM_CADE_FPS = 2;

const ANIM_ATTERRA_CADUTA_NOME = "goody_atterra_caduta";
const ANIM_ATTERRA_CADUTA_FRAMES = intervallo(39, 41);
const ANIM_ATTERRA_CADUTA_FPS = 8;

const ANIM_INTERAGISCE_NOME = "goody_interagisce";
const ANIM_INTERAGISCE_FRAMES = intervallo(42, 49);
const ANIM_INTERAGISCE_FPS = 14;

const ANIM_INTERAGISCE_OCCHIALI_NOME = "goody_interagisce_occhiali";
const ANIM_INTERAGISCE_OCCHIALI_FRAMES = intervallo(50, 57);
const ANIM_INTERAGISCE_OCCHIALI_FPS = 16;

export let asset;
let giocatore_in_interazione = null;

// FUNZIONI DI ANIMAZIONE DI GOODY
function aggiungi_animazione(scene, player, nome, frames, frame_rate, ripeti) {
    if (scene.anims.exists(nome)) {
        player.list_of_animations.push(nome);
    } else {
        PP.assets.sprite.animation_add_list(player, nome, frames, frame_rate, ripeti);
    }
}

function crea_animazioni(scene, player) {
    aggiungi_animazione(scene, player, ANIM_FERMO_NOME, ANIM_FERMO_FRAMES, ANIM_FERMO_FPS, ANIMAZIONE_INFINITA);
    aggiungi_animazione(scene, player, ANIM_FERMO_OCCHIALI_NOME, ANIM_FERMO_OCCHIALI_FRAMES, ANIM_FERMO_OCCHIALI_FPS, ANIMAZIONE_INFINITA);
    aggiungi_animazione(scene, player, ANIM_CAMMINA_NOME, ANIM_CAMMINA_FRAMES, ANIM_CAMMINA_FPS, ANIMAZIONE_INFINITA);
    aggiungi_animazione(scene, player, ANIM_CAMMINA_OCCHIALI_NOME, ANIM_CAMMINA_OCCHIALI_FRAMES, ANIM_CAMMINA_OCCHIALI_FPS, ANIMAZIONE_INFINITA);
    aggiungi_animazione(scene, player, ANIM_PREPARA_SALTO_NOME, ANIM_PREPARA_SALTO_FRAMES, ANIM_PREPARA_SALTO_FPS, ANIMAZIONE_UNA_VOLTA);
    aggiungi_animazione(scene, player, ANIM_SALTA_NOME, ANIM_SALTA_FRAMES, ANIM_SALTA_FPS, ANIMAZIONE_UNA_VOLTA);
    aggiungi_animazione(scene, player, ANIM_ATTERRA_SALTO_NOME, ANIM_ATTERRA_SALTO_FRAMES, ANIM_ATTERRA_SALTO_FPS, ANIMAZIONE_UNA_VOLTA);
    aggiungi_animazione(scene, player, ANIM_CADE_NOME, ANIM_CADE_FRAMES, ANIM_CADE_FPS, ANIMAZIONE_INFINITA);
    aggiungi_animazione(scene, player, ANIM_ATTERRA_CADUTA_NOME, ANIM_ATTERRA_CADUTA_FRAMES, ANIM_ATTERRA_CADUTA_FPS, ANIMAZIONE_UNA_VOLTA);
    aggiungi_animazione(scene, player, ANIM_INTERAGISCE_NOME, ANIM_INTERAGISCE_FRAMES, ANIM_INTERAGISCE_FPS, ANIMAZIONE_UNA_VOLTA);
    aggiungi_animazione(scene, player, ANIM_INTERAGISCE_OCCHIALI_NOME, ANIM_INTERAGISCE_OCCHIALI_FRAMES, ANIM_INTERAGISCE_OCCHIALI_FPS, ANIMAZIONE_UNA_VOLTA);
}

function riproduci_animazione(player, nome) {
    if (player.animazione_corrente === nome) return;

    player.animazione_corrente = nome;
    PP.assets.sprite.animation_play(player, nome);
}

function intervallo(primo, ultimo) {
    let frames = [];
    for (let i = primo; i <= ultimo; i++) {
        frames.push(i);
    }
    return frames;
}

function durata_animazione_ms(frames, fps) {
    return frames.length / fps * 1000;
}

function ha_occhiali() {
    return Hud.in_bianco_e_nero();
}

function nome_animazione_fermo() {
    if (ha_occhiali()) return ANIM_FERMO_OCCHIALI_NOME;
    return ANIM_FERMO_NOME;
}

function nome_animazione_cammina() {
    if (ha_occhiali()) return ANIM_CAMMINA_OCCHIALI_NOME;
    return ANIM_CAMMINA_NOME;
}

function nome_animazione_interagisce() {
    if (ha_occhiali()) return ANIM_INTERAGISCE_OCCHIALI_NOME;
    return ANIM_INTERAGISCE_NOME;
}

function durata_interazione_ms() {
    if (ha_occhiali()) return durata_animazione_ms(ANIM_INTERAGISCE_OCCHIALI_FRAMES, ANIM_INTERAGISCE_OCCHIALI_FPS);
    return durata_animazione_ms(ANIM_INTERAGISCE_FRAMES, ANIM_INTERAGISCE_FPS);
}

function sta_atterrando(player) {
    return Date.now() < player.atterraggio_fine_ms;
}

function inizia_atterraggio(player, nome, frames, fps) {
    player.atterraggio_nome = nome;
    player.atterraggio_fine_ms = Date.now() + durata_animazione_ms(frames, fps);
}

function aggiorna_stato_aria(player) {
    let y = player.geometry.y;
    let vy = PP.physics.get_velocity_y(player);

    if (!player.in_aria) {
        player.inizio_aria_ms = Date.now();
    }
    player.in_aria = true;
    player.atterraggio_fine_ms = 0;

    if (vy < 0) {
        player.y_inizio_discesa = null;
        return;
    }
    if (player.y_inizio_discesa === null) {
        player.y_inizio_discesa = y;
    }
    if (y - player.y_inizio_discesa > ALTEZZA_CADUTA_LUNGA) {
        player.in_caduta_lunga = true;
    }
}

function aggiorna_stato_atterraggio(player) {
    if (!player.in_aria) {
        if (PP.physics.get_velocity_y(player) >= 0) player.saltando = false;
        return;
    }

    let tempo_in_aria = Date.now() - player.inizio_aria_ms;
    let atterraggio_da_salto = player.saltando && !player.in_caduta_lunga;
    if (tempo_in_aria >= TEMPO_ARIA_MIN_ATTERRAGGIO_MS && atterraggio_da_salto) {
        inizia_atterraggio(player, ANIM_ATTERRA_SALTO_NOME, ANIM_ATTERRA_SALTO_FRAMES, ANIM_ATTERRA_SALTO_FPS);
    } else if (tempo_in_aria >= TEMPO_ARIA_MIN_ATTERRAGGIO_MS) {
        inizia_atterraggio(player, ANIM_ATTERRA_CADUTA_NOME, ANIM_ATTERRA_CADUTA_FRAMES, ANIM_ATTERRA_CADUTA_FPS);
    }
    player.in_aria = false;
    player.saltando = false;
    player.in_caduta_lunga = false;
    player.y_inizio_discesa = null;
}

export function anima(scene, player) { 
    let guarda_a_sinistra = player.direzione < 0;
    if (player.geometry.flip_x !== guarda_a_sinistra) {
        player.geometry.flip_x = guarda_a_sinistra;
        aggiorna_hitbox(player);
    }

    let a_terra = sta_a_terra(player);
    let vx = PP.physics.get_velocity_x(player);
    let vy = PP.physics.get_velocity_y(player);

    if (!a_terra) {
        aggiorna_stato_aria(player);
    } else {
        aggiorna_stato_atterraggio(player);
    }

        let animazione = nome_animazione_fermo();
    if (player.interagendo) {
        animazione = nome_animazione_interagisce();
    } else if (player.preparando_salto) {
        animazione = ANIM_PREPARA_SALTO_NOME;
    } else if (!a_terra || (player.saltando && vy < 0)) {
        animazione = ANIM_CADE_NOME;
        if (player.saltando && !player.in_caduta_lunga) animazione = ANIM_SALTA_NOME;
    } else if (sta_atterrando(player)) {
        animazione = player.atterraggio_nome;
    } else if (vx != 0) {
        animazione = nome_animazione_cammina();
    }

    riproduci_animazione(player, animazione);
}

// FUNZIONI DI CREAZIONE
export function carica(scene) {
    asset = PP.assets.sprite.load_spritesheet(scene, PERCORSO_SPRITE, FRAME_LARGHEZZA, FRAME_ALTEZZA);
    return asset;
}

export function inizializza(scene, x, y, puo_saltare, direzione) {
    let player = PP.assets.sprite.add(scene, asset, x, y, ORIGINE_X, ORIGINE_Y);
    PP.physics.add(scene, player, PP.physics.type.DYNAMIC);

    player.puo_saltare = puo_saltare;
    player.direzione = direzione;
    player.geometry.flip_x = direzione < 0; //mettere una condizione assegna alla variabile il risultayo booleano
    player.interagendo = false;
    player.animazione_corrente = null;
    player.a_terra = false;
    player.vy_precedente = 0;
    player.preparando_salto = false;
    player.fine_preparazione_salto_ms = 0;
    player.saltando = false;
    player.in_aria = false;
    player.inizio_aria_ms = 0;
    player.in_caduta_lunga = false;
    player.y_inizio_discesa = null;
    player.atterraggio_nome = null;
    player.atterraggio_fine_ms = 0;
    player.velocita_max = null;
    player.camminata_automatica = false;

    //parametri che vengono modificati dalle piattaforme scivolose / appiccicose
    player.moltiplicatore_attrito = 1;
    player.moltiplicatore_accelerazione = 1;
    player.salto_bloccato = false;
    player.lanciato_da_molla = false;

    //parametro gestito da piattaforme.js: piattaforma inclinata a cui il giocatore e' agganciato (null = nessuna)
    player.piattaforma_agganciata = null;

    imposta_fisica(scene, player);
    crea_animazioni(scene, player);
    aggiorna_hitbox(player);
    riproduci_animazione(player, nome_animazione_fermo());

    return player;
}

export function imposta_fisica(scene, player) {
    PP.physics.set_allow_gravity(player, true);
    PP.physics.set_collide_world_bounds(player, true);
}

// FUNZIONI INFORMAZIONI HITBOX

function aggiorna_hitbox(player) {
    let offset_x = HITBOX_OFFSET_X;
    if (player.geometry.flip_x) {
        offset_x = FRAME_LARGHEZZA - (HITBOX_OFFSET_X + HITBOX_LARGHEZZA);
    }

    PP.physics.set_collision_rectangle(player, HITBOX_LARGHEZZA, HITBOX_ALTEZZA, offset_x, HITBOX_OFFSET_Y);
}

// FUNZIONI DI MOVIMENTO
export function muovi(scene, player) {
    if (player.interagendo || player.preparando_salto || sta_atterrando(player)) {
        PP.physics.set_acceleration_x(player, 0);
        return;
    }
    
    if (PP.interactive.kb.is_key_down(scene, TASTO_DESTRA)) {
        player.direzione = 1;
    }
    else if (PP.interactive.kb.is_key_down(scene, TASTO_SINISTRA)) {
        player.direzione = -1;
    }
    else{
        PP.physics.set_acceleration_x(player, 0);
        return;
    }

    let accelerazione = ACCELERAZIONE_ARIA;
    if (sta_a_terra(player)) {
        accelerazione = ACCELERAZIONE_TERRA * player.moltiplicatore_accelerazione;
    }

    let velocita = PP.physics.get_velocity_x(player);
    if (velocita * player.direzione < 0) {
        accelerazione = accelerazione * MOLTIPLICATORE_INVERSIONE;
    }

    PP.physics.set_acceleration_x(player,  player.direzione * accelerazione);
}

function esegui_salto(scene, player) {
    let forza = FORZA_SALTO;
    if (!PP.interactive.kb.is_key_down(scene, TASTO_SALTO)) {
        forza = FORZA_SALTO * TAGLIO_SALTO;
    }
    PP.physics.set_velocity_y(player, -forza);
    player.preparando_salto = false;
    player.saltando = true;
}

export function salta(scene, player) {
    if (player.preparando_salto) {
        if (!player.puo_saltare || player.salto_bloccato || !sta_a_terra(player)) {
            player.preparando_salto = false;
        } else if (Date.now() >= player.fine_preparazione_salto_ms) {
            esegui_salto(scene, player);
        }
        return;
    }

    if (!player.puo_saltare || player.interagendo || player.salto_bloccato) return;

    if (PP.interactive.kb.is_key_just_down(scene, TASTO_SALTO) && sta_a_terra(player)) {
        player.preparando_salto = true;
        player.fine_preparazione_salto_ms = Date.now() + durata_animazione_ms(ANIM_PREPARA_SALTO_FRAMES, ANIM_PREPARA_SALTO_FPS);
        PP.physics.set_acceleration_x(player, 0);
    }

    if (PP.interactive.kb.is_key_just_up(scene, TASTO_SALTO)) {
        let vy = PP.physics.get_velocity_y(player);
        if (vy < 0 && !player.lanciato_da_molla) {
            PP.physics.set_velocity_y(player, vy * TAGLIO_SALTO);
        }
    }
}

export function aggiorna_fisica(scene, player) {
    aggiorna_terreno(player);
    let a_terra = sta_a_terra(player);
    let velocita_x = PP.physics.get_velocity_x(player);
    let velocita_y = PP.physics.get_velocity_y(player);

    if (a_terra) {
        let attrito = ATTRITO_TERRA * player.moltiplicatore_attrito;
        PP.physics.set_drag_x(player, attrito);
        player.lanciato_da_molla = false;
    } else {
        PP.physics.set_drag_x(player, ATTRITO_ARIA);
    }

    let velocita_max = player.velocita_max!=null ? player.velocita_max : VELOCITA_MAX;
    console.log(velocita_max)

    if (velocita_x > velocita_max || velocita_x < -velocita_max) {
        PP.physics.set_velocity_x(player, player.direzione * velocita_max);
    }
    if (velocita_y > VELOCITA_CADUTA_MAX) {
        PP.physics.set_velocity_y(player, VELOCITA_CADUTA_MAX);
    }
}

export function metti_occhiali(scene, player, destinazione) {
    if (!destinazione) return;
    if (!sta_a_terra(player)) return;

    if (PP.interactive.kb.is_key_just_down(scene, TASTO_OCCHIALI)) {
        PP.game_state.set_variable("G_Premuto", true);
        riproduci_animazione(player, nome_animazione_interagisce());
        PP.scenes.start(destinazione);
    }
}

// FUNZIONI INTERAZIONE OGGETTI
export function ha_chiesto_interazione(scene, player) {
    if (player.interagendo) return false;
    if (!PP.interactive.kb.is_key_just_down(scene, TASTO_INTERAZIONE)) return false;
    return sta_a_terra(player);
}

export function interagisci(scene, player, funzione) {
    if (!ha_chiesto_interazione(scene, player)) return false;

    player.interagendo = true;
    player.preparando_salto = false;
    player.funzione_dopo_interazione = funzione;
    giocatore_in_interazione = player;

    PP.physics.set_acceleration_x(player, 0);
    PP.physics.set_velocity_x(player, 0);
    riproduci_animazione(player, nome_animazione_interagisce());

    PP.timers.add_timer(scene, durata_interazione_ms(), finisci_interazione, false);

    return true;
}

function finisci_interazione(scene) {
    giocatore_in_interazione.interagendo = false;
    giocatore_in_interazione.funzione_dopo_interazione(scene);
}

/* Nota: Allora credo che il problema fosse una questione di ordine, non era proprio così,
        Quello che penso è che il teletrasporto avvenga a metà di un frame e non ho la piu'
        pallida idea di come far aspettare la fine del frame per testqre questa cosa, potrei
        mettere un timer ma non so mi sembra una toppa, mettere un piccolo sollevamento fa il suo.
*/
export function teletrasporta(player, x, y) {
    player.geometry.x = x;
    player.geometry.y = y - TELETRASPORTO_SOLLEVAMENTO;
    PP.physics.set_velocity_x(player, 0);
    PP.physics.set_velocity_y(player, 0);
    PP.physics.set_acceleration_x(player, 0);
    player.piattaforma_agganciata = null;
    player.lanciato_da_molla = false;
    PP.physics.set_allow_gravity(player, true);
}

export function resta_fermo(scene, player) {
    PP.physics.set_acceleration_x(player, 0);
    PP.physics.set_velocity_x(player, 0);
    aggiorna_fisica(scene, player);
    anima(scene, player);
}

// Goody va avanti da sola, senza tastiera (es. quando il padre le chiede di spostarsi)
function cammina_da_sola(scene, player) {
    PP.physics.set_acceleration_x(player, player.direzione * ACCELERAZIONE_TERRA);
    aggiorna_fisica(scene, player);
    anima(scene, player);
}

export function aggiorna(scene, player, destinazione) {
    if (Hud.dialogo_attivo() || Scelta.attiva()) {
        resta_fermo(scene, player);
        return;
    }
    if (player.camminata_automatica) {
        cammina_da_sola(scene, player);
        return;
    }
    muovi(scene, player);
    salta(scene, player);
    aggiorna_fisica(scene, player);
    anima(scene, player);
    Camera.gestisci_sbircio(scene);
    metti_occhiali(scene, player, destinazione);
    console.log("x: "+player.geometry.x+" y: "+player.geometry.y)
}

function aggiorna_terreno(player) {
    let vy = PP.physics.get_velocity_y(player);
    let sta_accelerando_in_basso = vy - player.vy_precedente > TOLLERANZA_ACCELERAZIONE_TERRENO;
    let appoggiata = PP.physics.is_on_ground(player) && !sta_accelerando_in_basso && vy < VELOCITA_CADUTA_MAX;

    player.a_terra = player.piattaforma_agganciata != null || appoggiata;
    player.vy_precedente = vy;
}

function sta_a_terra(player) {
    return player.a_terra;
}
