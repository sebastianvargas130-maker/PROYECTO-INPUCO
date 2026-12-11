-- Base de datos del proyecto INPUCO S.A.S.
-- Sirve para crear la base desde cero en otro equipo (MySQL 8).
-- Si la base ya existe no borra nada: usa IF NOT EXISTS e INSERT IGNORE.

CREATE DATABASE IF NOT EXISTS db_inpuco;
USE db_inpuco;

-- TABLAS

CREATE TABLE IF NOT EXISTS clientes (
    id_cliente INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100),
    telefono VARCHAR(100),
    direccion VARCHAR(150)
);

CREATE TABLE IF NOT EXISTS producto (
    id_producto INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100),
    descripcion VARCHAR(100),
    marca VARCHAR(100),
    precio DECIMAL(10,2),
    stock INT
);

CREATE TABLE IF NOT EXISTS factura (
    id_factura INT AUTO_INCREMENT PRIMARY KEY,
    id_cliente INT,
    fecha DATE,
    total DECIMAL(10,2),
    FOREIGN KEY (id_cliente) REFERENCES clientes(id_cliente)
);

CREATE TABLE IF NOT EXISTS detalle_factura (
    id_detalle INT AUTO_INCREMENT PRIMARY KEY,
    id_factura INT,
    id_producto INT,
    cantidad INT,
    precio DECIMAL(10,2),
    FOREIGN KEY (id_factura) REFERENCES factura(id_factura),
    FOREIGN KEY (id_producto) REFERENCES producto(id_producto)
);

CREATE TABLE IF NOT EXISTS usuarios (
    id_usuario INT AUTO_INCREMENT PRIMARY KEY,
    usuario VARCHAR(100) NOT NULL UNIQUE,
    contrasena VARCHAR(255) NOT NULL,
    fecha_registro TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- PROCEDIMIENTOS ALMACENADOS

DELIMITER //

-- Productos
CREATE PROCEDURE IF NOT EXISTS sp_listar_productos()
BEGIN
    SELECT * FROM producto;
END //

CREATE PROCEDURE IF NOT EXISTS sp_consultar_producto(IN p_id INT)
BEGIN
    SELECT * FROM producto WHERE id_producto = p_id;
END //

CREATE PROCEDURE IF NOT EXISTS sp_registrar_producto(
    IN p_nombre VARCHAR(100),
    IN p_descripcion VARCHAR(100),
    IN p_marca VARCHAR(100),
    IN p_precio DECIMAL(10,2),
    IN p_stock INT
)
BEGIN
    INSERT INTO producto (nombre, descripcion, marca, precio, stock)
    VALUES (p_nombre, p_descripcion, p_marca, p_precio, p_stock);
END //

CREATE PROCEDURE IF NOT EXISTS sp_actualizar_producto(
    IN p_id INT,
    IN p_nombre VARCHAR(100),
    IN p_descripcion VARCHAR(100),
    IN p_marca VARCHAR(100),
    IN p_precio DECIMAL(10,2),
    IN p_stock INT
)
BEGIN
    UPDATE producto
    SET nombre = p_nombre,
        descripcion = p_descripcion,
        marca = p_marca,
        precio = p_precio,
        stock = p_stock
    WHERE id_producto = p_id;
END //

CREATE PROCEDURE IF NOT EXISTS sp_eliminar_producto(IN p_id INT)
BEGIN
    DELETE FROM producto WHERE id_producto = p_id;
END //

-- Clientes
CREATE PROCEDURE IF NOT EXISTS sp_registrar_cliente(
    IN p_nombre VARCHAR(100),
    IN p_telefono VARCHAR(100),
    IN p_direccion VARCHAR(150)
)
BEGIN
    INSERT INTO clientes (nombre, telefono, direccion)
    VALUES (p_nombre, p_telefono, p_direccion);
END //

CREATE PROCEDURE IF NOT EXISTS sp_actualizar_cliente(
    IN p_id INT,
    IN p_nombre VARCHAR(100),
    IN p_telefono VARCHAR(100),
    IN p_direccion VARCHAR(150)
)
BEGIN
    UPDATE clientes
    SET nombre = p_nombre,
        telefono = p_telefono,
        direccion = p_direccion
    WHERE id_cliente = p_id;
END //

CREATE PROCEDURE IF NOT EXISTS sp_eliminar_cliente(IN p_id INT)
BEGIN
    DELETE FROM clientes WHERE id_cliente = p_id;
END //

DELIMITER ;

-- DATOS DE PRUEBA

INSERT IGNORE INTO producto (id_producto, nombre, descripcion, marca, precio, stock) VALUES
(2, 'Teclado USB', 'Teclado para oficina y hogar', 'Logitech', 45000.00, 8),
(3, 'Memoria RAM 8GB', 'Memoria RAM para computador', 'Kingston', 95000.00, 5),
(8, 'Teclado gamer', 'Teclado para videojuegos', 'INPUCO', 25000.00, 10),
(9, 'Teclado escritorio', 'Teclado para oficina', 'INPUCO', 45000.00, 10),
(11, 'Mouse inalámbrico', 'Mouse sin cable', 'INPUCO', 85000.00, 10),
(12, 'Mouse ergonómico', 'Mouse de diseño ergonómico', 'INPUCO', 120000.00, 10);

INSERT IGNORE INTO clientes (id_cliente, nombre, telefono, direccion) VALUES
(1, 'Johan Actualizado', '3227776543', 'Santa Marta'),
(2, 'diana', '31145438890', 'cl 23c#05'),
(4, 'Laura Martínez', '3014567890', 'Santa Marta');
