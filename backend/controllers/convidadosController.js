const ConvidadosService = require('../services/convidadosService');

class ConvidadosController {

    constructor() {
        this.service = new ConvidadosService();
    }

    buscar(req, res) {

        try {

            const nome = req.query.nome || '';

            const resultado = this.service.buscarPorNome(nome);

            res.json(resultado);

        } catch (erro) {

            res.status(500).json({
                erro: erro.message
            });

        }
    }

    atualizar(req, res) {

        try {

            const { nome, confirmado, acompanhantes } = req.body;

            if (acompanhantes < 0) {
                return res.status(400).json({
                    erro: 'Acompanhantes inválidos'
                });
            }

            const atualizado = this.service.atualizar(
                nome,
                confirmado,
                acompanhantes
            );

            res.json(atualizado);

        } catch (erro) {

            res.status(500).json({
                erro: erro.message
            });

        }
    }

    estatisticas(req, res) {

        try {

            const dados = this.service.estatisticas();

            res.json(dados);

        } catch (erro) {

            res.status(500).json({
                erro: erro.message
            });

        }
    }
}

module.exports = ConvidadosController;