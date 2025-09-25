
//Utilitza .filter() per quedar-te només amb els nombres parells de l’array [1, 2, 3, 4, 5, 6].

const arrayNum = [1, 2, 3, 4, 5, 6];

const separarNumeros = arrayNum.filter(num=> num %2 === 0);
console.log(separarNumeros);

//Utilitza.filter() per trobar les paraules més llargues de 3 lletres en ["sol", "pluja", "mar"].

const contarParaules = ["sol", "pluja", "mar"];
const contarParaules2 =contarParaules.filter(lletres => lletres.length >3 );
console.log(contarParaules2);

//Utilitza.reduce() per multiplicar tots els números de [2, 3, 4].

const sumar =[2, 3, 4];
const sumarNum = sumar.reduce((multiplicar, unNum)=>multiplicar*unNum);
console.log(sumarNum);

//Utilitza.reduce() per concatenar ['Hola', 'món']. Hay que inicializarlo cuando hay que juntar las palabras. 
const conca =['Hola', 'món'];
const conca2 = conca.reduce((separador,palabras)=>separador+palabras,"");
console.log(conca2);