import util from 'node:util';
import 'winston-mongodb';
import { createLogger, format, transports } from 'winston';
import config from '../config/index.js';
import { EApplicationEnvironment } from '../constants/application.js';
import path from 'node:path';
import { fileURLToPath } from 'url';
import { red, blue, yellow, green, magenta } from 'colorette';

const __filename = fileURLToPath(import.meta.url);
const colorizeLevel = (level) => {
  switch (level) {
    case 'ERROR':
      return red(level);
    case 'INFO':
      return blue(level);
    case 'WARN':
      return yellow(level);
    default:
      return level;
  }
};

const consoleLogFormat = format.printf((info) => {
  const { level, message, timestamp, meta = {} } = info;

  const customLevel = colorizeLevel(level.toUpperCase());
  const customTimestamp = green(timestamp);

  const customMessage = message;

  const customMeta = util.inspect(meta, {
    showHidden: false,
    depth: null,
    colors: true,
  });

  const customLog = `${customLevel} [${customTimestamp}] ${customMessage}\n${magenta('META')} ${customMeta}\n`;

  return customLog;
});

const consoleTransport = () => {
  if (config.NODE_ENV === EApplicationEnvironment.DEVELOPMENT) {
    return [
      new transports.Console({
        level: 'info',
        format: format.combine(format.timestamp(), consoleLogFormat),
      }),
    ];
  }

  return [];
};

const fileLogFormat = format.printf((info) => {
  const { level, message, timestamp, meta = {} } = info;

  const logMeta = {};

  for (const [key, value] of Object.entries(meta)) {
    if (value instanceof Error) {
      logMeta[key] = {
        name: value.name,
        message: value.message,
        trace: value.stack || '',
      };
    } else {
      logMeta[key] = value;
    }
  }

  const logData = {
    level: level.toUpperCase(),
    message,
    timestamp,
    meta: logMeta,
  };

  return JSON.stringify(logData, null, 4);
});

const FileTransport = () => {
  return [
    new transports.File({
      filename: path.join(process.cwd(), 'logs', `${config.NODE_ENV}.log`),
      level: 'info',
      format: format.combine(format.timestamp(), fileLogFormat),
    }),
  ];
};

const MongodbTransport = () => {
  return [
    new transports.MongoDB({
      level: 'info',
      db: config.DATABASE_URL,
      metaKey: 'meta',
      expireAfterSeconds: 3600 * 24 * 30,
      options: {
        useUnifiedTopology: true,
      },
      collection: 'application-logs',
    }),
  ];
};

export default createLogger({
  defaultMeta: {
    meta: {},
  },
  transports: [...FileTransport(), ...MongodbTransport(), ...consoleTransport()],
});
