const request = require('supertest');
const app = require('../app');
const tasksService = require('../services/tasksService');

jest.mock('../services/tasksService');

describe('tasksController (integration-lite)', () => {
  afterEach(() => jest.clearAllMocks());

  test('POST /tasks creates task', async () => {
    tasksService.create.mockResolvedValue({ id: 1, title: 'Hello' });
    const res = await request(app)
      .post('/tasks')
      .send({ title: 'Hello' })
      .expect(201);
    expect(res.body.title).toBe('Hello');
  });

  test('GET /tasks returns list', async () => {
    tasksService.findAll.mockResolvedValue([{ id: 1, title: 'x' }]);
    const res = await request(app).get('/tasks').expect(200);
    expect(Array.isArray(res.body)).toBe(true);
  });
});
