const { ask, askRequired, askId, confirm } = require('../utils/input');
const { header, printBlogList, printBlogDetail, printUserList } = require('../utils/display');
const userService = require('../services/userService');
const blogService = require('../services/blogService');

// Admin: complete user list.
async function allUsers() {
  header('All Users');
  printUserList(await userService.getAllUsers());
}

// Admin: every blog from every user.
async function allUsersBlog() {
  header('All Blogs (all users)');
  printBlogList(await blogService.getAllBlogs(), { showAuthor: true });
}

async function searchBlog() {
  const term = await askRequired('Enter blog ID or title: ');
  const blogs = await blogService.searchBlogs(term); // no userId -> searches every blog
  if (!blogs.length) {
    console.log('No blogs are found');
    return;
  }
  blogs.forEach(printBlogDetail);
}

async function updateUser(admin) {
  header('Update User');
  await allUsers();
  const id = await askId('Enter the ID of the user to update: ');
  if (!id) return console.log('Please enter a valid user ID.');

  const user = await userService.findById(id);
  if (!user) return console.log('User not found.');
  if (user.id === admin.id) return console.log('You cannot change your own active status.');

  console.log(`${user.firstname} ${user.lastname} is currently ${user.isActive ? 'ACTIVE' : 'DEACTIVATED'}.`);
  const answer = (await ask('Set isActive to (true/false): ')).toLowerCase();
  if (answer !== 'true' && answer !== 'false') {
    return console.log('Please type "true" or "false".');
  }

  await userService.setActive(user.id, answer === 'true');
  console.log(`User isActive updated to ${answer}.`);
}

async function deleteUser(admin) {
  header('Delete User');
  await allUsers();
  const id = await askId('Enter the ID of the user to delete: ');
  if (!id) return console.log('Please enter a valid user ID.');

  const user = await userService.findById(id);
  if (!user) return console.log('User not found.');
  if (user.id === admin.id) return console.log('You cannot delete your own account.');

  if (await confirm(`Delete ${user.firstname} ${user.lastname} and all of their blogs?`)) {
    await userService.deleteUser(user.id);
    console.log('User deleted successfully.');
  } else {
    console.log('Cancelled.');
  }
}

async function deleteBlog() {
  header('Delete Blog');
  await allUsersBlog();
  const id = await askId('Enter the ID of the blog to delete: ');
  if (!id) return console.log('Please enter a valid blog ID.');

  const blog = await blogService.getBlogById(id);
  if (!blog) return console.log('Blog not found.');

  if (await confirm(`Delete "${blog.blogTitle}" by ${blog.firstname} ${blog.lastname}?`)) {
    await blogService.deleteBlog(blog.id);
    console.log('Blog deleted successfully.');
  } else {
    console.log('Cancelled.');
  }
}

async function adminMenu(admin) {
  while (true) {
    header(`Admin Menu - ${admin.firstname} ${admin.lastname}`);
    console.log('1. View All Users');
    console.log('2. View All Blogs');
    console.log('3. Search Blog by ID/Title');
    console.log('4. Update User');
    console.log('5. Delete User');
    console.log('6. Delete Blog');
    console.log('0. Logout');
    const choice = await ask('Select an option: ');

    try {
      switch (choice) {
        case '1': await allUsers(); break;
        case '2': await allUsersBlog(); break;
        case '3': await searchBlog(); break;
        case '4': await updateUser(admin); break;
        case '5': await deleteUser(admin); break;
        case '6': await deleteBlog(); break;
        case '0': console.log('Logged out.'); return;
        default: console.log('Invalid option. Please choose 0-6.');
      }
    } catch (err) {
      console.log(`Something went wrong: ${err.message}`);
    }
  }
}

module.exports = { allUsers, allUsersBlog, adminMenu };
