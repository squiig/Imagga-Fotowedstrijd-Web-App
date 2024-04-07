CREATE DATABASE IF NOT EXISTS photo_prestiges;

-- Use the database
USE photo_prestiges;

-- Create the User table
CREATE TABLE user (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL
);

-- Create the Target table
CREATE TABLE target (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  user_id INT UNSIGNED NOT NULL,
  starttime DATETIME NOT NULL,
  endtime DATETIME NOT NULL,
  description TEXT,
  target_imagebase64 LONGBLOB,
  FOREIGN KEY (user_id) REFERENCES user(id)
);

-- Create the Submission table
CREATE TABLE submission (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  target_id INT UNSIGNED NOT NULL,
  user_id INT UNSIGNED NOT NULL,
  submission_imagebase64 LONGBLOB,
  score INT,
  FOREIGN KEY (target_id) REFERENCES target(id),
  FOREIGN KEY (user_id) REFERENCES user(id)
);