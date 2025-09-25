
//A partir d'un array de numeros, mostra la suma de tots ells
let array1 = [1, 2, 3, 4, 5, 6, 7, 8, 9];
const sumaArray = array1.reduce((accio,num)=>accio+num);
console.log(sumaArray);

//45

//A partir d'un array d'strings i numeros, mostra un string que els continga tots
let array2 = ['a', 1, 'b', 2, 'c', 3];
// a1b2c3

const conca= array2.reduce((accio,letras)=>accio+letras);
console.log(conca);

// A partir d'un array de dies, em torne un OBJECTE amb tants atributs com dies i la posició de cada dia
// És a dir per a l'array ['dilluns', 'dimarts', 'dimecres'] 
// torne un objecte {dilluns:0, dimarts:1, dimecres:2}
let dies = ['dilluns', 'dimarts', 'dimecres'];
/*
const bucleDies = dies.forEach((dies,index)=>{
    console.log(dies+": ",index);
})
    */
   const concaDies = dies.reduce((accio,dies,index)=>accio +" "+ dies + ": " + index,0);
   console.log(concaDies);

   const objResultat = dies.reduce((nouObj,unDia,pos)=>{
        nouObj[unDia]=pos;
        return nouObj;
   },{});

   console.log(objResultat);
  

//A partir d'un array amb objectes Musics (nom i instrument que toca)
//Que torne un array amb els noms de tots els components
// [ 'Joan', 'Pep', 'Vicent Lloret', 'Ariadna', 'Guillem' ]
let musics = [
    {'nom': 'Joan', 'instrument': 'vocal'},
    {'nom': 'Pep', 'instrument': 'guitarra'},
    {'nom': 'Vicent Lloret', 'instrument': 'guitarra'},
    {'nom': 'Ariadna', 'instrument': 'bateria'},
    {'nom': 'Guillem', 'instrument': 'baix'}
]
    let arrayMusicos = [];
 musics.forEach((unMusic) =>arrayMusicos.push(unMusic.nom));
console.log(arrayMusicos);


//Ara feu-ho utilitzant map() //Si el array es del mismo tamaño es un map. pero si quiero que me lo reduzca sera un Reduce(), sino un filter

const musicMap = musics.map((unMusic)=>unMusic.nom);
console.log(musicMap);

//Ara que torne un array només amb els noms del musics que toquen la guitarra
//['Pep', 'Vicent Lloret']
const guitarra =musics.map((unElement)=>unElement.instrument);
console.log(guitarra);

const guitarraNombre =guitarra.filter((instrument)=>instrument.length>=8);
console.log(guitarraNombre);

guitarraNombre.map((unElement)=>unElement.nom);
console.log(guitarraNombre);

//Amb reduce
//['Pep', 'Vicent Lloret']
//----------------------------------------------------------------------------------

const users = [
    {
        id: 1,
        name: "Jonathon Haley",
        username: "Monte.Weber2",
        email: "Daphne43@yahoo.com",
        phone: "1-563-675-1857 x11708",
        website: "carmela.net",
        password: "hashed_password"
    },
    {
        id: 2,
        name: "Dean John",
        username: "dd.1",
        email: "deno@google.com",
        phone: "1-123-543-1857 123212",
        website: "dd.net",
        password: "Dean_hashed_password"
    }]


[
    {
        email: 'Daphne43@yahoo.com',
        website: 'carmela.net',
        phone: '1-563-675-1857 x11708'
    },
    {
        email: 'deno@google.com',
        website: 'dd.net',
        phone: '1-123-543-1857 123212'
    }
]

/*
    const contactoInfo = users.map(element) => { return([
        element.email, element.phone, element.website
    ]

})
    */

    const contactoInfo = users.map(({email,website,phone}) => ({email,website,phone}));
    console.log(contactoInfo);

//-----------------------------------------------------
//A partir d'un arrar de comandes com el proporcionat
let comandes = [
    {
        client: {
            nom: "Manel Viel"
        },
        productes: [
            {
                id: 1,
                nom: "Taronges"
            }, {
                id: 2,
                nom: "Pomes"
            }
        ]
    }, {
        client: {
            nom: "Joan Mi"
        },
        productes: [
            {
                id: 3,
                nom: "Peres"
            }, {
                id: 2,
                nom: "Pomes"
            }
        ]
    }, {
        client: {
            nom: "Tomas Marin"
        },
        productes: [
            {
                id: 4,
                nom: "Freses"
            }, {
                id: 2,
                nom: "Peres"
            }, {
                id: 1,
                nom: "Platans"
            }
        ]
    }
]

// tornar un array anomenat llistat de comandes, on cada element siga un array d'objectes on 
// aparega només el client i el producte de la seua comanda.
// Exemple:

//llistatDeComandes => [
//    [
//        { client: 'Manel Viel', productes: 'Taronges' },
//        { client: 'Manel Viel', productes: 'Pomes' }
//    ],
//    [
//        { client: 'Joan Mi', productes: 'Peres' },
//         { client: 'Joan Mi', productes: 'Pomes' }
//     ],
//     [
//         { client: 'Tomas Marin', productes: 'Freses' },
//         { client: 'Tomas Marin', productes: 'Peres' },
//         { client: 'Tomas Marin', productes: 'Platans' }
//     ]
// ]

/*
 const llistatDeComandes = comandes.map((element) => {
    return {[
        element.client.nom, element.producte;

 
    console.log(llistatDeComandes);

    */
/*
    const listaComandes = comandes.map((elem) => {
       return comandes.productes.map(producto) => {
            return{
                cliente: elem.comanda.client.nom,
                productes: producto.nom
            } }
            
            })
    
            */
        

