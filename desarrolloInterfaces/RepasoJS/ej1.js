// Creamos una arry de 1-4
//let se utiliza para modificar un array, por lo tanto es const 
//const para declarar variables que no cambian. 

const arrayDePrueba = [1, 2, 3, 4];
//Array vacia para guardar la nueva por eso el let. 
let resultadoArray= [];


//arrayDePrueba.map(arrayDePrueba => console.log(arrayDePrueba));


//Lafuncion es con una flecha con un parametro. 
const sumaUno = (unElementoArray) => unElementoArray + 1 

for (let i = 0; i < arrayDePrueba.length; i++) {
    //Se ha creado una funcion que suma uno a cada elemento del array. 
    resultadoArray [i] = sumaUno[arrayDePrueba[i]];
}

console.log(resultadoArray);

console.log("Hola");

function sumarUn (unElementoArray) {
    return unElementoArray + 1;    
}


//Con el max, lo que hace es con la funcion de Math te compara los tres parametros. 
const max =(a,b,c)=>{
    let unMax = Math.max(a,b);
    return Math.max(unMax,c);
}
//Si no tenemos el console log no se puede ver el resultado. Es como si pusieramos el sout en java. 
//Para comtanerar es con el + como en java. 
console.log("El maximo es " + max(5,3,9));

//Se puede hacer una funcon con flecha sin parametros.
//Si hay mas de una linea de codigo, se utilizan las llaves, pero si solo hay una linea no hacen falta.

const saluda = () => {
    console.log("Hola");
    console.log("Que tal");
}   
saluda();



