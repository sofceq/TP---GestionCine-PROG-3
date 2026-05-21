const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

async function main() {
  const genres = [
    "Acción",
    "Aventura",
    "Animación",
    "Ciencia Ficción",
    "Comedia",
    "Drama",
    "Terror",
    "Romance",
    "Thriller",
    "Documental",
    "Fantasía",
    "Suspenso",
  ];

  for (const name of genres) {
    await prisma.genre.upsert({
      where: { name },
      update: {},
      create: { name },
    });
  }

  console.log("Géneros cargados correctamente");
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
