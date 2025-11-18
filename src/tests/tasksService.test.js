const tasksService = require('../services/tasksService');
const prisma = require('../prismaClient');

jest.mock('../prismaClient', () => ({
  task: {
    create: jest.fn(),
    findMany: jest.fn(),
    findUnique: jest.fn(),
    update: jest.fn(),
    delete: jest.fn()
  }
}));

describe('tasksService', () => {
  afterEach(() => jest.clearAllMocks());

  test('create should call prisma.create and return task', async () => {
    prisma.task.create.mockResolvedValue({ id: 1, title: 'a', description: '', status: 'pending' });
    const result = await tasksService.create({ title: 'a', description: '' });
    expect(prisma.task.create).toHaveBeenCalled();
    expect(result.id).toBe(1);
  });

  test('findAll returns list', async () => {
    prisma.task.findMany.mockResolvedValue([{ id: 1, title: 'a' }]);
    const res = await tasksService.findAll();
    expect(res.length).toBe(1);
  });

  test('findById returns item', async () => {
    prisma.task.findUnique.mockResolvedValue({ id: 1, title: 'a' });
    const res = await tasksService.findById(1);
    expect(res.id).toBe(1);
  });

  test('update returns null when prisma.update throws (not found)', async () => {
    prisma.task.update.mockImplementation(() => { throw new Error('Not found'); });
    const res = await tasksService.update(999, { title: 'x' });
    expect(res).toBeNull();
  });

  test('remove returns false when delete throws', async () => {
    prisma.task.delete.mockImplementation(() => { throw new Error('not found'); });
    const res = await tasksService.remove(999);
    expect(res).toBe(false);
  });
});
