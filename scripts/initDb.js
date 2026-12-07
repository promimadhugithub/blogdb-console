// Creates the database, then creates the tables from the Sequelize models.
// Usage: npm run setup
const { Sequelize } = require('sequelize');
const { options, database } = require('../src/config/db');
const { sequelize } = require('../src/models');

(async () => {
  // Connect without choosing a database, because it may not exist yet.
  const server = new Sequelize(options);
  try {
    if (!/^\w+$/.test(database)) {
      throw new Error('DB_NAME may only contain letters, numbers and underscores.');
    }
    await server.query(
      `CREATE DATABASE IF NOT EXISTS \`${database}\` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`
    );
    await sequelize.sync(); // creates missing tables; existing tables are left as they are
    console.log(`Database "${database}" and tables "users" and "blogs" are ready.`);
  } catch (err) {
    console.error('Setup failed:', err.message);
    process.exitCode = 1;
  } finally {
    await server.close();
    await sequelize.close();
  }
})();
