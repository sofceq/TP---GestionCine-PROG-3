const userErrors = require("../utils/userErrors");

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validarRegister(req, res, next) {
  const { email, password, name } = req.body;

  if (!name) return next(userErrors.nameRequerido());
  if (!email) return next(userErrors.emailRequerido());
  if (!password) return next(userErrors.passwordRequerido());
  if (!EMAIL_REGEX.test(email)) return next(userErrors.emailInvalido());
  if (password.length < 6) return next(userErrors.passwordCorta());

  next();
}

function validarLogin(req, res, next) {
  const { email, password } = req.body;

  if (!email) return next(userErrors.emailRequerido());
  if (!password) return next(userErrors.passwordRequerido());

  next();
}

module.exports = { validarRegister, validarLogin };
