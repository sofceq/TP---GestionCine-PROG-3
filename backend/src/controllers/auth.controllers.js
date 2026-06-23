const bcrypt = require("bcryptjs");
const { PrismaClient } = require("@prisma/client");
const signToken = require("../auth/signToken");
const userErrors = require("../utils/userErrors");

const prisma = new PrismaClient();

// POST /api/auth/register
async function register(req, res, next) {
  try {
    const { email, password, name } = req.body;

    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing) return next(userErrors.emailEnUso());

    const hashedPassword = await bcrypt.hash(password, 10);

    // El rol siempre se crea como "user". Los roles admin/superadmin
    // se asignan después por un superadmin
    const user = await prisma.user.create({
      data: { email, password: hashedPassword, name, role: "user" },
      select: {
        id: true,
        email: true,
        name: true,
        role: true,
        createdAt: true,
      },
    });

    res.status(201).json({ message: "Cuenta creada exitosamente", user });
  } catch (err) {
    next(err);
  }
}

// POST /api/auth/login
async function login(req, res, next) {
  try {
    const { email, password } = req.body;

    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) return next(userErrors.credencialesInvalidas());

    const passwordMatch = await bcrypt.compare(password, user.password);
    if (!passwordMatch) return next(userErrors.credencialesInvalidas());

    const token = signToken(user);

    res.status(200).json({
      token,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
      },
    });
  } catch (err) {
    next(err);
  }
}

module.exports = { register, login };
