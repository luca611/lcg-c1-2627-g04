import * as Hud from "./hud.js";

const FOGLIO_COLORI = "./resources/imgs/personaggio/madre/madre_1_col_sheet.png";
const FOGLIO_BN = "./resources/imgs/personaggio/madre/madre_1_bn_sheet.png";
const COMODINO_COLORI = "./resources/imgs/personaggio/madre/comodino_col.png";
const COMODINO_BN = "./resources/imgs/personaggio/madre/comodino_bn.png";

const FRAME_LARGHEZZA = 1978;
const FRAME_ALTEZZA = 720;
const FRAMES = [0, 1];
const FPS = 1;
const ANIMAZIONE_INFINITA = -1;

const ANIM_COLORI = "madre_colori";
const ANIM_BN = "madre_bn";

const ORIGINE = 0;

let foglio;
let comodino;

export function carica(scene) {
    let percorso_foglio = FOGLIO_COLORI;
    let percorso_comodino = COMODINO_COLORI;
    if (Hud.in_bianco_e_nero()) {
        percorso_foglio = FOGLIO_BN;
        percorso_comodino = COMODINO_BN;
    }
    foglio = PP.assets.sprite.load_spritesheet(scene, percorso_foglio, FRAME_LARGHEZZA, FRAME_ALTEZZA);
    comodino = PP.assets.image.load(scene, percorso_comodino);
}

export function crea(scene) {
    const madre = PP.assets.sprite.add(scene, foglio, 0, 0, ORIGINE, ORIGINE);

    let animazione = ANIM_COLORI;
    if (Hud.in_bianco_e_nero()) animazione = ANIM_BN;
    if (scene.anims.exists(animazione)) {
        madre.list_of_animations.push(animazione);
    } else {
        PP.assets.sprite.animation_add_list(madre, animazione, FRAMES, FPS, ANIMAZIONE_INFINITA);
    }
    PP.assets.sprite.animation_play(madre, animazione);

    PP.assets.image.add(scene, comodino, 0, 0, ORIGINE, ORIGINE);
}
