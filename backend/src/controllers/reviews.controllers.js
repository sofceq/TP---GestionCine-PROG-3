const { PrismaClient } = require("@prisma/client");
const reviewErrors = require("../utils/reviewErrors");
const movieErrors = require("../utils/movieErrors");

const prisma = new PrismaClient();

// GET /api/movies/:movieId/reviews - Listar reviews de una película
async function getReviewsByMovie(req, res, next) {
  try {
    const movieId = parseInt(req.params.movieId);

    const movie = await prisma.movie.findUnique({ where: { id: movieId } });
    if (!movie) return next(movieErrors.noEncontrada());

    const reviews = await prisma.review.findMany({
      where: { movieId },
      include: { user: { select: { id: true, name: true } } },
      orderBy: { createdAt: "desc" },
    });

    res.json(reviews);
  } catch (err) {
    next(err);
  }
}

// POST /api/movies/:movieId/reviews - Crear una review (un usuario, una review por película)
async function createReview(req, res, next) {
  try {
    const movieId = parseInt(req.params.movieId);
    const { rating, comment } = req.body;

    const movie = await prisma.movie.findUnique({ where: { id: movieId } });
    if (!movie) return next(reviewErrors.peliculaNoExiste());

    const existing = await prisma.review.findUnique({
      where: { movieId_userId: { movieId, userId: req.user.userId } },
    });
    if (existing) return next(reviewErrors.yaExisteReview());

    const review = await prisma.review.create({
      data: {
        rating: parseInt(rating),
        comment: comment || null,
        movieId,
        userId: req.user.userId,
      },
      include: { user: { select: { id: true, name: true } } },
    });

    res.status(201).json(review);
  } catch (err) {
    next(err);
  }
}

// PUT /api/reviews/:id - Editar mi propia review
async function updateReview(req, res, next) {
  try {
    const id = parseInt(req.params.id);
    const { rating, comment } = req.body;

    const existing = await prisma.review.findUnique({ where: { id } });
    if (!existing) return next(reviewErrors.noEncontrada());

    const esStaff = req.user.role === "admin" || req.user.role === "superadmin";
    if (!esStaff && existing.userId !== req.user.userId) {
      return next(reviewErrors.sinPermiso());
    }

    const review = await prisma.review.update({
      where: { id },
      data: { rating: parseInt(rating), comment: comment || null },
      include: { user: { select: { id: true, name: true } } },
    });

    res.json(review);
  } catch (err) {
    next(err);
  }
}

// DELETE /api/reviews/:id - Eliminar una review (propia, o cualquiera si es admin)
async function deleteReview(req, res, next) {
  try {
    const id = parseInt(req.params.id);

    const existing = await prisma.review.findUnique({ where: { id } });
    if (!existing) return next(reviewErrors.noEncontrada());

    const esStaff = req.user.role === "admin" || req.user.role === "superadmin";
    if (!esStaff && existing.userId !== req.user.userId) {
      return next(reviewErrors.sinPermiso());
    }

    await prisma.review.delete({ where: { id } });
    res.json({ message: "Reseña eliminada correctamente" });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  getReviewsByMovie,
  createReview,
  updateReview,
  deleteReview,
};
