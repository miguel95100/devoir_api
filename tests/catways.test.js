const request = require('supertest');
const { init, stop } = require('./helpers/testApp');

let app;
let mongod;
let createdId;

beforeAll(async () => {
  const res = await init();
  app = res.app;
  mongod = res.mongod;
});

afterAll(async () => {
  await stop(mongod);
});

describe('Catways API', () => {
  test('Create catway -> POST /catways', async () => {
    const res = await request(app)
      .post('/catways')
      .send({ catwayNumber: 200, catwayType: 'long', catwayState: 'available' })
      .set('Accept', 'application/json');

    expect(res.status).toBe(201);
    expect(res.body).toHaveProperty('success', true);
    expect(res.body.data).toHaveProperty('catwayNumber', 200);
    createdId = res.body.data._id;
  });

  test('Get all -> GET /catways', async () => {
    const res = await request(app).get('/catways').set('Accept', 'application/json');
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body.data)).toBe(true);
  });

  test('Get by id -> GET /catways/:id', async () => {
    const res = await request(app).get(`/catways/${createdId}`).set('Accept', 'application/json');
    expect(res.status).toBe(200);
    expect(res.body.data).toHaveProperty('catwayNumber', 200);
  });

  test('Update state -> PUT /catways/:id', async () => {
    const res = await request(app)
      .put(`/catways/${createdId}`)
      .send({ catwayState: 'occupied' })
      .set('Accept', 'application/json');

    expect(res.status).toBe(200);
    expect(res.body.data).toHaveProperty('catwayState', 'occupied');
  });

  test('Delete -> DELETE /catways/:id', async () => {
    const res = await request(app).delete(`/catways/${createdId}`).set('Accept', 'application/json');
    expect(res.status).toBe(200);
    expect(res.body).toHaveProperty('success', true);
  });
});
