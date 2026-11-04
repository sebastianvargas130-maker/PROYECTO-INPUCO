
const buscarProducto = document.getElementById("buscarProducto");
const mensajeBusqueda = document.getElementById("mensajeBusqueda");

const productos = document.querySelectorAll(".card");

if (buscarProducto) {
    buscarProducto.addEventListener("input", function () {
        const texto = buscarProducto.value.toLowerCase().trim();
        let encontrados = 0;

        productos.forEach(function (producto) {
            const contenido = producto.textContent.toLowerCase();
            const coincide = contenido.includes(texto);

            // Ocultar o mostrar la tarjeta del producto
            const contenedor = producto.closest(".col") || producto;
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
