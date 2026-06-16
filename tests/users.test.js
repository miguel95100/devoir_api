const request = require('supertest');
const { init, stop } = require('./helpers/testApp');

let app;
let mongod;

beforeAll(async () => {
  const res = await init();
  app = res.app;
  mongod = res.mongod;
});

afterAll(async () => {
  await stop(mongod);
});

describe('Users API', () => {
  test('Create user -> POST /users', async () => {
    const res = await request(app)
      .post('/users')
      .send({ username: 'u1', email: 'u1@example.com', password: 'P@ssw0rd', name: 'User One' })
      .set('Accept', 'application/json');

    expect(res.status).toBe(201);
    expect(res.body).toHaveProperty('success', true);
    expect(res.body.data).toHaveProperty('email', 'u1@example.com');
  });

  test('Get users -> GET /users', async () => {
    const res = await request(app).get('/users').set('Accept', 'application/json');
    expect(res.status).toBe(200);
    expect(res.body).toHaveProperty('success', true);
    expect(res.body.data).toHaveProperty('users');
  });

  test('Get by email -> GET /users/:email', async () => {
    const res = await request(app).get('/users/u1@example.com').set('Accept', 'application/json');
    expect(res.status).toBe(200);
    expect(res.body.data).toHaveProperty('email', 'u1@example.com');
  });

  test('Update user -> PUT /users/:email', async () => {
    const res = await request(app)
      .put('/users/u1@example.com')
      .send({ name: 'User One Updated' })
      .set('Accept', 'application/json');

    expect(res.status).toBe(200);
    expect(res.body.data).toHaveProperty('name', 'User One Updated');
  });

  test('Delete user -> DELETE /users/:email', async () => {
    const res = await request(app).delete('/users/u1@example.com').set('Accept', 'application/json');
    expect(res.status).toBe(200);
    expect(res.body).toHaveProperty('success', true);
  });
});
