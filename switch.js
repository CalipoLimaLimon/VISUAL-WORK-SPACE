let prompt = require("propmt-sync")();

let noraStr = prompt("Introduzca calificacion");
let notaNum = Number(notaStr);
switch (notaNum) {
    case 1:
    case 2:
    case 3: 
    case 4: 
    console.log("suspenso");
        
        break;
    case 5:
    case 6:
         console.log("bien");

    default: 
    console.log("valor fuera de rango")
        break;
}