import winston from "winston";
import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";

// ESM replacement for __dirname
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Ensure logs directory exists
const logDir = path.join(__dirname, "../logs");
if (!fs.existsSync(logDir)) {
  fs.mkdirSync(logDir, { recursive: true });
}

// Daily log file
const logFile = path.join(
  logDir,
  `test-log-${new Date().toISOString().split("T")[0]}.log`
);

const logger = winston.createLogger({
  // "silly" includes all levels above it
  level: "silly",
  levels: winston.config.npm.levels, // { error:0, warn:1, info:2, http:3, verbose:4, debug:5, silly:6 }
  format: winston.format.combine(
    winston.format.timestamp({ format: "YYYY-MM-DD HH:mm:ss" }),
    winston.format.colorize(), // makes console logs colorful
    winston.format.printf(
      ({ timestamp, level, message }) =>
        `[${timestamp}] [${level.toUpperCase()}]: ${message}`
    )
  ),
  transports: [
    new winston.transports.Console(),
    new winston.transports.File({ filename: logFile }),
  ],
});

export { logger, logFile };
