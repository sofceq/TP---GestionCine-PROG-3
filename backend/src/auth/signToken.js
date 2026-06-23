const jwt = require("jsonwebtoken");

/**
 * Genera un JWT para un usuario autenticado.
 * Incluye el rol para que authorizeRoles pueda usarlo sin ir a la BD.
 */
function signToken(user) {
  return jwt.sign(
    { userId: user.id, email: user.email, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: "7d" }
  );
}

module.exports = signToken;
