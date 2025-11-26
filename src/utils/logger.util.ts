import { createLogger, format, transports } from "winston";
import DailyRotateFile from "winston-daily-rotate-file";
import path from "path";

const activityRotateTransport = new DailyRotateFile({
  filename: path.join("storage/logs/activity", "activity-%DATE%.log"),
  datePattern: "YYYY-MM-DD",
  maxFiles: "14d", // simpan 14 hari
});

const appRotateTransport = new DailyRotateFile({
  filename: path.join("storage/logs/app", "app-%DATE%.log"),
  datePattern: "YYYY-MM-DD",
  maxFiles: "14d", // simpan 14 hari
});

const appLogger = createLogger({
  level: "info",
  format: format.combine(
    format.timestamp(),
    format.printf(
      ({ timestamp, level, message }) =>
        `${timestamp} [${level.toUpperCase()}] ${message}`
    )
  ),
  transports: [
    appRotateTransport,
    // optional: juga log ke console saat development
    new transports.Console(),
  ],
});

const activityLogger = createLogger({
  level: "info",
  format: format.combine(
    format.timestamp(),
    format.printf(
      ({ timestamp, level, message }) =>
        `${timestamp} [${level.toUpperCase()}] ${message}`
    )
  ),
  transports: [
    activityRotateTransport,
    // optional: juga log ke console saat development
    new transports.Console(),
  ],
});

export { appLogger, activityLogger };
