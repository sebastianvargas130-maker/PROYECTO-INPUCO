
const express = require("express");
const router = express.Router();

const conexion = require("../db");

// Revisa que los datos del cliente esten completos
function validarCliente({ nombre, telefono, direccion }) {
    if (!nombre || !telefono || !direccion) {
        return "Nombre, teléfono y dirección son obligatorios";
    }
    return null;
}

// LISTAR TODOS LOS CLIENTES
router.get("/", async (req, res) => {
    try {
        const [resultado] = await conexion.query(
            "SELECT * FROM clientes"
        );

        res.json(resultado);

    } catch (error) {
        console.error(error);
        res.status(500).json({
            mensaje: "Error al listar clientes"
        });
    }
});

// REGISTRAR CLIENTE
router.post("/", async (req, res) => {
    try {
        const { nombre, telefono, direccion } = req.body;

        const error = validarCliente(req.body);
        if (error) {
            return res.status(400).json({
                mensaje: error
            });
        }

        await conexion.query(
            "CALL sp_registrar_cliente(?, ?, ?)",
            [nombre, telefono, direccion]
        );

        res.status(201).json({
            mensaje: "Cliente registrado correctamente"
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            mensaje: "Error al registrar cliente"
        });
    }
});

// ACTUALIZAR CLIENTE
router.put("/:id", async (req, res) => {
    try {
        const { nombre, telefono, direccion } = req.body;

        const error = validarCliente(req.body);
        if (error) {
            return res.status(400).json({
                mensaje: error
            });
        }
        const id = req.params.id;

        await conexion.query(
            "CALL sp_actualizar_cliente(?, ?, ?, ?)",
            [id, nombre, telefono, direccion]
        );

        res.json({
            mensaje: "Cliente actualizado correctamente"
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            mensaje: "Error al actualizar cliente"
        });
    }
});

// ELIMINAR CLIENTE
router.delete("/:id", async (req, res) => {
    try {
        const id = req.params.id;

        await conexion.query(
            "CALL sp_eliminar_cliente(?)",
            [id]
        );

        res.json({
            mensaje: "Cliente eliminado correctamente"
        });

    } catch (error) {
        console.error(error);

        // el cliente tiene facturas asociadas
        if (error.code === "ER_ROW_IS_REFERENCED_2") {
            return res.status(409).json({
                mensaje: "No se puede eliminar: el cliente tiene facturas registradas"
            });
        }

        res.status(500).json({
            mensaje: "Error al eliminar cliente"
        });
    }
});

// CONSULTAR CLIENTE POR ID
router.get("/:id", async (req, res) => {
    try {
        const id = req.params.id;

        const [resultado] = await conexion.query(
            "SELECT * FROM clientes WHERE id_cliente = ?",
            [id]
        );

        if (resultado.length === 0) {
            return res.status(404).json({
                mensaje: "Cliente no encontrado"
            });
        }

        res.json(resultado[0]);

    } catch (error) {
        console.error(error);
        res.status(500).json({
            mensaje: "Error al consultar cliente"
        });
    }
});
module.exports = router;
