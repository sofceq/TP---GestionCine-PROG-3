const movieErrors = require("../utils/movieErrors");

function validarMovie(req, res, next) {
  const { title, director, year, duration, synopsis, genreId } = req.body;

  if (!title || !director || !year || !duration || !synopsis || !genreId) {
    return next(movieErrors.camposObligatorios());
  }

  next();
}

module.exports = { validarMovie };
