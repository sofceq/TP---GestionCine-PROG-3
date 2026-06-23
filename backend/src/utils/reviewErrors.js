const AppError = require("./AppError");

const reviewErrors = {
  ratingRequerido: () => new AppError("La calificación (rating) es requerida", 400),
  ratingInvalido: () => new AppError("El rating debe ser un número entero entre 1 y 5", 400),
  peliculaNoExiste: () => new AppError("La película que querés reseñar no existe", 404),
  yaExisteReview: () => new AppError("Ya dejaste una reseña para esta película", 409),
  noEncontrada: () => new AppError("Reseña no encontrada", 404),
  sinPermiso: () => new AppError("No podés modificar una reseña que no es tuya", 403),
};

module.exports = reviewErrors;
