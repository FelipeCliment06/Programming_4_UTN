const baseURL = 'http://localhost:3000/productos';

export class ProductService {

    /**
     * @returns {Promise<Producto[]>}
     */
    async obtenerProductos() {
        const res = await fetch(baseURL);

        if (res.ok) {
            return res.json();
        }
        return [];
    }

    /**
     * @param {Producto} producto 
     * @returns {Promise<Producto[]}
     */
    async agregarProducto(producto) {
        return (await fetch(baseURL, {
            method: "POST",
            body: JSON.stringify(producto)
        })).json();
    }

    /**
     * @param {Producto} producto 
     * @param {number | string} id 
     * @returns {Promise<Producto}
     */
    async modificarProducto(producto, id) {
        return (await fetch(`${baseURL}/${id}`, {
            method: "PATCH",
            body: JSON.stringify(producto)
        })).json();
    }

    /**
     * @param {number | string} id 
     */
    async eliminarProducto(id) {
        return (await fetch(`${baseURL}/${id}`, {
            method: "DELETE"
        })).json();
    }
}