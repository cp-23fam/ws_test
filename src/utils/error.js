const { logger } = require("./logger");

exports.errorHandler = (err, req, res, next) => {
  logger.warning(err.message);

  res.render("404.ejs", {
    errorCode: err.statusCode,
    errorMessage: err.message,
  });
};

exports.sendError = (message, status) => {
  const error = new Error(message);
  error.statusCode = status;
  throw error;
};
