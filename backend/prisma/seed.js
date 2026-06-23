const { PrismaClient } = require("@prisma/client");
const bcrypt = require("bcryptjs");
const prisma = new PrismaClient();

async function main() {
  const genres = [
    "Acción", "Aventura", "Animación", "Ciencia Ficción",
    "Comedia", "Drama", "Terror", "Romance",
    "Thriller", "Documental", "Fantasía", "Suspenso",
  ];

  for (const name of genres) {
    await prisma.genre.upsert({
      where: { name },
      update: {},
      create: { name },
    });
  }

  // Usuario demo como superadmin, para poder probar roles desde el arranque
  const hashedPassword = await bcrypt.hash("demo1234", 10);
  await prisma.user.upsert({
    where: { email: "demo@cineapp.com" },
    update: {},
    create: {
      email: "demo@cineapp.com",
      password: hashedPassword,
      name: "Usuario Demo",
      role: "superadmin",
    },
  });

  console.log("Géneros y usuario demo cargados correctamente");
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
