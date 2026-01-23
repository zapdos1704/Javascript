//Funciones
"use strict";
// function imp(dato){
//     //cuerpo de la funcion
//     console.log("Hola desde la función");
//     return toString(dato).length;
//     //return
// }
// let msg="Hola desde la función"
// let t;
// t=imp(msg);
// console.log(t);

// function modulo(parametros){
//     parametros[0]=35;
//     argumentos[0]=1;
//     return;
// }
// let argumentos=[25,78];
// console.log(argumentos[0]);
// console.log(modulo(argumentos));
// console.log(argumentos[0]);

// function cLetra(cadena){
//     for(let i=0; i<cadena.length;i++){
//         console.log(cadena[i]);
//         if(cadena[i]=='o'){
//             cadena='H0la';
//         }
//     }
//     cadena[1]=0;
//     console.log(cadena);
// }

// //funciones recursivas
// /*
//     function miFuncion(parametro){
//         Bloque del codigo
//         miFuncion(argumento);
//     }
// */

// function fRecursiva(n){
//     console.log(n);
//     n==1?null:fRecursiva(n-1);
// }

// fRecursiva(3);

// let persona={
//     nombre:'Edgar',
//     apellido:'Cortes',
//     edad:21,
//     idioma:'es',
//     email:'prueba@gmail.com',
//     get nCompleto(){
//         return this.nombre+' '+this.apellido;
//     },
//     get lang(){
//         return this.idioma.toUpperCase;
//     },
//     set slang(lang){
//         this.idioma=lang.toUpperCase;
//     },
//     set snombre(nombre){
//         this.nombre=nombre;
//     }
// }

// console.log(persona);
// console.log(persona.nCompleto);
// persona.tel='12345678910';
// console.log(persona);
// delete persona.tel;
// console.log(persona);
// persona.snombre='dsa';
// console.log(persona.nombre);
// console.log(persona.lang);
// persona.slang='en';
// console.log(persona.lang);

// let persona2=new Object();
// persona2.nombre='Edgar';
// persona2.apellido='Cortes';
// persona2.dir='Conocida';
// persona2.tel='12345678910';
// persona2.nCompleto=function(){
//     return this.nombre+' '+this.apellido;
// }

// console.log(persona2);
// console.log(persona2.nCompleto());
// console.log(persona2['tel']);

// //for in
// for(let propiedad in persona2){
//     console.log(propiedad+': '+persona2[propiedad]);

// }

// //otras formas de presentar informacion
// let personaArray=Object.values(persona);
// console.log(personaArray);

// let personaString=JSON.stringify(persona);
// console.log(personaString);

// persona.nombre='Edgar Cortes';
// console.log(persona.nombre);

// //Constructor
// function Persona(nombre,apellido,email,parentezco) {
//     this.nombre = nombre;
//     this.apellido = apellido;
//     this.email =email;
//     this.parentezco=parentezco;
// }

// let padre= new Persona('Edgar','Cortes','a@gmail.com','Padre');
// let madre= new Persona('Maria','Gamez','a@gmail.com','Madre');
// console.log(padre);
// console.log(madre);

//Arreglo con objeto, atributos nombre, apellido, email,parentezco|mostrar
/* 
    nombre:'' ......
    nombre:''......
*/

// let arre=[padre,madre];

// for(let pe in arre){
//     console.log('Posicion:'+pe);
//     for(let valor in arre[pe]){
//         console.log(valor+': '+arre[pe][valor]);
//     }
// }

function Computadora(procesador, memoria, tipo, marca, categoria) {
  this.procesador = procesador;
  this.memoria = memoria;
  this.tipo = tipo;
  this.marca = marca;
  this.categoria = categoria;
  this.Caracteristicas = function () {
    return `${this.tipo} ${this.marca} ${this.categoria} ${this.procesador} ${this.memoria}`;
  };
}

let c1 = new Computadora("CoreI9", "64GB", "Laptop", "MSI", "Gamer");
console.log(c1.Caracteristicas());

