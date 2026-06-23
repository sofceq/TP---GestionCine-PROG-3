const AppError = require("../utils/AppError");

/**
 * Middleware genérico: verifica que los campos indicados estén
 * presentes (y no vacíos) en req.body.
 *
 * Uso: validateFields(['title', 'year'])
 */
function validateFields(requiredFields = []) {
  return (req, res, next) => {
    const faltantes = requiredFields.filter((field) => {
      const value = req.body[field];
      return value === undefined || value === null || value === "";
    });

    if (faltantes.length > 0) {
      return next(
        new AppError(`Faltan los siguientes campos: ${faltantes.join(", ")}`, 400)
      );
    }

    next();
  };
}

module.exports = validateFields;
