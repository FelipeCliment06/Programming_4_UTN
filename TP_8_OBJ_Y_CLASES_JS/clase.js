const car = {
    brand: "ford",
    model: "fiesta",
    year:"1995"
}

let prop="color";

car[prop]="red";

console.log(car);


const student = {
 name: "Lucía",
 age: 22,
 career: "Programación"
};

for(let clave in student){
    console.log(clave,":",student[clave]);
}


const data = '{"name":"Pedro","dob":{"year":2000,"month":5,"day":12}}';

let myArr = [1,2,3,4,5];

myArr.push(6);
myArr.pop();
myArr.shift();
myArr.unshift(6);

console.log(myArr.length);

if (myArr.includes(3)) console.log('3 is there');

const quickCopyOfMyArr = myArr.slice();
let slicedArr = myArr.slice(3);
// slice puede recibir start que es incluyente
// y end que es excluyente
// [3, +Infinity)