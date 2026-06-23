const AppError = require("./AppError");

const movieErrors = {
  camposObligatorios: () => new AppError("Todos los campos son obligatorios", 400),
  noEncontrada: () => new AppError("Película no encontrada", 404),
  sinPermiso: () => new AppError("No podés modificar una película que no es tuya", 403),
  generoInvalido: () => new AppError("El género indicado no existe", 400),
};

module.exports = movieErrors;
