const { logger } = require("../utils/logger");

const mode = process.env["NODE_ENV"];

if (mode === undefined) {
  mode = "production";
}

if (process.env["LOG_LEVEL"] === undefined) {
  process.env["LOG_LEVEL"] = mode == "devlopment" ? 0 : 2;
}

if (process.env["PORT"] === undefined) {
  process.env["PORT"] = 3000;
}

process.on("SIGINT", function () {
  logger.info("Exiting App");

  process.exit();
});
