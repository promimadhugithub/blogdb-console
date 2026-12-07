const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const Blog = sequelize.define(
  'Blog',
  {
    id: { type: DataTypes.INTEGER.UNSIGNED, autoIncrement: true, primaryKey: true },
    userId: { type: DataTypes.INTEGER.UNSIGNED, allowNull: false },
    blogTitle: { type: DataTypes.STRING(200), allowNull: false },
    blog: { type: DataTypes.TEXT, allowNull: false },
    category: { type: DataTypes.STRING(100), allowNull: false },
  },
  { tableName: 'blogs', createdAt: 'createAt', updatedAt: 'updateAt' }
);

module.exports = Blog;
