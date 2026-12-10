
const express = require("express");
const router = express.Router();
const mysql = require("mysql2/promise");
const bcrypt = require("bcryptjs");

// Conexión con la base de datos INPUCO
const conexion = mysql.createPool({
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    waitForConnections: true,
    connectionLimit: 10
});

// REGISTRAR USUARIO
router.post("/registro", async (req, res) => {
    try {
        const { usuario, contrasena } = req.body;

        // Validar que los campos estén completos
        if (!usuario || !contrasena) {
            return res.status(400).json({
                mensaje: "Debe ingresar usuario y contraseña"
            });
        }

        if (usuario.trim().length < 3 || contrasena.length < 8) {
            return res.status(400).json({
                mensaje: "El usuario debe tener mínimo 3 caracteres y la contraseña 8"
            });
        }

        // Comprobar si el usuario ya existe
        const [existente] = await conexion.query(
            "SELECT id_usuario FROM usuarios WHERE usuario = ?",
            [usuario.trim()]
        );

        if (existente.length > 0) {
            return res.status(409).json({
                mensaje: "El usuario ya está registrado"
            });
        }

        // Proteger la contraseña mediante un hash
        const hash = await bcrypt.hash(contrasena, 10);

        // Guardar el usuario en MySQL
        await conexion.query(
            "INSERT INTO usuarios (usuario, contrasena) VALUES (?, ?)",
            [usuario.trim(), hash]
        );

        res.status(201).json({
            mensaje: "Usuario registrado correctamente"
        });

    } catch (error) {
        console.error("Error al registrar usuario:", error.message);
        res.status(500).json({
            mensaje: "Error al registrar el usuario"
        });
    }
});

// INICIAR SESIÓN
router.post("/login", async (req, res) => {
    try {
        const { usuario, contrasena } = req.body;

        // Validar los datos recibidos
        if (!usuario || !contrasena) {
            return res.status(400).json({
                mensaje: "Debe ingresar usuario y contraseña"
            });
        }

        // Buscar el usuario en la base de datos
        const [resultado] = await conexion.query(
            "SELECT * FROM usuarios WHERE usuario = ?",
            [usuario.trim()]
        );

        // Comprobar que el usuario exista
        if (resultado.length === 0) {
            return res.status(401).json({
                mensaje: "Error en la autenticación"
            });
        }

        // Comparar la contraseña con el hash almacenado
        const autenticado = await bcrypt.compare(
            contrasena,
            resultado[0].contrasena
        );

        if (!autenticado) {
            return res.status(401).json({
                mensaje: "Error en la autenticación"
            });
        }

        // Respuesta cuando la autenticación es correcta
        res.json({
            mensaje: "Autenticación satisfactoria",
            usuario: resultado[0].usuario
        });

    } catch (error) {
        console.error("Error al iniciar sesión:", error.message);
        res.status(500).json({
            mensaje: "Error al procesar la autenticación"
        });
    }
});

// Exportar las rutas para utilizarlas en el servidor
module.exports = router;
