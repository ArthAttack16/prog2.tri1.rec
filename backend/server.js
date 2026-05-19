const express = require('express');
const cors = require('cors');

const convidadosRoutes = require('./routes/convidadosRoutes');

class Server {

    constructor() {
        this.app = express();
        this.middlewares();
        this.routes();
    }

    middlewares() {
        this.app.use(cors());
        this.app.use(express.json());
    }

    routes() {
        this.app.use('/convidados', convidadosRoutes);
    }

    iniciar() {
        this.app.listen(3000, () => {
            console.log('Servidor rodando');
        });
    }
}

const server = new Server();

server.iniciar();