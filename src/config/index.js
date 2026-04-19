import { config } from 'dotenv';
config();

// export default {
//     PORT: process.env.PORT,
//     DATABASE_URL: process.env.DATABASE_URL
// }

const CONFIG = {
  PORT: process.env.PORT,
  NODE_ENV: process.env.NODE_ENV,
  DATABASE_URL: process.env.MONGODB_URI,
  JWT_SECRET: process.env.JWT_SECRET,
  JWT_EXPIRES_IN: process.env.JWT_EXPIRES_IN,
  API: {
    prefix: process.env.API_PREFIX || '/api',
    version: process.env.API_VERSION || 'v1',
  },
  CORS: {
    origin: process.env.NODE_ENV === 'development' ? '*' : process.env.CORS_ORIGIN,
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    credentials: true,
  },
  RATE_LIMIT: {
    windowMs: (process.env.RATE_LIMIT_WINDOW_MS || 15) * 60 * 1000, // 15 minutes
    max: process.env.RATE_LIMIT_MAX || 100, // limit each IP to 100 requests per windowMs
  },
};

export default CONFIG;
