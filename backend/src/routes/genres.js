const express = require("express");
const router = express.Router();
const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

// GET /api/genres - Listar todos los géneros
router.get("/", async (req, res) => {
  try {
    const genres = await prisma.genre.findMany({
      orderBy: { name: "asc" },
    });
    res.json(genres);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error al obtener los géneros" });
  }
});

// POST /api/genres - Crear un género
router.post("/", async (req, res) => {
  try {
    const { name } = req.body;
    if (!name)
      return res.status(400).json({ error: "El nombre es obligatorio" });

    const genre = await prisma.genre.create({ data: { name } });
    res.status(201).json(genre);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error al crear el género" });
  }
});

module.exports = router;
