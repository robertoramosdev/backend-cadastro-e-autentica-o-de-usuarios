import type { SignOptions } from 'jsonwebtoken';

export const jwtConfig = {
  secret: process.env.JWT_SECRET as string,
  signOptions: {
    expiresIn: '1d',
  } satisfies SignOptions,
};