let miObjeto = new Object();
miObjeto = c1;
console.log(miObjeto);

//Protype
Computadora.prototype.almacenamiento = "SSD 480GB";

let miObjeto2 = {};
miObjeto2 = miObjeto;
miObjeto2.procesador = "CoreI7";
console.log(miObjeto);
miObjeto.procesador = "Ryzen9";
console.log(miObjeto2);

//METODO CALL
let persona1 = {
  nombre: "Edgar",
  apellido: "Cortes",
  nCompleto: function (titulo, tel) {
    return `${titulo} ${this.nombre} ${this.apellido} ${tel}`;
  },
};

let persona2 = {
  nombre: "Edgar",
  apellido: "Resendiz",
};

console.log(persona1.nCompleto("ISC", "31323131"));
console.log(persona1.nCompleto.call(persona2, "ISC", "31323131"));
console.log(persona1.nCompleto.apply(persona2, ["ISC", "31323131"]));
let arreglo = ["ISC", "31323131"];
console.log(persona1.nCompleto.apply(persona2, arreglo));
console.log(persona1.nCompleto());

//Clases
class Persona {
  constructor(nombre, apellido) {
    this.nombre = nombre;
    this.apellido = apellido;
  }
  get nom() {
    return this.nombre;
  }
  set nom(nombre) {
    this.nombre = nombre;
  }
  nCompleto(){
    return `El nombre es ${this.nombre} ${this.apellido}`;
  }
  toString(){
    return this.nCompleto();
  }
}

let persona3 = new Persona("Edgar", "Cortes");
console.log(persona3);
let persona4 = new Persona("Maria", "Gamez");
console.log(persona4);

console.log(persona3.nom);

persona3.nom = "Edgar Cortes";
console.log(persona3.nom);

class Familia {
  constructor(nombre, apellido, email, parentezco) {
    this.nombre = nombre;
    this.apellido = apellido;
    this.email = email;
    this.parentezco = parentezco;
  }
  get nom() {
    return this.nombre;
  }
  set nom(nombre) {
    this.nombre = nombre;
  }
  get ape() {
    return this.apellido;
  }
  set ape(apellido) {
    this.apellido = apellido;
  }
  get em() {
    return this.email;
  }
  set em(email) {
    this.email = email;
  }
  get pare() {
    return this.pare;
  }
  set pare(parentezco) {
    this.parentezco = parentezco;
  }
}
let padre = new Familia("Sergio", "Cortes", "q@gmail.com", "Padre"),
  madre = new Familia("Lorena", "Resendiz", "q@gmail.com", "Madre"),
  hermano = new Familia("Eduardo", "Cortes", "q@gmail.com", "Hermano"),
  hermana = new Familia("Erandi", "Cortes", "q@gmail.com", "Hermano");
let familia = [padre, madre, hermano, hermana];

console.log(familia[1].nom);
familia[1].nom = "LORE";

for (let pe in familia) {
  console.log("Posicion:" + pe);
  for (let valor in familia[pe]) {
    console.log(valor + ": " + familia[pe][valor]);
  }
}

class Empleado extends Persona {
  constructor(nombre, apellido, tarjeta, departamento) {
    super(nombre, apellido);
    this._tarjeta = tarjeta;
    this._departamento = departamento;
  }
  get tarjeta() {
    return this._tarjeta;
  }
  set tarjeta(tarjeta) {
    this._tarjeta = tarjeta;
  }
  get departamento() {
    return this._departamento;
  }
  set departamento(departamento) {
    this._departamento = departamento;
  }
  nCompleto() {
    return `${super.nCompleto()} datos laborales: Tarjeta: ${this._tarjeta} Departamento: ${this._departamento}`;
  }
}

/* 
Herencia
*/

let empleado1 = new Empleado(
  "Edgar",
  "Cortes",
  "544",
  "Sistemas y computación",
);

console.log(empleado1);
console.log(empleado1.nCompleto());
console.log(persona3.toString());
console.log(empleado1.toString());


