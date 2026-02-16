require("dotenv").config({ quiet: true });
require("./config/env");

const express = require("express");
const { createServer } = require("http");
const { errorHandler, sendError } = require("./utils/error");
const { logger } = require("./utils/logger");
const mongoose = require("mongoose");

const app = express();
const server = createServer(app);
module.exports = server;

const message = require("./routes/message");
const { logRoutes } = require("./middleware/logger");

app.use(express.static("public"));
app.set("view engine", "ejs");

app.use(logRoutes);
app.use("/message", message);

app.all("/*splat", (req, res) => {
  sendError(`Could not access ${req.url}`, 404);
});

app.use(errorHandler);
require("./sockets/socket");

logger.logLevel = process.env["LOG_LEVEL"];
mongoose.connect(process.env["MONGO_CONNECTION_STRING"]);

server.listen(process.env["PORT"], () => {
  console.log(`Running on http://localhost:${process.env["PORT"]}`);
});
