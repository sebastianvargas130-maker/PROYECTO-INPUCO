
const buscarProducto = document.getElementById("buscarProducto");
const mensajeBusqueda = document.getElementById("mensajeBusqueda");

if (buscarProducto) {
    buscarProducto.addEventListener("input", function () {
        const texto = buscarProducto.value.toLowerCase().trim();
        let encontrados = 0;

        // Las tarjetas se cargan desde la API, por eso se buscan aqui
        const productos = document.querySelectorAll("#listaProductos .card");

        productos.forEach(function (producto) {
            const nombre = producto.querySelector(".card-title").textContent.toLowerCase();
            const coincide = nombre.includes(texto);

            // Ocultar o mostrar la tarjeta del producto
            const contenedor = producto.closest(".col-md-4") || producto;
            contenedor.classList.toggle("d-none", !coincide);

            if (coincide) {
                encontrados++;
            }
        });

        if (mensajeBusqueda) {
            if (texto === "") {
                mensajeBusqueda.textContent =
                    "Mostrando todos los productos.";
            } else if (encontrados === 0) {
                mensajeBusqueda.textContent =
                    "No se encontraron productos con ese nombre.";
            } else {
                mensajeBusqueda.textContent =
                    "Productos encontrados: " + encontrados;
            }
        }
    });
}
