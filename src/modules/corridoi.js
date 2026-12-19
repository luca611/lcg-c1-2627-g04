const VARIABILE_ULTIMA_PORTA = "ultima_porta";
const NUMERO_PORTE = 4;

export const PORTE_COLORI_X = [150, 560, 1060, 1490];
export const PORTE_BN = [
    { x: 629, y: 2876 },
    { x: 5913, y: 1683 },
    { x: 8707, y: 2861 },
    { x: 11119, y: 983 }
];

// numero della porta (da 1 a 4) a colori piu' vicina alla posizione x
export function porta_piu_vicina(x) {
    let porta_vicina = 1;
    let distanza_minima = Math.abs(x - PORTE_COLORI_X[0]);
    for (let numero = 2; numero <= NUMERO_PORTE; numero++) {
        const distanza = Math.abs(x - PORTE_COLORI_X[numero - 1]);
        if (distanza < distanza_minima) {
            distanza_minima = distanza;
            porta_vicina = numero;
        }
    }
    return porta_vicina;
}

export function imposta_ultima_porta(numero) {
    PP.game_state.set_variable(VARIABILE_ULTIMA_PORTA, numero);
}

export function ultima_porta(porta_predefinita) {
    const numero = PP.game_state.get_variable(VARIABILE_ULTIMA_PORTA);
    if (numero === undefined) return porta_predefinita;
    return numero;
}
