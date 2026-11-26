const { ask } = require('../utils/input');
const { header, printBlogList, printBlogDetail } = require('../utils/display');
const blogService = require('../services/blogService');

// Reader journey: anyone can view all blogs without logging in.
async function allBlog() {
  header('All Blogs');
  const blogs = await blogService.getAllBlogs();
  printBlogList(blogs, { showAuthor: true });
  if (!blogs.length) return;

  const answer = await ask('Enter a blog ID to read it (or press Enter to go back): ');
  if (!/^\d+$/.test(answer)) return;
  const blog = blogs.find((b) => b.id === Number(answer));
  if (blog) printBlogDetail(blog);
  else console.log('Blog not found.');
}

module.exports = { allBlog };
