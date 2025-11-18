const prisma = require('../prismaClient');

async function create({ title, description }) {
  const task = await prisma.task.create({
    data: { title, description, status: 'pending' }
  });
  return task;
}

async function findAll() {
  return prisma.task.findMany({ orderBy: { createdAt: 'desc' } });
}

async function findById(id) {
  return prisma.task.findUnique({ where: { id } });
}

async function update(id, { title, description, status }) {
  const data = {};
  if (title !== undefined) data.title = title;
  if (description !== undefined) data.description = description;
  if (status !== undefined) data.status = status;
  try {
    const updated = await prisma.task.update({ where: { id }, data });
    return updated;
  } catch (e) {
    return null;
  }
}

async function remove(id) {
  try {
    await prisma.task.delete({ where: { id } });
    return true;
  } catch (e) {
    return false;
  }
}

module.exports = { create, findAll, findById, update, remove };
