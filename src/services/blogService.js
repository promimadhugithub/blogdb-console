const pool = require('../config/db');

const WITH_AUTHOR = `
  SELECT b.id, b.userId, b.blogTitle, b.blog, b.category, b.createAt, b.updateAt,
         u.firstname, u.lastname
  FROM blogs b
  JOIN users u ON u.id = b.userId`;

async function getAllBlogs() {
  const [rows] = await pool.query(`${WITH_AUTHOR} ORDER BY b.id`);
  return rows;
}

async function getBlogsByUser(userId) {
  const [rows] = await pool.query(`${WITH_AUTHOR} WHERE b.userId = ? ORDER BY b.id`, [userId]);
  return rows;
}

async function getBlogById(id) {
  const [rows] = await pool.query(`${WITH_AUTHOR} WHERE b.id = ?`, [id]);
  return rows[0] || null;
}

// Search by blog ID (exact) or blog title (partial match).
// Pass userId to limit the search to one user's blogs; omit it (admin) to search all blogs.
async function searchBlogs(term, userId = null) {
  const idValue = /^\d+$/.test(term) ? Number(term) : null;
  let sql = `${WITH_AUTHOR} WHERE (b.id = ? OR b.blogTitle LIKE ?)`;
  const params = [idValue, `%${term}%`];
  if (userId !== null) {
    sql += ' AND b.userId = ?';
    params.push(userId);
  }
  sql += ' ORDER BY b.id';
  const [rows] = await pool.query(sql, params);
  return rows;
}

async function createBlog(userId, { blogTitle, blog, category }) {
  const [result] = await pool.query(
    'INSERT INTO blogs (userId, blogTitle, blog, category) VALUES (?, ?, ?, ?)',
    [userId, blogTitle, blog, category]
  );
  return result.insertId;
}

async function updateBlog(id, { blogTitle, blog, category }) {
  const [result] = await pool.query(
    'UPDATE blogs SET blogTitle = ?, blog = ?, category = ? WHERE id = ?',
    [blogTitle, blog, category, id]
  );
  return result.affectedRows > 0;
}

async function deleteBlog(id) {
  const [result] = await pool.query('DELETE FROM blogs WHERE id = ?', [id]);
  return result.affectedRows > 0;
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
