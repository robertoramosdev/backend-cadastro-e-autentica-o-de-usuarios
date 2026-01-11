import { Router } from 'express';
import { UserController } from './user.controller';

const userRoutes = Router();
const controller = new UserController();

userRoutes.post('/register', controller.register);
userRoutes.post('/login', controller.login);

export { userRoutes };
