import { Request, Response } from 'express';
import { UserService } from './user.service';

export class UserController {
  private service = new UserService();

  register = async (req: Request, res: Response) => {
    const user = await this.service.register(req.body);
    res.status(201).json(user);
  };

  login = async (req: Request, res: Response) => {
    const token = await this.service.login(
      req.body.email,
      req.body.password
    );
    res.json(token);
  };
}
