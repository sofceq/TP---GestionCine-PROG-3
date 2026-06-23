const verifyToken = require("../auth/verifyToken");
const AppError = require("../utils/AppError");

/**
 * Middleware de autenticación. valida el header Authorization: Bearer <token>
 * y deja el payload decodificado en req.user = { userId, email, role }
 */
function authMiddleware(req, res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return next(new AppError("Token de acceso requerido", 401));
  }

  const token = authHeader.split(" ")[1];

  try {
    req.user = verifyToken(token);
    next();
  } catch (err) {
    return next(new AppError("Token inválido o expirado", 401));
  }
}

module.exports = authMiddleware;
