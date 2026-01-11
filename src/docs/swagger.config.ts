import swaggerUi from 'swagger-ui-express';
import swaggerDocument from './swagger.json';
import type { Express } from 'express';

export function setupDocs(app: Express) {
  app.use('/docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));
}
