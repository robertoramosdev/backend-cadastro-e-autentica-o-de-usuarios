import app from '../src/app';
import request from 'supertest';

describe('Users', () => {
  it('should register a user', async () => {
    const response = await request(app)
      .post('/users/register')
      .send({
        name: 'Eduardo',
        email: `edu_${Date.now()}@test.com`,
        password: '123456',
      });

    expect(response.status).toBe(201);
    expect(response.body).toHaveProperty('id');
    expect(response.body).toHaveProperty('email');
    expect(response.body.email).toContain('@test.com');
  });

  it('should login with valid credentials', async () => {
    const email = `login_${Date.now()}@test.com`;
    const password = '123456';

    await request(app).post('/users/register').send({
      name: 'Login Test',
      email,
      password,
    });

    const response = await request(app)
      .post('/users/login')
      .send({ email, password });

    expect(response.status).toBe(200);
    expect(response.body).toHaveProperty('token');
  });
});
