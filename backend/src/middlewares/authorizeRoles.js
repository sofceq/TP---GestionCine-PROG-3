const userErrors = require("../utils/userErrors");

/**
 * Middleware de autorización por rol.
 * Debe usarse después de authMiddleware, ya que depende de req.user.
 *
 * Uso: authorizeRoles('admin', 'superadmin')
 */
function authorizeRoles(...rolesPermitidos) {
  return (req, res, next) => {
    if (!req.user || !rolesPermitidos.includes(req.user.role)) {
      return next(userErrors.sinPermiso());
    }
    next();
  };
}

module.exports = authorizeRoles;
