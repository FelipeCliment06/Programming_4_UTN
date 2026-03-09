//1
var Nombre= "felipe climent";
let Edad= 19;
const numPi= 3.1416;

console.log("Me llamo "+ Nombre +", tengo "+ Edad+ " años y el valor de PI es: "+numPi);

//------------------------------------------------------------------------------------------------

//2

let number= prompt("ingrese un numerito");
if(number %2==0){
    console.log("el numero es par");
}else{
    console.log("el num es impar");
}
if(number > 100){
    console.log("el numero es grande");
}else{
    console.log("el numero es menor");
}


//------------------------------------------------------------------------------------------------

//3

var index=1;
while(index<=10){
    console.log(2 ** index)
    index++;
}

//------------------------------------------------------------------------------------------------

//4

let nombreUsuario=prompt("Ingrese su nombre");
nombreUsuario= nombreUsuario ?? "invitado" ;
/*if(nombreUsuario===""){
    nombreUsuario="invitado"
}*/
console.log("Bienvenido "+ nombreUsuario);

//------------------------------------------------------------------------------------------------

//5

let clima= prompt("mira por la ventana y ingresa el clima que ves (lluvia, sol, nubes)");


const Msj_sol=["hace calor anda a tomar sol","hidratate ","usa protector solar"];
const Msj_lluvia=["te vas a mojar todo","no uses paragua no seas puto ","hace unas tortafritas"];
const Msj_nubes=["no saques la ropa afuera por las dudas","abrigate qsy"];

switch(clima){

    case "sol":
        for (const element of Msj_sol) {
            console.log(element);
        }
        break;
    case "lluvia":
        for (const element of Msj_lluvia) {
            console.log(element);
        }
        break;
    case "nubes":
        for (const element of Msj_nubes) {
            console.log(element);
        }
        break;

}




