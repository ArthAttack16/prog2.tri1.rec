const express = require('express');

const router = express.Router();

const ConvidadosController = require('../controllers/convidadosController');

const controller = new ConvidadosController();

router.get('/buscar', (req, res) =>
    controller.buscar(req, res)
);

router.post('/confirmar', (req, res) =>
    controller.atualizar(req, res)
);

router.get('/estatisticas', (req, res) =>
    controller.estatisticas(req, res)
);

module.exports = router;