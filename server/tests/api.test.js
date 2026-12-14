require('dotenv').config();
const mongoose = require('mongoose');
const request = require('supertest');
const app = require('../src/app');

let alice, bob, incidentId;
const register = async (name) =>
  (await request(app).post('/api/auth/register')
    .send({ name, email: `${name}@test.com`, password: 'secret123' })).body.token;
const as = (token) => ({ Authorization: `Bearer ${token}` });

beforeAll(async () => {
  await mongoose.connect(process.env.MONGO_URI, { dbName: 'opsdesk_test' }); // separate test database
  await mongoose.connection.dropDatabase();
  await mongoose.model('User').createIndexes();
  alice = await register('alice');
  bob = await register('bob');
}, 30000);

afterAll(async () => {
  await mongoose.connection.dropDatabase();
  await mongoose.disconnect();
});

test('rejects requests without a token', async () => {
  expect((await request(app).get('/api/incidents')).status).toBe(401);
});

test('rejects a duplicate email', async () => {
  const res = await request(app).post('/api/auth/register')
    .send({ name: 'x', email: 'alice@test.com', password: 'secret123' });
  expect(res.status).toBe(409);
});

test('validates the title', async () => {
  const res = await request(app).post('/api/incidents').set(as(alice)).send({ title: '  ' });
  expect(res.status).toBe(400);
});

test('creates an incident', async () => {
  const res = await request(app).post('/api/incidents').set(as(alice))
    .send({ title: 'API down', severity: 'critical' });
  expect(res.status).toBe(201);
  incidentId = res.body._id;
});

test('hides an incident from another user', async () => {
  const res = await request(app).get(`/api/incidents/${incidentId}`).set(as(bob));
  expect(res.status).toBe(404);
});

test('another user cannot update my incident', async () => {
  const res = await request(app)
    .patch(`/api/incidents/${incidentId}`)
    .set(as(bob))
    .send({ title: 'Hacked title' });
  expect(res.status).toBe(404);
});

test('another user cannot delete my incident', async () => {
  const res = await request(app)
    .delete(`/api/incidents/${incidentId}`)
    .set(as(bob));
  expect(res.status).toBe(404);
});
