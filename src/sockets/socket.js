const server = require("../index");
const Message = require("../models/message");
const { logger } = require("../utils/logger");
const { WebSocketServer } = require("ws");

const clients = new Set();

const wss = new WebSocketServer({ server, clientTracking: true });

wss.on("connection", async function connection(ws) {
  clients.add(ws);
  logger.debug("New client connected");

  const messages = await Message.find({});
  logger.debug(`found ${messages.length} message(s) on new client connection`);

  for (const message of messages) {
    ws.send(message.content);
  }

  ws.on("message", function message(data) {
    const messageText = data.toString();
    logger.info("Recieved: " + messageText);

    Message.insertOne({ content: messageText });
    ws.send(messageText);

    broadcast(messageText, ws);
  });

  ws.on("pong", function heartbeat() {
    ws.isAlive = true;
  });

  ws.on("close", function close() {
    logger.debug("Client disconnected");
    clients.delete(ws);
  });

  ws.isAlive = true;
});

const interval = setInterval(() => {
  wss.clients.forEach(function each(ws) {
    if (ws.isAlive === false) {
      logger.debug("Terminated innactive client connection");
      return ws.terminate();
    }

    ws.isAlive = false;
    ws.ping();
  });
}, 30000);

function broadcast(message, sender = null) {
  clients.forEach((client) => {
    if (client !== sender && client.readyState === client.OPEN) {
      try {
        client.send(message);
        logger.debug(`Sent ${message} from broadcast`);
      } catch (e) {
        logger.error("Couldn't broadcast to client: " + e);
        clients.delete(client);
      }
    }
  });
}

wss.on("close", function close() {
  clearInterval(interval);
  logger.info("Closing WebsocketServer");
});
