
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

});

const form = document.getElementsByTagName("form")[0];


form.querySelector(`button[type="reset"]`).addEventListener("click", ()=>{
    editando=false;
});


function editarTarjetaExtraterrestre(tarjetaExtraterrestre){
            editando=true;
            idExtraterrestreEnModificacion=tarjetaExtraterrestre.dataset.id;
            tarjetaExtraterrestreEnModificacion= tarjetaExtraterrestre;
            const[nombre,planeta,nivelPoder]= inputs;
            nombre.value=tarjetaExtraterrestre.nombre;
            planeta.value=extraterrestre.planeta;
            nivelPoder.value=extraterrestre.nivelPoder;
            form.scrollIntoView({behavior:"smooth"});
        };



async function eliminarTatjetaExtraterrestre(tarjetaExtraterrestre, nombre) {
            try {
                if(window.confirm(`desea eliminar a este chad ${extraterrestre.nombre}?`)){
                    await eliminarExtraterrestre(tarjetaExtraterrestre.dataset.id);
                    alert("Extraterrestre eliminado con exito");
                    tarjetaExtraterrestre.remove();

                }
                
                
            } catch (error) {
                alert(`Ha ocurrido un error: ${error}`);

            }
            
};


const inputs = form.getElementsByTagName("input");
const nombre = document.getElementById("nombre");
const planeta = document.getElementById("planeta");
const nivelPoder=document.getElementById("nivelPoder");



form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const formModel={
        nombre: '',
        planeta: '',
        nivelPoder: 0
    };

    for(let input of inputs){
        if(input.value.trim()== ""){
            alert(`Campo ${input.name} no puede permanecer vacío`);
        }
        if(input.type == 'number'){
            formModel[input.id] = Number(input.value);
        }else{
            formModel[input.id] = input.value;
        }
    }

    if(window.confirm("Desea confirmar los datos?")){
        try{
            if(editando){
                const extraterrestre = await modificarExtraterrestre(formModel, idExtraterrestreEnModificacion);
                tarjetaExtraterrestreEnModificacion.firstElementChild.innerHTML= `
                <h3>${extraterrestre.nombre}</h3>
                <p>Planeta: ${extraterrestre.planeta}</p>
                <p>Nivel_de_poder: ${extraterrestre.planeta}</p>`;
                
            }else{
                const extraterrestre = await guardarExtraterrestre(formModel);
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
            alert(`Extraterrestre ${editando ? "modificando" : "agregado"} con exito`);
            editando=false;
            form.reset();

        }catch (error){
            alert(`Ocurrio un error:${error} `);
        }
   }  
});




