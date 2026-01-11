import { eq } from 'drizzle-orm';
import { db } from '../../db';
import { users } from '../../db/schema';

export class UserRepository {
  async findByEmail(email: string) {
    return db.query.users.findFirst({
      where: eq(users.email, email),
    });
  }

  async create(data: typeof users.$inferInsert) {
    const [user] = await db.insert(users).values(data).returning();
    return user;
  }
}
