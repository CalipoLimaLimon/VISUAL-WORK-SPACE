let prompt = require ("prompt-sync")();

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

if (flagFormatoOK) {

if (a>b){
    console.log(`el maximo es ${a}`);
}else if (a==b){
    console.log(`son iguales`);
}else {
    console.log(`el mayor es ${b}`); 



}
}