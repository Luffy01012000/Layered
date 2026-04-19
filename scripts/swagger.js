import swaggerAutogen from 'swagger-autogen';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const doc = {
  info: {
    title: 'API',
    description: 'Auto-generated API documentation using swagger-autogen',
    version: '1.0.0',
  },
  host: 'localhost:4001',
  schemes: ['http'],
  securityDefinitions: {
    bearerAuth: {
      type: 'apiKey',
      name: 'Authorization',
      in: 'header',
      description: 'Enter your bearer token in the format: Bearer <token>',
    },
  },
};

const outputFile = path.join(__dirname, '../swagger-output.json');
const endpointsFiles = [path.join(__dirname, '../src/app.js')];

swaggerAutogen(outputFile, endpointsFiles, doc).then(() => {
  console.log('Swagger documentation generated successfully');
});
