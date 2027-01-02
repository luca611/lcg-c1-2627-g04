import * as Hud from "./hud.js";

const FOGLIO = "./resources/imgs/personaggio/figlia/spritesheet_figlia.png";
const FRAME_LARGHEZZA = 115;
const FRAME_ALTEZZA = 218;
const FRAMES_SPALLE_COLORI = [20, 21, 22, 23];
const FRAMES_SPALLE_BN = [24, 25, 26, 27];
const FPS = 2;
const ANIMAZIONE_INFINITA = -1;
const ANIM_SPALLE = "figlia_spalle";

const FIGLIA_X = 2445;
const FIGLIA_PIEDI_Y = 550;
const PIVOT_CENTRO = 0.5;
const PIVOT_BASSO = 1;

let foglio;

export function carica(scene) {
    foglio = PP.assets.sprite.load_spritesheet(scene, FOGLIO, FRAME_LARGHEZZA, FRAME_ALTEZZA);
}

export function crea(scene) {
    const figlia = PP.assets.sprite.add(scene, foglio, FIGLIA_X, FIGLIA_PIEDI_Y, PIVOT_CENTRO, PIVOT_BASSO);

    let frames = FRAMES_SPALLE_COLORI;
    if (Hud.in_bianco_e_nero()) frames = FRAMES_SPALLE_BN;

    PP.assets.sprite.animation_add_list(figlia, ANIM_SPALLE, frames, FPS, ANIMAZIONE_INFINITA);
    PP.assets.sprite.animation_play(figlia, ANIM_SPALLE);
}
