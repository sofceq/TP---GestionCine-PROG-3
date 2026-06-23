const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

// GET /api/genres
async function getGenres(req, res, next) {
  try {
    const genres = await prisma.genre.findMany({ orderBy: { name: "asc" } });
    res.json(genres);
  } catch (err) {
    next(err);
  }
}

module.exports = { getGenres };
