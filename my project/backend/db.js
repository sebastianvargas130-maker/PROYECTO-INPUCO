const mysql = require("mysql2/promise");
require("dotenv").config();

// Conexión con la base de datos INPUCO (la usan todas las rutas)
const conexion = mysql.createPool({
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    waitForConnections: true,
    connectionLimit: 10
});

module.exports = conexion;
