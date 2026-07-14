exports.llamarRobot = (req, res) => {

    const io = req.app.get("io");

    const robot = req.body;

    io.emit("robotActualizado", robot);

    res.json({
        mensaje: "Robot actualizado",
        datos: robot
    });

};