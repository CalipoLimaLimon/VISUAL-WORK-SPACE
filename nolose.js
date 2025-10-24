let prompt = require ("prompt-sync")();

let a = prompt("introduzca a:");

let b = prompt("introduzca b:");
//patron de intercambio 

btemporal = b;
b=a;
a=btemporal;

//bactip tb para declarar cadenas 
console.log(`a=${a}, b = ${b}`);

//sin interpolacion de cadenas
