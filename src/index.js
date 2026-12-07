const { sequelize } = require('./config/db');
const { ask, close } = require('./utils/input');
const { header } = require('./utils/display');
const { register, login } = require('./features/auth');
const { allBlog } = require('./features/reader');
const { userMenu } = require('./features/user');
const { adminMenu } = require('./features/admin');

async function main() {
  // Fail early with a clear message if MySQL is unreachable or blogdb is missing.
  try {
    await sequelize.authenticate();
  } catch (err) {
    console.error(`Cannot connect to the database: ${err.message}`);
    console.error('Check your .env settings and that you ran "npm run setup".');
    close();
    await sequelize.close().catch(() => {});
    process.exit(1);
  }

  while (true) {
    header('Blog Console');
    console.log('1. View All Blogs');
    console.log('2. Login');
    console.log('3. Register');
    console.log('0. Exit');
    const choice = await ask('Select an option: ');

    try {
      switch (choice) {
        case '1':
          await allBlog();
          break;
        case '2': {
          const user = await login();
          if (user) {
            if (user.role === 'admin') await adminMenu(user);
            else await userMenu(user);
          }
          break;
        }
        case '3':
          await register();
          break;
        case '0':
          close();
          await sequelize.close();
          console.log('Goodbye!');
          return;
        default:
          console.log('Invalid option. Please choose 0-3.');
      }
    } catch (err) {
      console.log(`Something went wrong: ${err.message}`);
    }
  }
}

main();
