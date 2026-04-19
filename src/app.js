import express from 'express';
import config from './config/index.js';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import compression from 'compression';
import rateLimit from 'express-rate-limit';
import hpp from 'hpp';
// import mongoSanitize from "express-mongo-sanitize";
// import xss from "xss-clean";
import cookieParser from 'cookie-parser';
import { errorHandler, notFound } from './middlewares/errorHandler.js';
import apiRoutes from './routes/index.js';
import swaggerDocsInit from './utils/swagger.js';

const app = express();

// Security middleware
app.use(helmet());
app.use(cors(config.CORS));
app.use(morgan(config.NODE_ENV === 'development' ? 'dev' : 'combined'));
app.use(compression());
app.use(hpp());
// app.use(mongoSanitize());
// app.use(xss());
app.use(cookieParser());

// Rate limiting
const limiter = rateLimit(config.RATE_LIMIT);
app.use(`${config.API.prefix}/${config.API.version}`, limiter);

// Routes
app.use(`${config.API.prefix}/${config.API.version}`, apiRoutes);
// Swagger Documentation
swaggerDocsInit(app, Number(config.PORT));

// Error handling
app.use(notFound);
app.use(errorHandler);

export default app;
