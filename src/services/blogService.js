const { Op } = require('sequelize');
const { Blog, User } = require('../models');

const AUTHOR = { model: User, as: 'author', attributes: ['firstname', 'lastname'] };

// Turns a Blog instance into a plain object with the author's name on it.
function toPlain(instance) {
  const { author, ...blog } = instance.get({ plain: true });
  return { ...blog, firstname: author.firstname, lastname: author.lastname };
}

async function findBlogs(where = {}) {
  const blogs = await Blog.findAll({ where, include: AUTHOR, order: [['id', 'ASC']] });
  return blogs.map(toPlain);
}

async function getAllBlogs() {
  return findBlogs();
}

async function getBlogsByUser(userId) {
  return findBlogs({ userId });
}

async function getBlogById(id) {
  const blog = await Blog.findByPk(id, { include: AUTHOR });
  return blog ? toPlain(blog) : null;
}

// Search by blog ID (exact) or blog title (partial match).
// Pass userId to limit the search to one user's blogs; omit it (admin) to search all blogs.
async function searchBlogs(term, userId = null) {
  const matches = [{ blogTitle: { [Op.like]: `%${term}%` } }];
  if (/^\d+$/.test(term)) matches.push({ id: Number(term) });

  const where = { [Op.or]: matches };
  if (userId !== null) where.userId = userId;
  return findBlogs(where);
}

async function createBlog(userId, { blogTitle, blog, category }) {
  const created = await Blog.create({ userId, blogTitle, blog, category });
  return created.id;
}

async function updateBlog(id, { blogTitle, blog, category }) {
  const [count] = await Blog.update({ blogTitle, blog, category }, { where: { id } });
  return count > 0;
}

async function deleteBlog(id) {
  return (await Blog.destroy({ where: { id } })) > 0;
}

module.exports = {
  getAllBlogs,
  getBlogsByUser,
  getBlogById,
  searchBlogs,
  createBlog,
  updateBlog,
  deleteBlog,
};
