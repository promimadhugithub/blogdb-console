# Blog Console (CRUD Console Project)

A command-line blog application built with **Node.js**, **JavaScript**, **Sequelize** and **MySQL**.
Readers can browse blogs, registered users can manage their own blogs (create, read, search, update, delete), and admins can manage every user and every blog.

## Demo Video

▶️ **Project demonstration (with voice explanation):** <https://youtu.be/IlZ_RDk6Iz8>

## Tech Stack

- Node.js (v18 or newer)
- JavaScript (CommonJS)
- MySQL 8+
- [`sequelize`](https://www.npmjs.com/package/sequelize) (ORM), with [`mysql2`](https://www.npmjs.com/package/mysql2) as its driver
- [`dotenv`](https://www.npmjs.com/package/dotenv) for configuration
- Node's built-in `crypto` (scrypt) for password hashing, and `readline` for console input

## Features

**Reader (no login)**
- View all blogs with `allBlog()` and open any blog by its ID.

**Any visitor**
- Register a new account (first name, last name, email, password).
- Login with email and password. Deactivated users see `User is deactivated` and cannot log in.

**User (after login)**
- Own blogs are listed right after login (or `No blogs are found`).
- View your blogs, search by blog ID or title, create, update and delete a blog by ID.
- A user can only see and change their own blogs.

**Admin (after login with an admin account)**
- `allUsers()` - view the complete user list.
- `allUsersBlog()` - view all blogs from all users.
- Search any blog by ID or title.
- Update a user's `isActive` status.
- Delete any user (their blogs are removed too) and delete any blog.
- An admin cannot deactivate or delete their own account.

## Project Structure

```
blogdb-console/
├── scripts/initDb.js         # creates the database and tables (npm run setup)
├── src/
│   ├── index.js              # start-up menu (View All Blogs / Login / Register)
│   ├── config/db.js          # Sequelize connection
│   ├── models/               # User and Blog models + association
│   ├── features/             # console menus: auth, reader, user, admin
│   ├── services/             # all database operations (userService, blogService)
│   └── utils/                # input prompts, table display, password hashing
├── .env.example
├── .gitignore                # node_modules and .env are ignored
└── package.json
```

## Database Information

Database name: **`blogdb`** (set by `DB_NAME`). Tables are defined by the Sequelize models in `src/models/`.

### `users`

| Column      | Type                    | Notes                               |
|-------------|-------------------------|-------------------------------------|
| `id`        | INT, PK, auto increment |                                     |
| `firstname` | VARCHAR(50)             |                                     |
| `lastname`  | VARCHAR(50)             |                                     |
| `email`     | VARCHAR(100)            | unique                              |
| `password`  | VARCHAR(255)            | salted scrypt hash, not plain text  |
| `isActive`  | BOOLEAN                 | default `true`                      |
| `role`      | ENUM('user','admin')    | default `user`                      |
| `createAt`  | DATETIME                | set by Sequelize                    |
| `updateAt`  | DATETIME                | updated by Sequelize                |

### `blogs`

| Column      | Type                    | Notes                                  |
|-------------|-------------------------|----------------------------------------|
| `id`        | INT, PK, auto increment |                                        |
| `userId`    | INT, FK -> `users.id`   | `ON DELETE CASCADE`                    |
| `blogTitle` | VARCHAR(200)            |                                        |
| `blog`      | TEXT                    |                                        |
| `category`  | VARCHAR(100)            |                                        |
| `createAt`  | DATETIME                | set by Sequelize                       |
| `updateAt`  | DATETIME                | updated by Sequelize                   |

### Relationship

`users` 1 ──── N `blogs`: one user can write many blogs, and every blog belongs to exactly one user through `blogs.userId`.

In Sequelize: `User.hasMany(Blog)` and `Blog.belongsTo(User, { as: 'author' })`.

## Setup Instructions

1. **Prerequisites:** install Node.js (v18+) and MySQL 8+, and make sure MySQL is running.

2. **Clone and install**
   ```bash
   git clone <your-repo-url>
   cd blogdb-console
   npm install
   ```

3. **Configure the environment**: copy `.env.example` to `.env` and fill in your MySQL details.
   ```bash
   cp .env.example .env
   ```
   ```env
   DB_HOST=localhost
   DB_PORT=3306
   DB_USER=root
   DB_PASSWORD=your_mysql_password
   DB_NAME=blogdb
   ```

4. **Create the database and tables**
   ```bash
   npm run setup
   ```

5. **Start the app**
   ```bash
   npm start
   ```

### Creating an admin

Anyone who registers gets the role `user`. To make an admin, register normally in the app, then update the role manually in MySQL:

```sql
USE blogdb;
UPDATE users SET role = 'admin' WHERE email = 'your-email@example.com';
```

Log in again with that account to see the Admin menu.

## Usage

On start the console shows:

```
1. View All Blogs
2. Login
3. Register
0. Exit
```

**User menu** (after logging in as a user)

```
1. View Your Blogs
2. Search Blog by ID/Title
3. Create Blog
4. Update Blog
5. Delete Blog
0. Logout
```

**Admin menu** (after logging in as an admin)

```
1. View All Users
2. View All Blogs
3. Search Blog by ID/Title
4. Update User
5. Delete User
6. Delete Blog
0. Logout
```

Typical flow:
1. Register, then log in. You will see `No blogs are found` for a new account.
2. Choose **3** to create a blog, then **1** to see your blog titles.
3. Use **2** to search by ID or part of a title, **4** to update (press Enter to keep a field), **5** to delete.
4. As admin, choose **4** and set a user's `isActive` to `false`. That user now gets `User is deactivated` when trying to log in.

## Security Notes

- `.env` and `node_modules` are listed in `.gitignore` and must not be pushed to GitHub.
- Passwords are hashed with a per-user salt; queries go through Sequelize, which escapes user input.
