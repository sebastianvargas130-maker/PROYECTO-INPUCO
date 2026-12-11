
const API_PRODUCTOS = "http://localhost:3000/api/productos";

async function cargarProductos() {
    try {
        const respuesta = await fetch(API_PRODUCTOS);

        if (!respuesta.ok) {
            throw new Error("Error al consultar productos");
        }

        const productos = await respuesta.json();

        console.log("Productos de INPUCO:", productos);

        const lista = document.getElementById("listaProductos");

        if (!lista) {
            console.error("No se encontró la lista de productos");
            return;
        }

        lista.innerHTML = "";

        

        productos.forEach(producto => {
            const columna = document.createElement("div");
            columna.className = "col-md-4 mb-4";

            columna.innerHTML = `
                <div class="card h-100">
                    <img src="${
    producto.nombre.toLowerCase().includes('mouse ergonómico') ? 'img/producto8.jpg' :
    producto.nombre.toLowerCase().includes('mouse inalámbrico') ? 'img/producto7.jpg' :
    producto.nombre.toLowerCase().includes('teclado gamer') ? 'img/producto4.webp' :
    producto.nombre.toLowerCase().includes('teclado escritorio') ? 'img/producto5.jpg' :
    producto.nombre.toLowerCase().includes('teclado') ? 'img/producto6.jpg' :
    producto.nombre.toLowerCase().includes('ram') ? 'img/producto2.jpg' :
    producto.nombre.toLowerCase().includes('producto 3') ? 'img/producto3.png' :
    'img/producto1.jpg'
}"
class="card-img-top"
style="height: 200px; object-fit: contain;"
alt="${producto.nombre}">
                        

                    <div class="card-body">
                        <h5 class="card-title">${producto.nombre}</h5>
                        <p class="card-text">${producto.descripcion}</p>
                        <p class="card-text">Marca: ${producto.marca}</p>
                        <p class="card-text">
                          Precio: $${Number(producto.precio).toLocaleString("es-CO")} COP
                        </p>
                        <p class="card-text">Stock: ${producto.stock}</p>
                        <button class="btn btn-primary btn-agregar-carrito"
    data-id="${producto.id_producto}"
    data-nombre="${producto.nombre}"
    data-precio="${producto.precio}"
    data-stock="${producto.stock}">
    Agregar al carrito
</button>
                    </div>
                </div>
            `;

            lista.appendChild(columna);
        });

    } catch (error) {
        console.error("Error de conexión con INPUCO:", error);
    }
}

cargarProductos();
// AGREGAR PRODUCTOS AL CARRITO
document.addEventListener("click", function (e) {
    if (e.target.classList.contains("btn-agregar-carrito")) {

        const producto = {
            id_producto: Number(e.target.dataset.id),
            nombre: e.target.dataset.nombre,
            precio: Number(e.target.dataset.precio),
            cantidad: 1
        };
        const stock = Number(e.target.dataset.stock);

        let carrito = JSON.parse(localStorage.getItem("carritoINPUCO")) || [];

        const existente = carrito.find(p => Number(p.id_producto ?? p.id) === producto.id_producto);
        const cantidadActual = existente ? existente.cantidad : 0;

        if (cantidadActual + 1 > stock) {
            alert("No hay suficiente stock de este producto");
            return;
        }

        if (existente) {
            existente.cantidad++;
        } else {
            carrito.push(producto);
        }

        localStorage.setItem("carritoINPUCO", JSON.stringify(carrito));

        alert("Producto agregado al carrito correctamente");
    }
});