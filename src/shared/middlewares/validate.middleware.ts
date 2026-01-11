import { ZodSchema } from 'zod';
import { Request, Response, NextFunction } from 'express';

export const validate =
  (schema: ZodSchema) =>
  (req: Request, _: Response, next: NextFunction) => {
    schema.parse(req.body);
    next();
  };
