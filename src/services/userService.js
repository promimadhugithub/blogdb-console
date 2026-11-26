const pool = require('../config/db');

async function findByEmail(email) {
  const [rows] = await pool.query('SELECT * FROM users WHERE email = ?', [email]);
  return rows[0] || null;
}

async function findById(id) {
  const [rows] = await pool.query('SELECT * FROM users WHERE id = ?', [id]);
  return rows[0] || null;
}

async function createUser({ firstname, lastname, email, passwordHash }) {
  // isActive and role fall back to the table defaults (true / 'user').
  const [result] = await pool.query(
    'INSERT INTO users (firstname, lastname, email, password) VALUES (?, ?, ?, ?)',
    [firstname, lastname, email, passwordHash]
  );
  return result.insertId;
}

async function getAllUsers() {
  const [rows] = await pool.query(
    'SELECT id, firstname, lastname, email, isActive, role, createAt, updateAt FROM users ORDER BY id'
  );
  return rows;
}

async function setActive(id, isActive) {
  const [result] = await pool.query('UPDATE users SET isActive = ? WHERE id = ?', [isActive, id]);
  return result.affectedRows > 0;
}

// Blogs of the user are removed automatically (ON DELETE CASCADE).
async function deleteUser(id) {
  const [result] = await pool.query('DELETE FROM users WHERE id = ?', [id]);
  return result.affectedRows > 0;
}

module.exports = { findByEmail, findById, createUser, getAllUsers, setActive, deleteUser };
