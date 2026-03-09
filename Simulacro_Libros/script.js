// const baseUrl = "http://localhost:3000/libros";

// const libroForm = document.getElementById("formulario-libro");
// const librosContenedor= document.getElementById("contenedor-datos");

// const idInput = document.getElementById("id-libro")
// const tituloInput = document.getElementById("titulo");
// const autorInput = document.getElementById("autor");
// const añoPublicacionInput = document.getElementById("añoPublicacion");


// async function getLibros() {
//     librosContenedor.innerHTML=" ";
    
//     try{
//         let response= await fetch(baseUrl);
//         let libros = await response.json();

        
        

//         libros.forEach(libro => {
//             let tarjeta = document.createElement("article");
//             tarjeta.className="tarjeta-libro";
//             tarjeta.innerHTML=`
//                                 <div class="datos-libro">
//                                     <h3>${libro.titulo}</h3>
//                                     <p>Autor: ${libro.autor}</p>
//                                     <p>Año de Publicación: ${libro.añoPublicacion}</p>
//                                 </div>
//                                 <div class="acciones-tarjeta">
//                                     <button class="editar">Editar</button>
//                                     <button class="Eliminar">Eliminar</button>
//                                 </div>` ;

//             tarjeta.querySelector(".editar").addEventListener("click",() => {
//                 idInput.value = libro.id; 
//                 tituloInput.value=libro.titulo;
//                 autorInput.value=libro.autor;
//                 añoPublicacionInput.value=libro.añoPublicacion;
//             });

//             tarjeta.querySelector(".Eliminar").addEventListener("click", async () => {
//                 if(!confirm("Desea eliminar el libro?"))return;
//                 try{
//                 await fetch(`${baseUrl}/${libro.id}`,{method: "DELETE"});
//                 getLibros();
//                 }catch(err){
//                     alert(err.message);
//                 }
                
//             });

//             librosContenedor.appendChild(tarjeta);

//         });

        

//     }catch(err){
//         alert(err.message);
//     }
    
// }

// libroForm.addEventListener("submit", async (e) => {
//     e.preventDefault();

//     const id = idInput.value;

//     const libroData={
//         titulo:tituloInput.value,
//         autor: autorInput.value,
//         añoPublicacion: parseInt(añoPublicacionInput.value,10)
//     };
//     try{
        
//         if(id){
//                 await fetch(`${baseUrl}/${id}`,{
//                 method: "PUT",
//                 body:JSON.stringify({id: parseInt(id,10), ...libroData }) 
//             });

//         }else{
//                 await fetch(baseUrl,{
//                 method: "POST",
//                 body: JSON.stringify(libroData)
//             })
//         }
//         libroForm.reset();
//         idInput.value= "";
//         getLibros();
//     }catch(err){
//         alert(err.message);
//     }
    
    
// })

// getLibros();




const BASE_URL = "http://localhost:3000/libros";

const libroForm= document.getElementById("formulario-libro");
const libroContainer = document.getElementById("contenedor-datos");


const idInput = document.getElementById("id-libro")
const tituloInput = document.getElementById("titulo");
const autorInput = document.getElementById("autor");
const añoPublicacionInput = document.getElementById("añoPublicacion");


async function getLibros() {
    libroContainer.innerHTML=""

    try {
        let response= await fetch(BASE_URL);
        let libros= await response.json();

        libros.forEach(libro => {
            let tarjet = document.createElement("article");
            tarjet.className= "tarjeta-libro";
            tarjet.innerHTML=`
            <div class="datos-libro">
                        <h3>${libro.titulo}</h3>
                        <p>Autor: ${libro.autor}</p>
                        <p>Año de Publicación: ${libro.añoPublicacion}</p>
                    </div>
                    <div class="acciones-tarjeta">
                        <button class="editar">Editar</button>
                        <button class="Eliminar">Eliminar</button>
                    </div>`


            tarjet.querySelector(".editar").addEventListener("click", () => {
                
                idInput.value= libro.id;
                tituloInput.value=libro.titulo;
                autorInput.value=libro.autor;
                añoPublicacionInput.value=libro.añoPublicacion;
                
            });

            tarjet.querySelector(".Eliminar").addEventListener("click", async () => {
                try {
                    await fetch(`${BASE_URL}/${libro.id}`,{method: "DELETE"});
                } catch (error) {
                    alert(error.message);
                }
                
            });

            libroContainer.appendChild(tarjet);

            });
        
    } catch (error) {
        alert(error.message)
    }
    
}

libroForm.addEventListener("submit",async (e) => {
    e.preventDefault();
    
    const id= idInput.value;

    const libroData= {
        titulo: tituloInput.value,
        autor: autorInput.value,
        añoPublicacion: parseInt(autorInput.value,10)
    }

    if(id){

        await fetch(`${BASE_URL}/${id}`,{
            method:"PUT",
            body:JSON.stringify({id: parseInt(id,10), ...libroData})
        });

    }else{
        await fetch(BASE_URL,{
            method:"POST",
            body: JSON.stringify(libroData)
        })
    }

    libroForm.reset();
    idInput.value="";
    getLibros();    

});


getLibros();









