const fs = require('fs');

class ConvidadosService {

    lerDados() {
        const dados = fs.readFileSync('dados.json');
        return JSON.parse(dados);
    }

    salvarDados(dados) {
        fs.writeFileSync(
            'dados.json',
            JSON.stringify(dados, null, 2)
        );
    }

    buscarPorNome(nome) {
        const convidados = this.lerDados();

        return convidados.filter(c =>
            c.nome.toLowerCase().includes(nome.toLowerCase())
        );
    }

    atualizar(nome, confirmado, acompanhantes) {

        const convidados = this.lerDados();

        const convidado = convidados.find(c => c.nome === nome);

        if (!convidado) {
            throw new Error('Convidado não encontrado');
        }

        convidado.confirmado = confirmado;
        convidado.acompanhantes = acompanhantes;

        this.salvarDados(convidados);

        return convidado;
    }

    estatisticas() {
        const convidados = this.lerDados();

        return {
            total: convidados.length,
            confirmados: convidados.filter(c => c.confirmado).length,
            ausentes: convidados.filter(c => !c.confirmado).length,
            acompanhantes: convidados.reduce(
                (total, c) => total + c.acompanhantes,
                0
            )
        };
    }
}

module.exports = ConvidadosService;