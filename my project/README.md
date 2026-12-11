# INPUCO S.A.S.

Aplicación web para la venta y facturación de productos de INPUCO S.A.S.
Proyecto del programa Análisis y Desarrollo de Software - SENA.

## Tecnologías

- **Frontend:** HTML, CSS, Bootstrap 5 y JavaScript (fetch)
- **Backend:** Node.js con Express
- **Base de datos:** MySQL 8
- **Pruebas de la API:** Postman

## Estructura

```
my project/
├── index.html, productos.html, carrito.html, facturacion.html
├── clientes.html, registro.html, administrar-productos.html
├── login.html, quienes-somos.html
├── producto.js          # carga los productos y agrega al carrito
├── js/busqueda.js       # buscador de productos
├── css/estilos.css
├── img/
├── database.sql         # tablas, procedimientos y datos de prueba
└── backend/
    ├── server.js        # arranca la API
    ├── db.js            # conexión a MySQL
    ├── .env.example     # variables de entorno de ejemplo
    └── routes/
        ├── productos.js
        ├── clientes.js
        ├── facturas.js
        └── usuarios.js
```

## Cómo ejecutarlo

1. Crear la base de datos ejecutando `database.sql` en MySQL Workbench
   (si ya tienes `db_inpuco` no hace falta).
2. En la carpeta `backend`, copiar `.env.example` como `.env` y poner la contraseña de MySQL.
3. Instalar dependencias y arrancar el servidor:

   ```
   cd backend
   npm install
   npm start
   ```

4. Comprobar la conexión en http://localhost:3000/api/prueba-db
5. Abrir `index.html` en el navegador.

## Endpoints

| Método | Ruta | Descripción |
|---|---|---|
| POST | /api/usuarios/registro | Registrar usuario |
| POST | /api/usuarios/login | Iniciar sesión |
| GET | /api/productos | Listar productos |
| GET | /api/productos/:id | Consultar un producto |
| POST | /api/productos | Registrar producto |
| PUT | /api/productos/:id | Actualizar producto |
| DELETE | /api/productos/:id | Eliminar producto |
| GET | /api/clientes | Listar clientes |
| GET | /api/clientes/:id | Consultar un cliente |
| POST | /api/clientes | Registrar cliente |
| PUT | /api/clientes/:id | Actualizar cliente |
| DELETE | /api/clientes/:id | Eliminar cliente |
| POST | /api/facturas | Registrar factura |
| GET | /api/prueba-db | Probar conexión con MySQL |

Autor: Joan Sebastian Vargas Bolivar - Ficha 3186591
