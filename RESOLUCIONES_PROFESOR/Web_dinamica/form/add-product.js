import { ProductService } from "../services/product-service.js";

const service = new ProductService();

const form = document.getElementsByTagName("form")[0];

/** @type {HTMLInputElement} */
const nombreProducto = document.getElementById("nombre-producto");
/** @type {HTMLInputElement} */
const precio = document.getElementById("precio");
/** @type {HTMLSelectElement} */
const categoria = document.getElementById("categoria");
/** @type {HTMLInputElement} */
const aptoCeliacos = document.getElementById("apto-celiacos");

form.addEventListener("submit", async (event) => {
    event.preventDefault();
    
    /** @type Producto */
    let producto = {
        nombre: nombreProducto.value,
        precio: precio.value,
        categoria: categoria.value,
        aptoCeliacos: aptoCeliacos.checked
    }
    if (producto.nombre.trim() == "" || producto.precio < 100 || producto.categoria.trim() == "") {
        alert("Los campos no validaron correctamente");
        return;
    }
    try {
        await service.agregarProducto(producto);
        alert("Producto agregado correctamente");
        form.reset();
    } catch (error) {
        alert(`Ocurrio un error: ${error}`);
    }
});