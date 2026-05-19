class Convidado {
    constructor(nome, confirmado = false, acompanhantes = 0) {
        this.nome = nome;
        this.confirmado = confirmado;
        this.acompanhantes = acompanhantes;
    }
}

module.exports = Convidado;