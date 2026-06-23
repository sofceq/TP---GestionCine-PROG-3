/**
 * Middleware de manejo de errores centralizado.
 * Captura tanto AppError (errores de negocio, con statusCode propio)
 * como errores inesperados (bugs, fallos de Prisma, etc).
 */
function errorHandler(err, req, res, next) {
  console.error(err);

  const statusCode = err.statusCode || 500;
  const message = err.isOperational
    ? err.message
    : "Error interno del servidor";

  res.status(statusCode).json({ error: message });
}

module.exports = errorHandler;
