const { logger } = require("../utils/logger");

exports.logRoutes = (req, res, next) => {
  logger.info(`[${req.method}] ${req.url}`);
  next();
};
