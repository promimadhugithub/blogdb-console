-- ============================================================
--  blogdb schema  (MySQL 8+)
--  Run with:  mysql -u root -p < sql/schema.sql
--  or:        npm run setup
-- ============================================================

CREATE DATABASE IF NOT EXISTS blogdb
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE blogdb;

-- ------------------------------------------------------------
--  users
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS users (
  id         INT UNSIGNED NOT NULL AUTO_INCREMENT,
  firstname  VARCHAR(50)  NOT NULL,
  lastname   VARCHAR(50)  NOT NULL,
  email      VARCHAR(100) NOT NULL,
  password   VARCHAR(255) NOT NULL,                 -- salted scrypt hash, never plain text
  isActive   BOOLEAN      NOT NULL DEFAULT TRUE,
  role       ENUM('user','admin') NOT NULL DEFAULT 'user',
  createAt   TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updateAt   TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uq_users_email (email)
) ENGINE=InnoDB;

-- ------------------------------------------------------------
--  blogs   (one user -> many blogs)
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS blogs (
  id         INT UNSIGNED NOT NULL AUTO_INCREMENT,
  userId     INT UNSIGNED NOT NULL,
  blogTitle  VARCHAR(200) NOT NULL,
  blog       TEXT         NOT NULL,
  category   VARCHAR(100) NOT NULL,
  createAt   TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updateAt   TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  KEY idx_blogs_userId (userId),
  CONSTRAINT fk_blogs_user
    FOREIGN KEY (userId) REFERENCES users (id)
    ON DELETE CASCADE        -- deleting a user also deletes that user's blogs
    ON UPDATE CASCADE
) ENGINE=InnoDB;

-- ------------------------------------------------------------
--  Making an admin (done manually, after registering in the app):
--
--    UPDATE users SET role = 'admin' WHERE email = 'you@example.com';
-- ------------------------------------------------------------
