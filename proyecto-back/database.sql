CREATE DATABASE IF NOT EXISTS proyecto_final;
USE proyecto_final;

CREATE TABLE IF NOT EXISTS usuarios (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(100) NOT NULL,
  email VARCHAR(100) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  rol VARCHAR(20) NOT NULL DEFAULT 'usuario'
);

CREATE TABLE IF NOT EXISTS tareas (
  id INT AUTO_INCREMENT PRIMARY KEY,
  titulo VARCHAR(150) NOT NULL,
  descripcion VARCHAR(255) NOT NULL,
  completada BOOLEAN NOT NULL DEFAULT FALSE
);

-- Datos por defecto
-- Usuarios (contraseñas cifradas con bcrypt):
--   admin@correo.com   -> Admin123    (rol admin)
--   usuario@correo.com -> Usuario123  (rol usuario)
INSERT IGNORE INTO usuarios (nombre, email, password, rol) VALUES
('Administrador', 'admin@correo.com', '$2b$10$2WV1gw4WrKfP9hLQD3NWYu4Mcyrv7EwaGoPgbrtSS6uvja1bnIdPK', 'admin'),
('Usuario', 'usuario@correo.com', '$2b$10$3EZidTQywsuaB2TP35F3TumrXth7ejQug/fTXCszhXQn3P9vN7TCe', 'usuario');

INSERT INTO tareas (titulo, descripcion, completada) VALUES
('Estudiar Express', 'Repasar rutas, middlewares y códigos de estado', FALSE),
('Probar la API en Postman', 'Probar los 6 endpoints con y sin token', TRUE),
('Hacer el front-end', 'Crear el registro, el login y el CRUD con fetch', FALSE),
('Subir el back-end a GitHub', 'Revisar que no se suban el .env ni node_modules', FALSE),
('Escribir el README', 'Explicar cómo instalar y ejecutar el proyecto', TRUE);
