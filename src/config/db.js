require('dotenv').config();
const { Sequelize } = require('sequelize');

// Connection settings shared by the app and the setup script.
const options = {
  host: process.env.DB_HOST || 'localhost',
  port: Number(process.env.DB_PORT) || 3306,
  username: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  dialect: 'mysql',
  logging: false, // keep SQL statements out of the console menus
  pool: { max: 10 },
};

const database = process.env.DB_NAME || 'blogdb';
const sequelize = new Sequelize({ ...options, database });

module.exports = { sequelize, options, database };
