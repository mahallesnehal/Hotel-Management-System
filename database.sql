-- Create database and sample table
CREATE DATABASE IF NOT EXISTS hoteldb;
USE hoteldb;

CREATE TABLE IF NOT EXISTS rooms (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  number VARCHAR(100),
  type VARCHAR(100),
  price DOUBLE,
  available BOOLEAN
);

INSERT INTO rooms (number, type, price, available) VALUES
  ('101','Single',100.0, true),
  ('102','Double',150.0, true),
  ('201','Suite',300.0, false);
