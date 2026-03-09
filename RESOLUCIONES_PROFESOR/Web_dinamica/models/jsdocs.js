/**
 * @typedef {'Cuarterío dulce' | 'Cuarterío salado' | 'Facturas' | 'Panadería' | 'Postres' | 'Sandwichería' | 'Servicio de Lunch' } Categoria
 * @description Los posibles estados de la enumeración de categorías de productos de panadería
 */

/**¿
 * @typedef {Object} Producto
 * @property {string | number | undefined} id
 * @property {string} nombre
 * @property {Categoria} categoria
 * @property {number} precio
 * @property {boolean} aptoCeliacos
 */