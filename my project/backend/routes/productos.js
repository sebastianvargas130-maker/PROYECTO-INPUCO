const express = require("express");
const router = express.Router();

const mysql = require("mysql2/promise");

const conexion = mysql.createPool({
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    waitForConnections: true,
    connectionLimit: 10
});

// LISTAR TODOS LOS PRODUCTOS
router.get("/", async (req, res) => {
    try {
        const [resultado] = await conexion.query(
            "CALL sp_listar_productos()"
        );
        res.json(resultado[0]);
    } catch (error) {
        console.error(error);
        res.status(500).json({ mensaje: "Error al listar productos" });
    }
});

// CONSULTAR UN PRODUCTO
router.get("/:id", async (req, res) => {
    try {
        const [resultado] = await conexion.query(
            "CALL sp_consultar_producto(?)",
            [req.params.id]
        );
        res.json(resultado[0]);
    } catch (error) {
        console.error(error);
        res.status(500).json({ mensaje: "Error al consultar producto" });
    }
});

// REGISTRAR PRODUCTO
router.post("/", async (req, res) => {
    try {
        const { nombre, descripcion, marca, precio, stock } = req.body;

        await conexion.query(
            "CALL sp_registrar_producto(?, ?, ?, ?, ?)",
            [nombre, descripcion, marca, precio, stock]
        );

        res.status(201).json({ mensaje: "Producto registrado correctamente" });
    } catch (error) {
        console.error(error);
        res.status(500).json({ mensaje: "Error al registrar producto" });
    }
});

// ACTUALIZAR PRODUCTO
router.put("/:id", async (req, res) => {
    try {
        const { nombre, descripcion, marca, precio, stock } = req.body;

        await conexion.query(
            "CALL sp_actualizar_producto(?, ?, ?, ?, ?, ?)",
            [req.params.id, nombre, descripcion, marca, precio, stock]
        );

        res.json({ mensaje: "Producto actualizado correctamente" });
    } catch (error) {
        console.error(error);
        res.status(500).json({ mensaje: "Error al actualizar producto" });
    }
});

// ELIMINAR PRODUCTO
router.delete("/:id", async (req, res) => {
    try {
        await conexion.query(
            "CALL sp_eliminar_producto(?)",
            [req.params.id]
        );

        res.json({ mensaje: "Producto eliminado correctamente" });
    } catch (error) {
        console.error(error);
        res.status(500).json({ mensaje: "Error al eliminar producto" });
    }
});

module.exports = router;
