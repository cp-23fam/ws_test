const Message = require("../models/message");
const { logger } = require("../utils/logger");

exports.get = async (req, res) => {
  const messages = await Message.find({});
  logger.debug(`found ${messages.length} messages(s)`);

  res.status(200).json(messages);
};

exports.wipe = async (req, res) => {
  await Message.deleteMany({});
  logger.debug("Messages wiped");

  logger.debug("Redirecting to /");
  res.redirect("/");
};
