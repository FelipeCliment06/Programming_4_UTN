//1
/*
let num1= prompt("ingrese el num1");
let num2= prompt("ingrese el num2");

let resultado;

function resta(num1,num2){
    if(num1 === undefined) return -num2;
    if(num2 === undefined) return num1;
    return num1 - num2
    
}

console.log(resta(num1,num2));


//----------------------------------------------------------------------------------------------------------

//2

let num= prompt("ingrese un num");
const triple= (num)=> num + num + num;

console.log(triple(parseInt (num)));

*/
//----------------------------------------------------------------------------------------------------------

//3
let numeritos = [];
let numAux;


   do {
    numAux = prompt("Ingrese un número (o Cancel para salir):");

    if (numAux !== null) { // si no canceló
        let number2 = Number(numAux);

        if (!isNaN(number2)) {
            numeritos.push(number2);
        } else {
            alert("Eso no es un número válido");
        }
    }

} while (numAux !== null);


function promedio(...nums){

    let numbers=0;
    for(let i=0; i<nums.length; i++){
        numbers += nums[i];
    }

    return numbers/nums.length;
}

console.log("numeros ingresados: "+ numeritos)
console.log("el promedio de los numeros ingresados es: " + promedio(...numeritos));







