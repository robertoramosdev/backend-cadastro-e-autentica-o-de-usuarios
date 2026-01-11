import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { UserRepository } from './user.repository';
import { AppError } from '../../shared/errors/AppError';
import { jwtConfig } from '../../config/jwt';

export class UserService {
  private readonly repo = new UserRepository();

  async register(data: any) {
    const exists = await this.repo.findByEmail(data.email);
    if (exists) throw new AppError('Email já cadastrado');

    const password = await bcrypt.hash(data.password, 10);
    return this.repo.create({ ...data, password });
  }

  async login(email: string, password: string) {
    const user = await this.repo.findByEmail(email);
    if (!user) throw new AppError('Credenciais inválidas', 401);

    const valid = await bcrypt.compare(password, user.password);
    if (!valid) throw new AppError('Credenciais inválidas', 401);

    const token = jwt.sign(
      { sub: user.id },
      jwtConfig.secret,
      jwtConfig.signOptions
    );

    return { token };
  }
}
