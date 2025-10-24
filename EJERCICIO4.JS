const prompt = require ("prompt-sync")();

let flagFormatoOK = true;

let a = prompt("introduzca a:"); 
a = Number(a);
if(Number.isNaN(a)){

    console.log("formatto incorrecto")
    flagFormatoOK = false;

}
let b = prompt("introduzca b:"); 
b = Number(b);

if(Number.isNaN(b)){

    console.log("formatto incorrecto");
    flagFormatoOK = false;
}
 let c = prompt("introduzca b:"); 
b = Number(c);
 
 
 if(Number.isNaN(c)){

    console.log("formatto incorrecto");
    flagFormatoOK = false;

}
if (flagFormatoOK) {

}


