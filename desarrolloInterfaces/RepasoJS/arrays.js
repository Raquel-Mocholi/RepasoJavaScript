const num = [10,9,7];

let resultat = [];
for (let i = 0; i<num.length;i++){
    resultat.push(num[i]*2);
}

console.log(resultat);

//Multi`lica cada elemento del array por 2. 
const nuevaResultatMap =num.map((unElementArray)=> unElementArray*2);
console.log(nuevaResultatMap);

//Un map siempre devolvera un array. Los parametros que recibimos no se modifican nunca, los originales no se tocan. 


//ejercicio de Map.
//Dividir el array por 5

const arrayNumeros = [5,10,15];

const nuevaArrayNumeros = arrayNumeros.map ((arrayElemento)=>arrayElemento/5);
console.log(nuevaArrayNumeros);

//Tens una array y hay que añadir un signo de exclamacion

const nombre = ['Anna','Joan', 'Maria'];
const nuevaArrayNombres = nombre.map ((unElementoMap)=>unElementoMap+"!");
console.log(nuevaArrayNombres);

//Elevear al cuadrado. Math es una clase y luego tiene un metodo que es para elevar por eso el POW, se pone un elemento y luego a que 
//Potencia lo hacemos. 

const numeroElevado =[2,4,6,8];
const nuevaArrayNumeroElevado = numeroElevado.map(unElemento=> Math.pow(unElemento,2));
console.log(nuevaArrayNumeroElevado);


//.filter();
//Filtrar solo qiero un array que cumpla esa condicion. 
//Hace un array donde cumple una condicion que tu le hayan pedido. 
//Ejemplo de filter
const numeros = [1, 2, 3, 4, 5, 6];
const parells = numeros.filter(num => num % 2 === 0);
console.log(parells); // [2, 4, 6]

//Ejemplo de filter, coger los numeros que sean mayores que 5

const numero2 =[2,7,4,10];
const majors = numero2.filter(num => num > 5);
console.log (majors);

//A partir de ese array que ocupen una posicion impar. 
const impares = numero2.filter((num, pos )=> pos % 2 != 0);
console.log(impares);



//.forEach()
const fruits = ["poma", "pera", "plàtan"];
fruits.forEach((fruit, index) => {
console.log(index, fruit);
});
//Con el for each se modifica la array original. El enunciado siempre es MUESTRA, es una pista de utilizar el for each
console.log();

const multiplicar =[2,4,6];
multiplicar.forEach((num,pos)=>{
    console.log(pos,num*3)
});

console.log();
//Mostra en pantalla "Hola, NOM" per a cada nom de ["Anna", "Joan", "Maria"].

const cadenaNombres = ["Anna", "Joan", "Maria"];
cadenaNombres.forEach((nombre )=>{
    console.log("// Hola, " + nombre);
});

console.log( );


//.reduce()
//Se suma esa array de numeros. El 0 es el valor inicial, si no se pone seria 1
/*
const numeros2 = [1, 2, 3, 4];
const suma = numeros2.reduce((acc, num) => acc + num);
console.log(suma); // 10
*/


