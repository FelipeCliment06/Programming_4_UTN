import { ProductService } from "./services/product-service.js";

const service = new ProductService();

const table = document.getElementsByTagName("table")[0];

document.addEventListener("DOMContentLoaded", async () => {
    try {
        const productos = await service.obtenerProductos();

        if (productos.length > 0) {
            const tbody = document.createElement("tbody");
            for (let producto of productos) {
                const row = document.createElement("tr");
                row.innerHTML = `
                    <td>${producto.id}</td>
                    <td>${producto.nombre}</td>
                    <td>${producto.categoria}</td>
                    <td>${producto.precio}</td>
                    <td>${producto.aptoCeliacos ? "Sí" : "No"}</td>
                `;
                /* en un momento funcionaba pero se perdió la garantía del orden de las claves del objeto */
                /* for (let key of Object.keys(producto)) {
                    const cell = document.createElement("td");
                    if (typeof producto[key] == "boolean") {
                        cell.innerText = producto[key] ? "Sí": "No";
                    } else {
                        cell.innerText = producto[key];
                    }
                    row.appendChild(cell);
                } */
                const deleteButton = document.createElement("td");
                deleteButton.innerHTML = `<span class="material-symbols-outlined">delete</span>`;
                deleteButton.onclick = async () => {
                    if (window.confirm("Desea borrar el producto?")) {
                        try {
                            await service.eliminarProducto(producto.id);
                            row.remove();
                            alert("Producto eliminado con éxito");
                        } catch (error) {
                            alert(`Ocurrio un error: ${error}`);
                        }
                    }
                };
                row.appendChild(deleteButton);
                tbody.appendChild(row);
            }
            table.insertBefore(tbody, table.lastChild);

        } else {
            const tfoot = table.querySelector("tfoot tr th");
            tfoot.replaceChildren(document.createTextNode("Aun no hay productos cargados"));
        }
    } catch (error) {
        alert(`Ocurrio un error: ${error}`);
    }
});