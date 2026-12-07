const { User } = require('../models');

async function findByEmail(email) {
  return User.findOne({ where: { email }, raw: true });
}

async function findById(id) {
  return User.findByPk(id, { raw: true });
}

async function createUser({ firstname, lastname, email, passwordHash }) {
  // isActive and role fall back to the model defaults (true / 'user').
  const user = await User.create({ firstname, lastname, email, password: passwordHash });
  return user.id;
}

async function getAllUsers() {
  return User.findAll({ attributes: { exclude: ['password'] }, order: [['id', 'ASC']], raw: true });
}

async function setActive(id, isActive) {
  const [count] = await User.update({ isActive }, { where: { id } });
  return count > 0;
}

// Blogs of the user are removed automatically (ON DELETE CASCADE).
async function deleteUser(id) {
  return (await User.destroy({ where: { id } })) > 0;
}

module.exports = { findByEmail, findById, createUser, getAllUsers, setActive, deleteUser };
