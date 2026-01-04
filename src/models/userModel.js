const fs = require('fs/promises');
const path = require('path');

const DATA_FILE = path.join(__dirname, '../data/users.json');

const readData = async () => {
  const data = await fs.readFile(DATA_FILE, 'utf-8');
  return JSON.parse(data);
};

const writeData = async (data) => {
  await fs.writeFile(DATA_FILE, JSON.stringify(data, null, 2));
};

const findAll = async () => {
  const data = await readData();
  return data.users;
};

const findById = async (id) => {
  const data = await readData();
  return data.users.find(user => user.id === id);
};

const findByEmail = async (email) => {
  const data = await readData();
  return data.users.find(user => user.email === email);
};

const create = async (userData) => {
  const data = await readData();
  const newUser = {
    id: Date.now().toString(),
    ...userData,
    createdAt: new Date().toISOString()
  };
  data.users.push(newUser);
  await writeData(data);
  return newUser;
};

const update = async (id, updates) => {
  const data = await readData();
  const index = data.users.findIndex(user => user.id === id);
  if (index === -1) return null;
  
  data.users[index] = { ...data.users[index], ...updates, updatedAt: new Date().toISOString() };
  await writeData(data);
  return data.users[index];
};

const remove = async (id) => {
  const data = await readData();
  const index = data.users.findIndex(user => user.id === id);
  if (index === -1) return false;
  
  data.users.splice(index, 1);
  await writeData(data);
  return true;
};

module.exports = {
  findAll,
  findById,
  findByEmail,
  create,
  update,
  remove
};

