const fs = require("fs");

const filename = Date.now();

exports.logger = {
  logLevel: 0,
  writeToFile: true,

  writeInFile: function (message) {
    fs.writeFileSync(`./logs/${filename}.log`, `${message}\n`, { flag: "a" });
  },

  getTimeString: function () {
    const now = new Date();

    return `${now.toLocaleDateString()} ${now.toLocaleTimeString()} ${now.getMilliseconds()}ms`;
  },

  debug: function (message) {
    if (this.logLevel <= 0) {
      const log = `\x1b[90m[debug] | ${this.getTimeString()} | ${message}\x1b[0m`;
      console.debug(log);

      if (this.writeToFile) {
        this.writeInFile(log);
      }
    }
  },
  info: function (message) {
    if (this.logLevel <= 1) {
      const log = `\x1b[36m[info] | ${this.getTimeString()} | ${message}\x1b[0m`;
      console.info(log);

      if (this.writeToFile) {
        this.writeInFile(log);
      }
    }
  },
  warning: function (message) {
    if (this.logLevel <= 2) {
      // `\x1b[35m[warning] | ${this.getTimeString()} | ${message}\x1b[0m`,
      const log = `\x1b[33m[warning] | ${this.getTimeString()} | ${message}\x1b[0m`;
      console.warn(log);

      if (this.writeToFile) {
        this.writeInFile(log);
      }
    }
  },
  error: function (message) {
    if (this.logLevel <= 3) {
      const log = `\x1b[31m[error] | ${this.getTimeString()} | ${message}\x1b[0m`;
      console.error(log);

      if (this.writeToFile) {
        this.writeInFile(log);
      }
    }
  },
  critical: function (message) {
    if (this.logLevel <= 4) {
      // `\x1b[33m[critical] | ${this.getTimeString()} | ${message}\x1b[0m`,
      const log = `\x1b[35m[critical] | ${this.getTimeString()} | ${message}\x1b[0m`;
      console.error(log);

      if (this.writeToFile) {
        this.writeInFile(log);
      }
    }
  },
};
