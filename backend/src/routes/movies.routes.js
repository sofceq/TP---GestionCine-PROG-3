const express = require("express");
const router = express.Router();

const moviesControllers = require("../controllers/movies.controllers");
const reviewsControllers = require("../controllers/reviews.controllers");
const authMiddleware = require("../middlewares/authMiddleware");
const { validarMovie } = require("../validators/movie.validators");
const { validarReview } = require("../validators/review.validators");

// Todas las rutas de películas requieren estar autenticado
router.use(authMiddleware);

router.get("/", moviesControllers.getMovies);
router.get("/:id", moviesControllers.getMovieById);
router.post("/", validarMovie, moviesControllers.createMovie);
router.put("/:id", validarMovie, moviesControllers.updateMovie);
router.delete("/:id", moviesControllers.deleteMovie);

// Reviews anidadas dentro de una película
router.get("/:movieId/reviews", reviewsControllers.getReviewsByMovie);
router.post("/:movieId/reviews", validarReview, reviewsControllers.createReview);

module.exports = router;
