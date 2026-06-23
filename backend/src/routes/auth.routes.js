const express = require("express");
const router = express.Router();

const authControllers = require("../controllers/auth.controllers");
const { validarRegister, validarLogin } = require("../validators/auth.validators");

router.post("/register", validarRegister, authControllers.register);
router.post("/login", validarLogin, authControllers.login);

module.exports = router;
