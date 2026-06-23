const jwt = require("jsonwebtoken");

/**
 * Verifica un JWT y devuelve su payload decodificado.
 * Lanza si el token es inválido o expiró (lo captura authMiddleware).
 */
function verifyToken(token) {
  return jwt.verify(token, process.env.JWT_SECRET);
}

module.exports = verifyToken;
