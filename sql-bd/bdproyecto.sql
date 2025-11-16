CREATE database crm_db;
USE crm_db;
CREATE table usuarios (
id INT auto_increment PRIMARY KEY,
usuario varchar(50) NOT NULL UNIQUE,
password varchar(255) NOT NULL
);