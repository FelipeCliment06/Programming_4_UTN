/** 
 * @typedef {object} Libro
 * @property {number | string | undefined} id
 * @property {string} titulo
 * @property {string} autor
 * @property {number} aniopublicacion
 * @property {boolean} disponible
*/

var maxid = 0;
const baseURL = "http://localhost:3000/libros";

async function getAll() {
    let res = await fetch(baseURL);
    try {
        if (!res.ok) {
            throw new Error("Error en fetch: getAll()");
        }
        return res.json();
    } catch (error) {
        console.error(error.message);
    }
}

async function getByID(id) {
    let res = await fetch(baseURL + "/" + `${id}`);
    try {
        if (!res.ok) {
            throw new Error("Error en fetch: getByID()");
        }
        return res.json();
    } catch (error) {
        console.error(error.message);
    }
}

async function post(obj) {
    let res = await fetch(baseURL, { method: "POST", body: JSON.stringify(obj) });
    try {
        if (!res.ok) {
            throw new Error("Error en fetch: post()");
        }
        return res.json();
    } catch (error) {
        console.error(error.message);
    }
}

async function DELETE(id, bt) {
    let res = await fetch(baseURL + "/" + `${id}`, { method: "DELETE" });
    try {
        if (!res.ok) {
            throw new Error("Error en fetch: delete()");
        }
        let art = bt.closest("article");
        if (art) art.remove();
        return res.json();
    } catch (error) {
        console.error(error.message);
    }
}

function createArticle(e) {
    let article = document.createElement("article");

    if (e.disponible) {
        article.className = "tarjeta-libro disponible";
    }
    else {
        article.className = "tarjeta-libro no-disponible";
    }

    article.dataset.id = e.id;
    article.appendChild(createDivLibro(e));
    article.appendChild(createDivAcciones(e));
    return article;
}

function createDivLibro(e) {
    console.log(e);
    let div = document.createElement("div");
    div.className = "datos-libro";

    let title = document.createElement("h3");
    title.textContent = e.titulo;

    let pAutor = document.createElement("p");
    let strAutor = document.createElement("strong");
    strAutor.textContent = "Autor: ";
    pAutor.appendChild(strAutor);
    pAutor.appendChild(document.createTextNode(e.aniopublicacion));

    let pAnio = document.createElement("p");
    let strAnio = document.createElement("strong");
    strAnio.textContent = "Anio de Publicacion: ";
    pAnio.appendChild(strAnio);
    pAnio.appendChild(document.createTextNode(e.aniopublicacion));

    div.appendChild(title);
    div.appendChild(pAutor);
    div.appendChild(pAnio);

    return div;
}

function createDivAcciones(e) {
    let div = document.createElement("div");
    div.className = "acciones-tarjeta";
    div.appendChild(createBTEdit());
    div.appendChild(createBTDLT(e.id));
    return div;
}

function createBTDLT(id) {
    let bt = document.createElement("button");
    bt.textContent = "Eliminar";
    bt.className = "eliminar";
    bt.onclick = (e) => {
        e.preventDefault();
        DELETE(id, bt);
    }
    return bt;
}

function createBTEdit() {
    let bt = document.createElement("button");
    bt.textContent = "Editar";
    bt.className = "editar";
    bt.onclick = (e) => {
        e.preventDefault();
        alert("funcion no implementada");
    }
    return bt;
}

function Formulario() {
    let divContenedor = document.getElementById("contenedor-libros");
    let form = document.getElementById("formulario-libro");

    /** @type {Libro} */
    let book;

    form.addEventListener("submit", async (e) => {
        e.preventDefault();

        const [title, autor, anio, disponible] = form.getElementsByTagName("input");
        maxid += 1;
        book = {
            id: JSON.stringify(maxid),
            titulo: title.value,
            autor: autor.value,
            aniopublicacion: anio.value,
            disponible: disponible.checked
        };

        let res = await post(book);
        console.log("form/n" + res);
        let art = createArticle(res);
        divContenedor.appendChild(art);
    });


    form.addEventListener("reset", form.reset());
}
Formulario();


document.addEventListener("DOMContentLoaded", async () => {

    let divContainer = document.getElementById("contenedor-libros");

    let temp1 = document.getElementsByClassName("tarjeta-libro no-disponible");
    let articleNoDisponible = temp1[0];
    let temp2 = document.getElementsByClassName("tarjeta-libro disponible");
    let articleDisponible = temp2[0];

    let res = await getAll();
    console.log(res);
    if (res.length > 0) {
        maxid = Math.max(...res.map(a => a.id));
    }

    divContainer.firstElementChild.remove();
    res.forEach(e => {

        let art = createArticle(e);
        divContainer.appendChild(art);
    });
})