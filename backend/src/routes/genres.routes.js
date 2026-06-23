const express = require("express");
const router = express.Router();

const genresControllers = require("../controllers/genres.controllers");

router.get("/", genresControllers.getGenres);

module.exports = router;
