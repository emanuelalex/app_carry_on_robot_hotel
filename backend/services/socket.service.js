let io;

module.exports = {

    iniciar: (socketServer) => {
        io = socketServer;
    },

    emitir: (evento, datos) => {

        if(io){
            io.emit(evento, datos);
        }

    }

};