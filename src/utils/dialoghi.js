export const LATO_SINISTRA = 0;
export const LATO_DESTRA = 1;

export const NOME_GOODY = "Goody";
export const RITRATTI = {
    [NOME_GOODY]: "./resources/Hud/ritratti/goody.png"
};

export function battuta(lato, nome, contenuto) {
    return { lato: lato, nome: nome, contenuto: contenuto };
}

export function goody_dice(contenuto) {
    return battuta(LATO_SINISTRA, NOME_GOODY, contenuto);
}
