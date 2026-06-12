import winston from "winston";
import { MongoDB } from "winston-mongodb"
import DailyRotateFile from "winston-daily-rotate-file";
import { getCoRelationID } from "../utilities/asyncLocalStorage.js";
import {serverConfig} from "./index.js";

export const logger = winston.createLogger({
  format: winston.format.combine(
    winston.format.timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
    winston.format.json(),
    winston.format.printf(({ timestamp, level, message, coReationId, ...data }) => {
      const output = {
        timestamp,
        level,
        message,
        coReationId: getCoRelationID(),
        ...data
      }
      return JSON.stringify(output)
    })
  ),
  transports: [
    new winston.transports.Console(),
    new DailyRotateFile({
      dirname: "./logs",
      filename: "%DATE%.log",
      datePattern: "YYYY-MM-DD",
      maxFiles: "14d",
      zippedArchive: true,
      maxsize: "20m",
    }),
    new MongoDB({
      db:  `${serverConfig.mongodbUri}/${serverConfig.dbName}`,
      collection: "logs",
      level: "info",
      tryReconnect: true,
    })
  ]
})