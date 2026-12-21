export const LATO_SINISTRA = 0;
export const LATO_DESTRA = 1;

export const NOME_GOODY = "Goody";
export const NOME_MADRE = "Sig.ra Smith";
export const NOME_MADRE_CONFIDENZA = "Esther";

export const RITRATTI = {
    [NOME_GOODY]: "./resources/Hud/ritratti/goody.png",
    [NOME_MADRE]: "./resources/Hud/ritratti/madre.png",
    [NOME_MADRE_CONFIDENZA]: "./resources/Hud/ritratti/madre.png"
};
export const RITRATTI_BN = {
    [NOME_GOODY]: "./resources/Hud/ritratti/goody_bn.png",
    [NOME_MADRE]: "./resources/Hud/ritratti/madre_bn.png",
    [NOME_MADRE_CONFIDENZA]: "./resources/Hud/ritratti/madre_bn.png"
};

export function battuta(lato, nome, contenuto) {
    return { lato: lato, nome: nome, contenuto: contenuto };
}

export function goody_dice(contenuto) {
    return battuta(LATO_SINISTRA, NOME_GOODY, contenuto);
}

export function madre_dice(contenuto) {
    return battuta(LATO_DESTRA, NOME_MADRE, contenuto);
}

export function esther_dice(contenuto) {
    return battuta(LATO_DESTRA, NOME_MADRE_CONFIDENZA, contenuto);
}
