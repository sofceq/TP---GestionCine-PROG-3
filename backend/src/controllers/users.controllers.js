const { PrismaClient } = require("@prisma/client");
const userErrors = require("../utils/userErrors");

const prisma = new PrismaClient();
const ROLES_VALIDOS = ["superadmin", "admin", "user"];

// GET /api/users - Listar usuarios (solo superadmin/admin)
async function getUsers(req, res, next) {
  try {
    const users = await prisma.user.findMany({
      select: { id: true, email: true, name: true, role: true, createdAt: true },
      orderBy: { createdAt: "desc" },
    });
    res.json(users);
  } catch (err) {
    next(err);
  }
}

// PATCH /api/users/:id/role - Cambiar el rol de un usuario (solo superadmin)
async function updateUserRole(req, res, next) {
  try {
    const id = parseInt(req.params.id);
    const { role } = req.body;

    if (!ROLES_VALIDOS.includes(role)) return next(userErrors.rolInvalido());

    const existing = await prisma.user.findUnique({ where: { id } });
    if (!existing) return next(userErrors.noEncontrado());

    const user = await prisma.user.update({
      where: { id },
      data: { role },
      select: { id: true, email: true, name: true, role: true },
    });

    res.json(user);
  } catch (err) {
    next(err);
  }
}

module.exports = { getUsers, updateUserRole };
