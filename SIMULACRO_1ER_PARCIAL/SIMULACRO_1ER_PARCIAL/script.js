
/* --------- Capa de servicio http --------- */
const baseURL = "http://localhost:3000/extraterrestres";

async function obtenerExtraterrestres() {
    return (await fetch(baseURL)).json();
}

async function guardarExtraterrestre(extraterrestre) {
    return (await fetch(baseURL, {
        method:"POST",
        body: JSON.stringify(extraterrestre)
    })).json();
    
}

async function modificarExtraterrestre(extraterrestre,id) {
    return (await fetch(`${baseURL}/${id}`,{
        method:"PUT",
        body: JSON.stringify(extraterrestre)
    })).json();
    
}

async function eliminarExtraterrestre(id) {
    return(await fetch(`${baseURL}/${id}`,{
        method:"DELETE"
    })).json();
}


let editando= false;
let idExtraterrestreEnModificacion=undefined;
let tarjetaExtraterrestreEnModificacion=null;

const contenedorDatos= document.querySelector(".contenedor-datos");

function renderizarExtraterrestre(extraterrestre){
    const article = document.createElement("article");
    article.className= "tarjeta-extraterrestre";
    article.dataset.id = extraterrestre.id; 

    article.innerHTML=`
                    <div class="datos-extraterrestre">
                        <h3>${extraterrestre.nombre}</h3>
                        <p>Planeta: ${extraterrestre.planeta}</p>
                        <p>Nivel_de_poder: ${extraterrestre.nivelPoder}</p>
                    </div>
                    <div class="acciones-tarjeta">
                        <button class="editar">editar</button>
                        <button class="eliminar">eliminar</button>
                    </div>
    `;

    return article;

}

const form = document.getElementsByTagName("form")[0];

document.addEventListener("DOMContentLoaded", async () => {

    const extraterrestres= await obtenerExtraterrestres();
    const p = contenedorDatos.getElementsByTagName("p")[0];

    if(extraterrestres.length == 0){
        p.innerHTML="No hay datos cargados.";
        return;
    }
    p.remove();

    for(let extraterrestre of extraterrestres){
        const tarjetaExtraterrestre = renderizarExtraterrestre(extraterrestre);

        const[editar,eliminar]= tarjetaExtraterrestre.getElementsByTagName("button");

        editar.addEventListener("click", async () =>{
            editando=true;
            idExtraterrestreEnModificacion=tarjetaExtraterrestre.dataset.id;
            tarjetaExtraterrestreEnModificacion= tarjetaExtraterrestre;
            const[nombre,planeta,nivelPoder]= inputs;
            nombre.value=extraterrestre.nombre;
            planeta.value=extraterrestre.planeta;
            nivelPoder.value=extraterrestre.nivelPoder;
            form.scrollIntoView({behavior:"smooth"});
        });

        eliminar.addEventListener("click", async () => {
            try {
                if(window.confirm(`desea eliminar a este chad ${extraterrestre.nombre}?`)){
                    await eliminarExtraterrestre(tarjetaExtraterrestre.dataset.id);
                    alert("Extraterrestre eliminado con exito");
                    tarjetaExtraterrestre.remove();

                }
                
                
            } catch (error) {
                alert(`Ha ocurrido un error: ${error}`);

            }
            
        });
        contenedorDatos.appendChild(tarjetaExtraterrestre);    
    }



})
