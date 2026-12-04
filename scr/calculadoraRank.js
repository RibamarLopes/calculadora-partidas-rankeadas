// Calculadora de Rank
let nick = "RibaCross";
let win = 75;
let lose = 15;

function calcularRank(win, lose) {
    let saldoVitoria = win - lose;
    let rank;

    if (saldoVitoria > 0 && saldoVitoria <= 10) {
        rank = "Ferro";
    } else if (saldoVitoria < 25) {
        rank = "Bronze";
    } else if (saldoVitoria < 50) {
        rank = "Prata";
    } else if (saldoVitoria < 75) {
        rank = "Ouro";
    } else if (saldoVitoria < 100) {
        rank = "Platina";
    } else {
        rank = "Desisntala o Jogo e vai estudar";
    }
    return [saldoVitoria, rank];
}

let resultado = calcularRank(win, lose);
console.log("O saldo do jogador " 
    + nick + " é " + resultado[0] 
    + " e seu rank é " + resultado[1]);