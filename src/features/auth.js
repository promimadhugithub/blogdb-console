const { askRequired, ask } = require('../utils/input');
const { header } = require('../utils/display');
const { hashPassword, verifyPassword } = require('../utils/password');
const userService = require('../services/userService');

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

async function register() {
  header('Register');
  const firstname = await askRequired('First name: ');
  const lastname = await askRequired('Last name: ');

  let email;
  while (true) {
    email = (await askRequired('Email: ')).toLowerCase();
    if (EMAIL_RE.test(email)) break;
    console.log('Please enter a valid email address.');
  }

  if (await userService.findByEmail(email)) {
    console.log('An account with this email already exists. Please login.');
    return;
  }

  let password;
  while (true) {
    password = await askRequired('Password (min 6 characters): ');
    if (password.length >= 6) break;
    console.log('Password must be at least 6 characters.');
  }

  await userService.createUser({ firstname, lastname, email, passwordHash: hashPassword(password) });
  console.log('Registration successful! You can now login.');
}

// Returns the logged-in user object, or null if login failed.
async function login() {
  header('Login');
  const email = (await ask('Email: ')).toLowerCase();
  const password = await ask('Password: ');

  const user = await userService.findByEmail(email);
  if (!user || !verifyPassword(password, user.password)) {
    console.log('Invalid email or password.');
    return null;
  }
  if (!user.isActive) {
    console.log('User is deactivated');
    return null;
  }
  console.log(`\nWelcome, ${user.firstname} ${user.lastname}! (${user.role})`);
  return user;
}

module.exports = { register, login };
