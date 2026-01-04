const fs = require('fs/promises');
const path = require('path');

const DATA_FILE = path.join(__dirname, '../data/budgets.json');

const readData = async () => {
  const data = await fs.readFile(DATA_FILE, 'utf-8');
  return JSON.parse(data);
};

const writeData = async (data) => {
  await fs.writeFile(DATA_FILE, JSON.stringify(data, null, 2));
};

const findAll = async (userId) => {
  const data = await readData();
  if (userId) {
    return data.budgets.filter(b => b.userId === userId);
  }
  return data.budgets;
};

const findById = async (id) => {
  const data = await readData();
  return data.budgets.find(b => b.id === id);
};

const findByUserAndMonth = async (userId, month, year) => {
  const data = await readData();
  return data.budgets.find(b => b.userId === userId && b.month === month && b.year === year);
};

const create = async (budgetData) => {
  const data = await readData();
  const newBudget = {
    id: Date.now().toString(),
    ...budgetData,
    createdAt: new Date().toISOString()
  };
  data.budgets.push(newBudget);
  await writeData(data);
  return newBudget;
};

const update = async (id, updates) => {
  const data = await readData();
  const index = data.budgets.findIndex(b => b.id === id);
  if (index === -1) return null;
  
  data.budgets[index] = { ...data.budgets[index], ...updates, updatedAt: new Date().toISOString() };
  await writeData(data);
  return data.budgets[index];
};

const remove = async (id) => {
  const data = await readData();
  const index = data.budgets.findIndex(b => b.id === id);
  if (index === -1) return false;
  
  data.budgets.splice(index, 1);
  await writeData(data);
  return true;
};

module.exports = {
  findAll,
  findById,
  findByUserAndMonth,
  create,
  update,
  remove
};

