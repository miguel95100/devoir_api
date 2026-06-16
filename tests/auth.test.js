const request = require('supertest');
const { init, stop } = require('./helpers/testApp');
const mongoose = require('mongoose');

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

describe('Auth routes', () => {
  test('Register -> should redirect after successful registration and set session cookie', async () => {
    const agent = request.agent(app);
    const res = await agent
      .post('/auth/register')
      .send({ email: 'test@example.com', username: 'testuser', password: 'P@ssw0rd' });

    expect([302, 303]).toContain(res.status);
    expect(res.headers['set-cookie']).toBeDefined();
  });

  test('Login -> should login with correct credentials', async () => {
    const agent = request.agent(app);
    // register first
    await agent.post('/auth/register').send({ email: 'login@example.com', username: 'loginuser', password: 'P@ssw0rd' });

    const res = await agent.post('/auth/login').send({ email: 'login@example.com', password: 'P@ssw0rd' });
    expect([302, 303]).toContain(res.status);
    expect(res.headers['set-cookie']).toBeDefined();
  });

  test('Logout -> should clear session', async () => {
    const agent = request.agent(app);
    await agent.post('/auth/register').send({ email: 'out@example.com', username: 'outuser', password: 'P@ssw0rd' });
    const resLogout = await agent.post('/auth/logout');
    expect([302, 303]).toContain(resLogout.status);
  });
});
