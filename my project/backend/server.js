
const express = require("express");
const cors = require("cors");
const mysql = require("mysql2/promise");
require("dotenv").config();
const productosRoutes = require("./routes/productos");
const clientesRoutes = require("./routes/clientes");
const facturasRoutes = require("./routes/facturas");
const usuariosRoutes = require("./routes/usuarios");
const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use("/api/productos", productosRoutes);
app.use("/api/clientes", clientesRoutes);
app.use("/api/facturas", facturasRoutes);
app.use("/api/usuarios", usuariosRoutes);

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

// Ruta principal
app.get("/", (req, res) => {
    res.send("API de INPUCO funcionando correctamente");
});

// Comprobar conexión con MySQL
app.get("/api/prueba-db", async (req, res) => {
    try {
        const [resultado] = await conexion.query("SELECT DATABASE() AS base_datos");
        res.json({
            mensaje: "Conexión exitosa con MySQL",
            base_datos: resultado[0].base_datos
        });
    } catch (error) {
        console.error("Error de conexión:", error.message);
        res.status(500).json({
            mensaje: "No se pudo conectar con MySQL"
        });
    }
});

app.listen(PORT, () => {
    console.log(`API INPUCO funcionando en http://localhost:${PORT}`);
});
