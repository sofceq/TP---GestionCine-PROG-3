const reviewErrors = require("../utils/reviewErrors");

function validarReview(req, res, next) {
  const { rating } = req.body;

  if (rating === undefined || rating === null) {
    return next(reviewErrors.ratingRequerido());
  }

  const ratingNum = Number(rating);
  if (!Number.isInteger(ratingNum) || ratingNum < 1 || ratingNum > 5) {
    return next(reviewErrors.ratingInvalido());
  }

  next();
}

module.exports = { validarReview };
