const { PrismaClient } = require("@prisma/client");
const movieErrors = require("../utils/movieErrors");

const prisma = new PrismaClient();

// GET /api/movies - Listar películas del usuario autenticado
// admin/superadmin ven todas las películas; un user solo ve las suyas
async function getMovies(req, res, next) {
  try {
    const esStaff = req.user.role === "admin" || req.user.role === "superadmin";

    const movies = await prisma.movie.findMany({
      where: esStaff ? {} : { userId: req.user.userId },
      include: {
        genre: true,
        _count: { select: { reviews: true } },
      },
      orderBy: { createdAt: "desc" },
    });

    res.json(movies);
  } catch (err) {
    next(err);
  }
}

// GET /api/movies/:id - Obtener una película por ID (con sus reviews)
async function getMovieById(req, res, next) {
  try {
    const movie = await prisma.movie.findUnique({
      where: { id: parseInt(req.params.id) },
      include: {
        genre: true,
        reviews: { include: { user: { select: { id: true, name: true } } } },
      },
    });

    if (!movie) return next(movieErrors.noEncontrada());

    res.json(movie);
  } catch (err) {
    next(err);
  }
}

// POST /api/movies - Crear una película
async function createMovie(req, res, next) {
  try {
    const { title, director, year, duration, synopsis, genreId } = req.body;

    const movie = await prisma.movie.create({
      data: {
        title,
        director,
        year: parseInt(year),
        duration: parseInt(duration),
        synopsis,
        genreId: parseInt(genreId),
        userId: req.user.userId,
      },
      include: { genre: true },
    });

    res.status(201).json(movie);
  } catch (err) {
    next(err);
  }
}

// PUT /api/movies/:id - Actualizar una película
// El dueño puede editar la suya , admin/superadmin pueden editar cualquiera
async function updateMovie(req, res, next) {
  try {
    const existing = await prisma.movie.findUnique({
      where: { id: parseInt(req.params.id) },
    });
    if (!existing) return next(movieErrors.noEncontrada());

    const esStaff = req.user.role === "admin" || req.user.role === "superadmin";
    if (!esStaff && existing.userId !== req.user.userId) {
      return next(movieErrors.sinPermiso());
    }

    const { title, director, year, duration, synopsis, genreId } = req.body;
    const movie = await prisma.movie.update({
      where: { id: parseInt(req.params.id) },
      data: {
        title,
        director,
        year: parseInt(year),
        duration: parseInt(duration),
        synopsis,
        genreId: parseInt(genreId),
      },
      include: { genre: true },
    });

    res.json(movie);
  } catch (err) {
    next(err);
  }
}

// DELETE /api/movies/:id - Eliminar una película
async function deleteMovie(req, res, next) {
  try {
    const existing = await prisma.movie.findUnique({
      where: { id: parseInt(req.params.id) },
    });
    if (!existing) return next(movieErrors.noEncontrada());

    const esStaff = req.user.role === "admin" || req.user.role === "superadmin";
    if (!esStaff && existing.userId !== req.user.userId) {
      return next(movieErrors.sinPermiso());
    }

    await prisma.movie.delete({ where: { id: parseInt(req.params.id) } });
    res.json({ message: "Película eliminada correctamente" });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  getMovies,
  getMovieById,
  createMovie,
  updateMovie,
  deleteMovie,
};
