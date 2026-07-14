const express = require("express");
const router = express.Router();

const robotController = require("../controllers/robot.controller");

router.post("/", robotController.llamarRobot);

module.exports = router;