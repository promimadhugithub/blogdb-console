const { ask, askRequired, askId, confirm } = require('../utils/input');
const { header, printBlogList, printBlogDetail } = require('../utils/display');
const blogService = require('../services/blogService');

async function viewYourBlogs(user) {
  header('Your Blogs');
  const blogs = await blogService.getBlogsByUser(user.id);
  printBlogList(blogs); // prints "No blogs are found" when empty
}

async function searchBlog(user) {
  const term = await askRequired('Enter blog ID or title: ');
  const blogs = await blogService.searchBlogs(term, user.id);
  if (!blogs.length) {
    console.log('No blogs are found');
    return;
  }
  blogs.forEach(printBlogDetail);
}

async function createBlog(user) {
  header('Create Blog');
  const blogTitle = await askRequired('Title: ');
  const category = await askRequired('Category: ');
  const blog = await askRequired('Blog content: ');
  const id = await blogService.createBlog(user.id, { blogTitle, blog, category });
  console.log(`Blog created successfully (ID: ${id}).`);
}

// Returns the blog only if it exists and belongs to the user.
async function findOwnBlog(user, label) {
  const id = await askId(label);
  if (!id) {
    console.log('Please enter a valid blog ID.');
    return null;
  }
  const blog = await blogService.getBlogById(id);
  if (!blog || blog.userId !== user.id) {
    console.log('No blog found with that ID in your blogs.');
    return null;
  }
  return blog;
}

async function updateBlog(user) {
  header('Update Blog');
  const blog = await findOwnBlog(user, 'Enter the ID of the blog to update: ');
  if (!blog) return;

  console.log('Press Enter to keep the current value.');
  const blogTitle = (await ask(`Title [${blog.blogTitle}]: `)) || blog.blogTitle;
  const category = (await ask(`Category [${blog.category}]: `)) || blog.category;
  const content = (await ask('Blog content [keep current]: ')) || blog.blog;

  await blogService.updateBlog(blog.id, { blogTitle, blog: content, category });
  console.log('Blog updated successfully.');
}

async function deleteBlog(user) {
  header('Delete Blog');
  const blog = await findOwnBlog(user, 'Enter the ID of the blog to delete: ');
  if (!blog) return;

  if (await confirm(`Delete "${blog.blogTitle}"?`)) {
    await blogService.deleteBlog(blog.id);
    console.log('Blog deleted successfully.');
  } else {
    console.log('Cancelled.');
  }
}

async function userMenu(user) {
  // After login, the user's own blogs are listed straight away.
  await viewYourBlogs(user);

  while (true) {
    header(`User Menu - ${user.firstname} ${user.lastname}`);
    console.log('1. View Your Blogs');
    console.log('2. Search Blog by ID/Title');
    console.log('3. Create Blog');
    console.log('4. Update Blog');
    console.log('5. Delete Blog');
    console.log('0. Logout');
    const choice = await ask('Select an option: ');

    try {
      switch (choice) {
        case '1': await viewYourBlogs(user); break;
        case '2': await searchBlog(user); break;
        case '3': await createBlog(user); break;
        case '4': await updateBlog(user); break;
        case '5': await deleteBlog(user); break;
        case '0': console.log('Logged out.'); return;
        default: console.log('Invalid option. Please choose 0-5.');
      }
    } catch (err) {
      console.log(`Something went wrong: ${err.message}`);
    }
  }
}

module.exports = { userMenu };
