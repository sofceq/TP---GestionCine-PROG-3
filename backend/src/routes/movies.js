const express = require("express");
const router = express.Router();
const { PrismaClient } = require("@prisma/client");
const authMiddleware = require("../middleware/auth");

const prisma = new PrismaClient();

// Todas las rutas de películas requieren autenticación
router.use(authMiddleware);

// GET /api/movies - Listar películas del usuario autenticado
router.get("/", async (req, res) => {
  try {
    const movies = await prisma.movie.findMany({
      where: { userId: req.user.userId },
      include: { genre: true },
      orderBy: { createdAt: "desc" },
    });
    res.json(movies);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error al obtener las películas" });
  }
});

// GET /api/movies/:id - Obtener una película por el ID
router.get("/:id", async (req, res) => {
  try {
    const movie = await prisma.movie.findFirst({
      where: { id: parseInt(req.params.id), userId: req.user.userId },
      include: { genre: true },
    });
    if (!movie)
      return res.status(404).json({ error: "Película no encontrada" });
    res.json(movie);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error al obtener la película" });
  }
});

// POST /api/movies - Crear una película
router.post("/", async (req, res) => {
  try {
    const { title, director, year, duration, synopsis, genreId } = req.body;

    if (!title || !director || !year || !duration || !synopsis || !genreId) {
      return res.status(400).json({ error: "Todos los campos son obligatorios" });
    }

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
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error al crear la película" });
  }
});

// PUT /api/movies/:id - Actualizar una película
router.put("/:id", async (req, res) => {
  try {
    const existing = await prisma.movie.findFirst({
      where: { id: parseInt(req.params.id), userId: req.user.userId },
    });
    if (!existing)
      return res.status(404).json({ error: "Película no encontrada" });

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
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error al actualizar la película" });
  }
});

// DELETE /api/movies/:id - Eliminar una película
router.delete("/:id", async (req, res) => {
  try {
    const existing = await prisma.movie.findFirst({
      where: { id: parseInt(req.params.id), userId: req.user.userId },
    });
    if (!existing)
      return res.status(404).json({ error: "Película no encontrada" });

    await prisma.movie.delete({ where: { id: parseInt(req.params.id) } });
    res.json({ message: "Película eliminada correctamente" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error al eliminar la película" });
  }
});

module.exports = router;
