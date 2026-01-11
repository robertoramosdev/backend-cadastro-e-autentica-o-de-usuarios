import bcrypt from 'bcrypt';

export const hash = {
  generate(payload: string) {
    return bcrypt.hash(payload, 10);
  },

  compare(payload: string, hashed: string) {
    return bcrypt.compare(payload, hashed);
  },
};
