const userModel = require('../models/userModel');
const { NotFoundError, ValidationError } = require('../utils/errors');

const getAllUsers = async () => {
  return await userModel.findAll();
};

const getUserById = async (id) => {
  const user = await userModel.findById(id);
  if (!user) {
    throw new NotFoundError('User not found');
  }
  return user;
};

const createUser = async (userData) => {
  // Check if email already exists
  const existingUser = await userModel.findByEmail(userData.email);
  if (existingUser) {
    throw new ValidationError('Email already registered');
  }

  const newUser = await userModel.create({
    name: userData.name,
    email: userData.email,
    password: userData.password, // In production, hash this!
    preferences: userData.preferences || {}
  });

  // Remove password from response
  const { password, ...userWithoutPassword } = newUser;
  return userWithoutPassword;
};

const updateUser = async (id, updates) => {
  const user = await userModel.findById(id);
  if (!user) {
    throw new NotFoundError('User not found');
  }

  // Don't allow password update through this method
  const { password, ...safeUpdates } = updates;
  
  const updatedUser = await userModel.update(id, safeUpdates);
  const { password: pwd, ...userWithoutPassword } = updatedUser;
  return userWithoutPassword;
};

const deleteUser = async (id) => {
  const deleted = await userModel.remove(id);
  if (!deleted) {
    throw new NotFoundError('User not found');
  }
  return { message: 'User deleted successfully' };
};

// Simple mock JWT-based session
const login = async (email, password) => {
  const user = await userModel.findByEmail(email);
  if (!user || user.password !== password) {
    throw new ValidationError('Invalid email or password');
  }

  // Mock JWT token (in production, use actual JWT)
  const token = Buffer.from(JSON.stringify({ userId: user.id, email: user.email, exp: Date.now() + 3600000 })).toString('base64');
  
  const { password: pwd, ...userWithoutPassword } = user;
  return { user: userWithoutPassword, token };
};

module.exports = {
  getAllUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser,
  login
};

