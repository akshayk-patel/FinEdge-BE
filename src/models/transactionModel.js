const fs = require('fs/promises');
const path = require('path');

const DATA_FILE = path.join(__dirname, '../data/transactions.json');

const readData = async () => {
  const data = await fs.readFile(DATA_FILE, 'utf-8');
  return JSON.parse(data);
};

const writeData = async (data) => {
  await fs.writeFile(DATA_FILE, JSON.stringify(data, null, 2));
};

const findAll = async (filters = {}) => {
  const data = await readData();
  let transactions = data.transactions;

  // Apply filters
  if (filters.userId) {
    transactions = transactions.filter(t => t.userId === filters.userId);
  }
  if (filters.type) {
    transactions = transactions.filter(t => t.type === filters.type);
  }
  if (filters.category) {
    transactions = transactions.filter(t => t.category === filters.category);
  }
  if (filters.startDate) {
    transactions = transactions.filter(t => new Date(t.date) >= new Date(filters.startDate));
  }
  if (filters.endDate) {
    transactions = transactions.filter(t => new Date(t.date) <= new Date(filters.endDate));
  }

  return transactions;
};

const findById = async (id) => {
  const data = await readData();
  return data.transactions.find(t => t.id === id);
};

const create = async (transactionData) => {
  const data = await readData();
  const newTransaction = {
    id: Date.now().toString(),
    ...transactionData,
    createdAt: new Date().toISOString()
  };
  data.transactions.push(newTransaction);
  await writeData(data);
  return newTransaction;
};

const update = async (id, updates) => {
  const data = await readData();
  const index = data.transactions.findIndex(t => t.id === id);
  if (index === -1) return null;
  
  data.transactions[index] = { ...data.transactions[index], ...updates, updatedAt: new Date().toISOString() };
  await writeData(data);
  return data.transactions[index];
};

const remove = async (id) => {
  const data = await readData();
  const index = data.transactions.findIndex(t => t.id === id);
  if (index === -1) return false;
  
  data.transactions.splice(index, 1);
  await writeData(data);
  return true;
};

module.exports = {
  findAll,
  findById,
  create,
  update,
  remove
};

