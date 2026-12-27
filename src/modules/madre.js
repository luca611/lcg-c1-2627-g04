import * as Hud from "./hud.js";

const FOGLIO = "./resources/imgs/personaggio/madre/madre_spritesheet.png";
const COMODINO_COLORI = "./resources/imgs/personaggio/madre/comodino_col.png";
const COMODINO_BN = "./resources/imgs/personaggio/madre/comodino_bn.png";

const FRAME_LARGHEZZA = 529;
const FRAME_ALTEZZA = 274;
const FRAMES_COLORI = [0, 1, 2, 3];
const FRAMES_BN = [4, 5, 6, 7];
const FPS = 1.5;
const ANIMAZIONE_INFINITA = -1;

const ANIM_COLORI = "madre_colori";
const ANIM_BN = "madre_bn";

const ORIGINE = 0;
const MADRE_X = 1312;
const MADRE_Y = 339;

let foglio;
let comodino;

export function carica(scene) {
    let percorso_comodino = COMODINO_COLORI;
    if (Hud.in_bianco_e_nero()) {
        percorso_comodino = COMODINO_BN;
    }
    foglio = PP.assets.sprite.load_spritesheet(scene, FOGLIO, FRAME_LARGHEZZA, FRAME_ALTEZZA);
    comodino = PP.assets.image.load(scene, percorso_comodino);
}

export function crea(scene) {
    const madre = PP.assets.sprite.add(scene, foglio, MADRE_X, MADRE_Y, ORIGINE, ORIGINE);

    let animazione = ANIM_COLORI;
    let frames = FRAMES_COLORI;
    if (Hud.in_bianco_e_nero()) {
        animazione = ANIM_BN;
        frames = FRAMES_BN;
    }
    if (scene.anims.exists(animazione)) {
        madre.list_of_animations.push(animazione);
    } else {
        PP.assets.sprite.animation_add_list(madre, animazione, frames, FPS, ANIMAZIONE_INFINITA);
    }
    PP.assets.sprite.animation_play(madre, animazione);

    PP.assets.image.add(scene, comodino, 0, 0, ORIGINE, ORIGINE);
}
