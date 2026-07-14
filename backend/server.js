const express = require("express");
const http = require("http");
const cors = require("cors");
const { Server } = require("socket.io");

const app = express();

app.use(cors());
app.use(express.json());

const server = http.createServer(app);

// Socket.IO
const io = new Server(server, {
    cors: {
        origin: "http://localhost:4200",
        methods: ["GET", "POST"]
    }
});

// Cuando un cliente se conecta
io.on("connection", (socket) => {
    console.log("Cliente conectado:", socket.id);

    socket.on("disconnect", () => {
        console.log("Cliente desconectado");
    });
});

// Ruta de prueba
app.get("/", (req, res) => {
    res.send("Servidor funcionando correctamente");
});

// Simulación de datos del robot
app.post("/robot", (req, res) => {

    const robot = req.body;

    // Enviar datos a todos los clientes conectados
    io.emit("robotActualizado", robot);

    res.json({
        mensaje: "Robot actualizado",
        datos: robot
    });

});

const PORT = 3000;

server.listen(PORT, () => {
    console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
});