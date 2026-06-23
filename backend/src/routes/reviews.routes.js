const express = require("express");
const router = express.Router();

const reviewsControllers = require("../controllers/reviews.controllers");
const authMiddleware = require("../middlewares/authMiddleware");
const { validarReview } = require("../validators/review.validators");

router.use(authMiddleware);

// Editar o eliminar una review puntual (por su propio id, no por película)
router.put("/:id", validarReview, reviewsControllers.updateReview);
router.delete("/:id", reviewsControllers.deleteReview);

module.exports = router;
