
const express = require("express");
const router = express.Router();
const mysql = require("mysql2/promise");
require("dotenv").config();

const conexion = mysql.createPool({
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME
});

// Registrar una factura con sus productos
router.post("/", async (req, res) => {
    const { id_cliente, productos } = req.body;

    if (!id_cliente || !Array.isArray(productos) || productos.length === 0) {
        return res.status(400).json({
            mensaje: "Selecciona un cliente y agrega al menos un producto."
        });
    }

    let conexionBD;

    try {
        conexionBD = await conexion.getConnection();
        await conexionBD.beginTransaction();

        let total = 0;

        for (const item of productos) {
            const [resultado] = await conexionBD.query(
                "SELECT precio, stock FROM producto WHERE id_producto = ? FOR UPDATE",
                [item.id_producto]
            );

            if (resultado.length === 0) {
                throw new Error("Uno de los productos no existe.");
            }

            const cantidad = Number(item.cantidad);
            const stock = Number(resultado[0].stock);
            const precio = Number(resultado[0].precio);

            if (!Number.isInteger(cantidad) || cantidad < 1 || cantidad > stock) {
                throw new Error("Cantidad inválida o stock insuficiente.");
            }

            total += precio * cantidad;
        }

        const [factura] = await conexionBD.query(
            "INSERT INTO factura (id_cliente, fecha, total) VALUES (?, CURDATE(), ?)",
            [id_cliente, total]
        );

        const idFactura = factura.insertId;

        for (const item of productos) {
            const [resultado] = await conexionBD.query(
                "SELECT precio FROM producto WHERE id_producto = ?",
                [item.id_producto]
            );

            const precio = Number(resultado[0].precio);
            const cantidad = Number(item.cantidad);

            await conexionBD.query(
                "INSERT INTO detalle_factura (id_factura, id_producto, cantidad, precio) VALUES (?, ?, ?, ?)",
                [idFactura, item.id_producto, cantidad, precio]
            );

            await conexionBD.query(
                "UPDATE producto SET stock = stock - ? WHERE id_producto = ?",
                [cantidad, item.id_producto]
            );
        }

        await conexionBD.commit();

        res.status(201).json({
            mensaje: "Factura registrada correctamente.",
            id_factura: idFactura,
            total: total
        });

    } catch (error) {
        if (conexionBD) {
            await conexionBD.rollback();
        }

        console.error("Error al registrar factura:", error.message);

        res.status(400).json({
            mensaje: error.message
        });

    } finally {
        if (conexionBD) {
            conexionBD.release();
        }
    }
});

module.exports = router;
