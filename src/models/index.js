const { sequelize } = require('../config/db');
const User = require('./User');
const Blog = require('./Blog');

// One user -> many blogs. Deleting a user also deletes that user's blogs.
const foreignKey = { name: 'userId', allowNull: false };
User.hasMany(Blog, { as: 'blogs', foreignKey, onDelete: 'CASCADE', onUpdate: 'CASCADE' });
Blog.belongsTo(User, { as: 'author', foreignKey, onDelete: 'CASCADE', onUpdate: 'CASCADE' });

module.exports = { sequelize, User, Blog };
