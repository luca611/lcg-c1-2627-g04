export function abilita_sbloccate(stadi, indice) {
    const sbloccate = [];
    for (let i = 0; i <= indice; i++) {
        for (const abilita of stadi[i].sblocca) {
            if (!sbloccate.includes(abilita)) {
                sbloccate.push(abilita);
            }
        }
    }
    return sbloccate;
}
