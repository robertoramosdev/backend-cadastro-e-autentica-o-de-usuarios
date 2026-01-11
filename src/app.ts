import express from 'express';
import { routes } from './routes';
import { errorMiddleware } from './shared/middlewares/error.middleware';
import { setupDocs } from './docs/swagger.config';

const app = express();

app.use(express.json());

setupDocs(app);

app.use(routes);
app.use(errorMiddleware);

export default app;
