import swaggerUi from 'swagger-ui-express';
import logger from './logger.js';

import * as fs from 'fs';
import * as path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

function swaggerDocsInit(app, port = 4001) {
  // Try to load swagger-autogen output if it exists
  let autogenDocs = null;
  try {
    const autogenPath = path.join(__dirname, '../..', 'swagger-output.json');
    if (fs.existsSync(autogenPath)) {
      autogenDocs = JSON.parse(fs.readFileSync(autogenPath, 'utf8'));
    } else {
      logger.warn(`swagger-output.json not found at ${autogenPath}`);
    }
  } catch (error) {
    console.error('Failed to load swagger-output.json', error);
  }

  app.use('/docs', swaggerUi.serve, swaggerUi.setup(autogenDocs));
  console.info(`Swagger docs initialized at http://localhost:${port}/docs`);

  // Docs in JSON format
  app.get('/api-docs.json', (_req, res) => {
    res.setHeader('Content-Type', 'application/json');
    res.send(autogenDocs);
  });
  console.info(`Swagger docs in JSON format initialized at http://localhost:${port}/api-docs.json`);
}

export default swaggerDocsInit;
