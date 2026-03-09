const URL = "http://localhost:3000/cuchillos";

const cuchillosContenedor = document.getElementById("contenedor-datos");
const cuchillosForm= document.getElementById("formulario-cuchillo");

const idInput= document.getElementById("idCuchillo");
const nombreInput= document.getElementById("nombre");
const tipoInput= document.getElementById("tipo");
const largoHojaInput= document.getElementById("largoHoja");
const largoTotalInput= document.getElementById("largoTotal");


async function getCuchillos() {
    cuchillosContenedor.innerHTML="";

    try {
        
    
        let response = await fetch(URL);
        let cuchillos= await response.json();

        cuchillos.forEach(cuchillo => {
            let card = document.createElement("article");
            card.className="tarjeta-cuchillo";
            card.innerHTML=`<div class="info-cuchillo">
                                <h3> Nombre: ${cuchillo.nombre}</h3>
                                <p>Tipo: ${cuchillo.tipo}</p>
                                <p>LargoHoja: ${cuchillo.largoHoja}</p>
                                <p>LargoTotal: ${cuchillo.largoTotal}</p>
                            </div>
                            <div class="acciones-tarjeta">
                                <button class="editar">editar</button>
                                <button class="eliminar">eliminar</button>
                            </div>`;

            card.querySelector(".editar").addEventListener("click", () => {//agregue editar 
                idInput.value = cuchillo.id;
                nombreInput.value=cuchillo.nombre;
                tipoInput.value=cuchillo.tipo;
                largoHojaInput.value=cuchillo.largoHoja;
                largoTotalInput.value=cuchillo.largoTotal;
                
            });

            card.querySelector(".eliminar").addEventListener("click", async () => {
                if(!confirm("Seguro quiere eliminar el cuchillo?"))return;
                try {
                    await fetch(`${URL}/${cuchillo.id}`,{method: "DELETE"})
                    getCuchillos();                    
                } catch (error) {
                    alert(error.message)
                }
            })

            cuchillosContenedor.appendChild(card)
            
        });
    } catch (error) {
        alert(error.message);
    }

}


cuchillosForm.addEventListener("submit", async (e) => {
    
    e.preventDefault();
    
    const id= idInput.value;

    const cuchilloData ={
        nombre: nombreInput.value,
        tipo: tipoInput.value,
        largoHoja: parseInt(largoHojaInput.value,10),
        largoTotal: parseInt(largoTotalInput.value,10)
    }
    
    if(!confirm("Seguro quiere guardar los datos?"))return;

    try {
        if(id){ //agrege un put
            
            await fetch(`${URL}/${id}`,{
                method: "PUT",
                body: JSON.stringify({id: parseInt(id,10), ...cuchilloData})

            });
        }else{
            
            await fetch(URL,{
                method:"POST",
                body:JSON.stringify(cuchilloData)
            });
        }

        cuchillosForm.reset();
        getCuchillos();
        idInput.value="";

    } catch (error) {
        alert(error.message)
    }

    
})


getCuchillos();