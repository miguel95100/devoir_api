const request = require('supertest');
const { init, stop } = require('./helpers/testApp');

let app;
let mongod;
let catwayId;
let reservationId;

beforeAll(async () => {
  const res = await init();
  app = res.app;
  mongod = res.mongod;
});

afterAll(async () => {
  await stop(mongod);
});

describe('Reservations API (nested)', () => {
  test('Create catway to attach reservations', async () => {
    const res = await request(app)
      .post('/catways')
      .send({ catwayNumber: 300, catwayType: 'short', catwayState: 'available' })
      .set('Accept', 'application/json');
    expect(res.status).toBe(201);
    catwayId = res.body.data._id;
  });

  test('Create reservation -> POST /catways/:catwayId/reservations', async () => {
    const res = await request(app)
      .post(`/catways/${catwayId}/reservations`)
      .send({ clientName: 'Client A', boatName: 'Boat A', startDate: '2026-07-01T09:00:00.000Z', endDate: '2026-07-04T18:00:00.000Z' })
      .set('Accept', 'application/json');

    expect(res.status).toBe(201);
    expect(res.body).toHaveProperty('success', true);
    reservationId = res.body.data._id;
  });

  test('Get all reservations for catway -> GET /catways/:catwayId/reservations', async () => {
    const res = await request(app).get(`/catways/${catwayId}/reservations`).set('Accept', 'application/json');
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body.data)).toBe(true);
  });

  test('Get reservation by id -> GET /catways/:catwayId/reservations/:reservationId', async () => {
    const res = await request(app).get(`/catways/${catwayId}/reservations/${reservationId}`).set('Accept', 'application/json');
    expect(res.status).toBe(200);
    expect(res.body.data).toHaveProperty('_id', reservationId);
  });

  test('Update reservation -> PUT /catways/:catwayId/reservations/:reservationId', async () => {
    const res = await request(app)
      .put(`/catways/${catwayId}/reservations/${reservationId}`)
      .send({ clientName: 'Client A Updated' })
      .set('Accept', 'application/json');

    expect(res.status).toBe(200);
    expect(res.body.data).toHaveProperty('clientName', 'Client A Updated');
  });

  test('Delete reservation -> DELETE /catways/:catwayId/reservations/:reservationId', async () => {
    const res = await request(app).delete(`/catways/${catwayId}/reservations/${reservationId}`).set('Accept', 'application/json');
    expect(res.status).toBe(200);
    expect(res.body).toHaveProperty('success', true);
  });
});

describe('Reservations API (protected global)', () => {
  test('POST /reservations requires auth', async () => {
    const res = await request(app)
      .post('/reservations')
      .send({ catwayId: catwayId, startDate: '2026-08-01T09:00:00.000Z', endDate: '2026-08-02T18:00:00.000Z' })
      .set('Accept', 'application/json');
    // should redirect to login because middleware redirects to login when not authenticated
    expect([302, 303, 401]).toContain(res.status);
  });
});
