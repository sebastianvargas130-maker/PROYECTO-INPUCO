const express = require("express");
const router = express.Router();

const conexion = require("../db");

// Revisa que los datos del producto esten completos
function validarProducto({ nombre, descripcion, marca, precio, stock }) {
    if (!nombre || !descripcion || !marca) {
        return "Nombre, descripción y marca son obligatorios";
    }
    if (isNaN(precio) || Number(precio) <= 0) {
        return "El precio debe ser mayor a 0";
    }
    if (!Number.isInteger(Number(stock)) || Number(stock) < 0) {
        return "El stock debe ser un número entero mayor o igual a 0";
    }
    return null;
}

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

        const error = validarProducto(req.body);
        if (error) {
            return res.status(400).json({ mensaje: error });
        }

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

        const error = validarProducto(req.body);
        if (error) {
            return res.status(400).json({ mensaje: error });
        }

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

        // el producto ya aparece en alguna factura
        if (error.code === "ER_ROW_IS_REFERENCED_2") {
            return res.status(409).json({ mensaje: "No se puede eliminar: el producto está en facturas registradas" });
        }

        res.status(500).json({ mensaje: "Error al eliminar producto" });
    }
});

module.exports = router;
