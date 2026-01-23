
"use strict";
/*
    Ejercicio 1:
    1. Crear un programa que verifique si una persona es mayor de edad
    2. uso de variables y constantes
    3. uso template strings para presentar los resultados
    4. uso de la condicional if-else-if

    Ejercicio 2:
    1. realizar un programa que de acuerdo a un numero diga que dia de la semana es, recordando que la semana incia en 1 
        y es domingo
    2. uso de la estructura switch
*/

/*
    3.Sumar los elementos de un vector(minimo 30 valores)
    4.sacar el promedio del valor sumado
    5.definir una matriz cuadrada y sumar todos sus elementos
    6.desarrolla programa de las torres de hanoi 5 discos y 3 postes
    7.desarrolla la solucion de problemas de una matriz de gauss jordan de una matriz de 2x2
    8.realiza la transpuesta de una matriz
    9.sacar el promedio  de cada renglon de una matriz y guardarlo en un vector y en un otro vector sacar la serie fibonacci
    10.multiplicar dos matrices
*/

/* Realiza un programa recursivo para alimentar a un vector de 20 elementos con especies de 
   pajaros, a la vez en la misma funcion llenar otro vector con los alimentos donde correspondan 
   los alimentos a cada especie de pajaro, realiza la funcion para recorrer y mostrar los vectores.

   Realiza un programa recursivo para calcular el numero de control de todos los compañeros de tu clase
   donde se almacenen los datos en una matriz y el numero de control generado en un vector.
*/



//Ejercicio 1
const MAYOR_EDAD = 18;
let edadPersona = 20;

if (edadPersona >= MAYOR_EDAD)
  console.log(
    `La persona tiene ${edadPersona} años, por lo tanto es mayor de edad`,
  );
else if (edadPersona < 0)
  console.log(`La persona tiene ${edadPersona} años, dato incorrecto`);
else
  console.log(
    `La persona tiene ${edadPersona} años, por lo tanto es menor de edad`,
  );

//Ejercicio 2
let diaSemana = 1;
switch (diaSemana) {
  case 1:
    console.log("El día es Domingo");
    break;
  case 2:
    console.log("El día es Lunes");
    break;
  case 3:
    console.log("El día es Martes");
    break;
  case 4:
    console.log("El día es Miércoles");
    break;
  case 5:
    console.log("El día es Jueves");
    break;
  case 6:
    console.log("El día es Viernes");
    break;
  case 7:
    console.log("El día es Sábado");
    break;
  default:
    console.log("El número no corresponde a un día de la semana");
    break;
}

//Ejercicio 3
let vectorNumeros = [];
let suma = 0,
  a = 123,
  b = 456,
  m = 15;
for (let i = 0; i < 30; i++) {
  vectorNumeros[i] = Math.floor(Math.random() * i);
  suma += vectorNumeros[i];
}
console.log(suma);

//Ejercicio 4
let promedio = suma / 30;
console.log(`El promedio es: ${promedio}`);

//Ejercicio 5
let matrizCuadrada = [
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9],
];

for (let r = 0; r < matrizCuadrada.length; r++) {
  for (let c = 0; c < matrizCuadrada[r].length; c++) {
    suma += matrizCuadrada[r][c];
  }
}

console.log(`La suma de la matriz cuadrada es: ${suma}`);

//Ejercicio 6
let n = 5;
let total = 2 ** n - 1;
let t1 = [5, 4, 3, 2, 1];
let t2 = [];
let t3 = [];
let d1, d2, d3;

for (let i = 1; i <= total; i++) {
    if (i % 3 == 1) {
        d1 = t1[t1.length - 1];
        d3 = t3[t3.length - 1];
        if (t3.length == 0 || (t1.length > 0 && d1 < d3)) {
            t3.push(t1.pop());
            console.log(`Mover disco ${d1} de Torre 1 a Torre 3`);
        } else {
            t1.push(t3.pop());
            console.log(`Mover disco ${d3} de Torre 3 a Torre 1`);
        }
    } else if (i % 3 == 2) {
        d1 = t1[t1.length - 1];
        d2 = t2[t2.length - 1];
        if (t2.length == 0 || (t1.length > 0 && d1 < d2)) {
            t2.push(t1.pop());
            console.log(`Mover disco ${d1} de Torre 1 a Torre 2`);
        } else {
            t1.push(t2.pop());
            console.log(`Mover disco ${d2} de Torre 2 a Torre 1`);
        }
    } else {
        d2 = t2[t2.length - 1];
        d3 = t3[t3.length - 1];
        if (t3.length == 0 || (t2.length > 0 && d2 < d3)) {
            t3.push(t2.pop());
            console.log(`Mover disco ${d2} de Torre 2 a Torre 3`);
        } else {
            t2.push(t3.pop());
            console.log(`Mover disco ${d3} de Torre 3 a Torre 2`);
        }
    }
    console.log(t1+' | '+t2+' | '+t3);
    
}

//Ejercicio 7
let matriz = [
    [2, 1, 5], 
    [1, -1, 1]
];

let pivote = matriz[0][0];
matriz[0][0] /= pivote;
matriz[0][1] /= pivote;
matriz[0][2] /= pivote;

let factor = matriz[1][0];
matriz[1][0] -= factor * matriz[0][0];
matriz[1][1] -= factor * matriz[0][1];
matriz[1][2] -= factor * matriz[0][2];

pivote = matriz[1][1];
matriz[1][1] /= pivote;
matriz[1][2] /= pivote;

factor = matriz[0][1];
matriz[0][1] -= factor * matriz[1][1];
matriz[0][2] -= factor * matriz[1][2];

console.log(`x = ${matriz[0][2]}`);
console.log(`y = ${matriz[1][2]}`);


//Ejercicio 8
let original = [
    [1, 2, 3],
    [4, 5, 6]
];
let transpuesta = [];

for (let j = 0; j < 3; j++) {
    transpuesta[j] = [];
    for (let i = 0; i < 2; i++) {
        transpuesta[j][i] = original[i][j];
    }
}

console.log(transpuesta);

//Ejercicio 9
let calificaciones = [
    [10, 9, 8],
    [7, 6, 8],
    [9, 9, 9]
];
let promedios = [];
let sumaa = 0;

for (let i = 0; i < calificaciones.length; i++) {
    sumaa = 0;
    for (let c = 0; c < calificaciones[i].length; c++) {
        sumaa += calificaciones[i][c];
    }
    promedios[i] = sumaa / calificaciones[i].length;
}
console.log(promedios);

let fibonacci = [];
fibonacci[0] = 0;
fibonacci[1] = 1;

for (let i = 2; i < 10; i++) {
    fibonacci[i] = fibonacci[i - 1] + fibonacci[i - 2];
}
console.log(fibonacci);


//Ejercicio 10
let A = [
    [1, 2],
    [3, 4]
];
let B = [
    [5, 6],
    [7, 8]
];
let C = [];

for (let i = 0; i < 2; i++) {
    C[i] = [];
    for (let j = 0; j < 2; j++) {
        let suma = 0;
        for (let k = 0; k < 2; k++) {
            suma += A[i][k] * B[k][j];
        }
        C[i][j] = suma;
    }
}

console.log(C);


//Ejercicios Clases

// Ejercicio 1
class VerificarEdad {
    constructor(edad) {
        this.edadPersona = edad;
        this.MAYOR_EDAD = 18;
    }

    get validar() {
        if (this.edadPersona >= this.MAYOR_EDAD)
            return `La persona tiene ${this.edadPersona} años, por lo tanto es mayor de edad`;
        else if (this.edadPersona < 0)
            return `La persona tiene ${this.edadPersona} años, dato incorrecto`;
        else
            return `La persona tiene ${this.edadPersona} años, por lo tanto es menor de edad`;
    }
}
let ej1 = new VerificarEdad(20);
console.log(ej1.validar);


// Ejercicio 2
class DiaSemana {
    constructor(dia) {
        this.diaSemana = dia;
    }

    get mostrarDia() {
        switch (this.diaSemana) {
            case 1: return "El día es Domingo";
            case 2: return "El día es Lunes";
            case 3: return "El día es Martes";
            case 4: return "El día es Miércoles";
            case 5: return "El día es Jueves";
            case 6: return "El día es Viernes";
            case 7: return "El día es Sábado";
            default: return "El número no corresponde a un día de la semana";
        }
    }
}
let ej2 = new DiaSemana(1);
console.log(ej2.mostrarDia);


// Ejercicio 3 y 4
class OperacionesVector {
    constructor() {
        this.vectorNumeros = [];
        this.suma = 0;
        for (let i = 0; i < 30; i++) {
            this.vectorNumeros[i] = Math.floor(Math.random() * i);
        }
    }

    get calcularSuma() {
        this.suma = 0;
        for (let i = 0; i < 30; i++) {
            this.suma += this.vectorNumeros[i];
        }
        return this.suma;
    }

    get calcularPromedio() {
        this.calcularSuma; 
        return this.suma / 30;
    }
}
let ej3y4 = new OperacionesVector();
console.log(ej3y4.calcularSuma);
console.log(`El promedio es: ${ej3y4.calcularPromedio}`);


// Ejercicio 5
class SumaMatriz {
    constructor(matriz) {
        this.matrizCuadrada = matriz;
        this.suma = 0;
    }

    get calcular() {
        for (let r = 0; r < this.matrizCuadrada.length; r++) {
            for (let c = 0; c < this.matrizCuadrada[r].length; c++) {
                this.suma += this.matrizCuadrada[r][c];
            }
        }
        return `La suma de la matriz cuadrada es: ${this.suma}`;
    }
}
let matrizEj5 = [[1, 2, 3], [4, 5, 6], [7, 8, 9]];
let ej5 = new SumaMatriz(matrizEj5);
console.log(ej5.calcular);


// Ejercicio 6
class TorresHanoi {
    constructor(n) {
        this.n = n;
        this.t1 = [5, 4, 3, 2, 1];
        this.t2 = [];
        this.t3 = [];
    }

    get resolver() {
        let total = 2 ** this.n - 1;
        let d1, d2, d3;
        
        for (let i = 1; i <= total; i++) {
            if (i % 3 == 1) {
                d1 = this.t1[this.t1.length - 1];
                d3 = this.t3[this.t3.length - 1];
                if (this.t3.length == 0 || (this.t1.length > 0 && d1 < d3)) {
                    this.t3.push(this.t1.pop());
                    console.log(`Mover disco ${d1} de Torre 1 a Torre 3`);
                } else {
                    this.t1.push(this.t3.pop());
                    console.log(`Mover disco ${d3} de Torre 3 a Torre 1`);
                }
            } else if (i % 3 == 2) {
                d1 = this.t1[this.t1.length - 1];
                d2 = this.t2[this.t2.length - 1];
                if (this.t2.length == 0 || (this.t1.length > 0 && d1 < d2)) {
                    this.t2.push(this.t1.pop());
                    console.log(`Mover disco ${d1} de Torre 1 a Torre 2`);
                } else {
                    this.t1.push(this.t2.pop());
                    console.log(`Mover disco ${d2} de Torre 2 a Torre 1`);
                }
            } else {
                d2 = this.t2[this.t2.length - 1];
                d3 = this.t3[this.t3.length - 1];
                if (this.t3.length == 0 || (this.t2.length > 0 && d2 < d3)) {
                    this.t3.push(this.t2.pop());
                    console.log(`Mover disco ${d2} de Torre 2 a Torre 3`);
                } else {
                    this.t2.push(this.t3.pop());
                    console.log(`Mover disco ${d3} de Torre 3 a Torre 2`);
                }
            }
            console.log(this.t1 + ' | ' + this.t2 + ' | ' + this.t3);
        }
        return "Juego Terminado";
    }
}
let ej6 = new TorresHanoi(5);
console.log(ej6.resolver);


// Ejercicio 7
class GaussJordan {
    constructor(matriz) {
        this.matriz = matriz;
    }

    get solucionar() {
        let pivote = this.matriz[0][0];
        this.matriz[0][0] /= pivote;
        this.matriz[0][1] /= pivote;
        this.matriz[0][2] /= pivote;

        let factor = this.matriz[1][0];
        this.matriz[1][0] -= factor * this.matriz[0][0];
        this.matriz[1][1] -= factor * this.matriz[0][1];
        this.matriz[1][2] -= factor * this.matriz[0][2];

        pivote = this.matriz[1][1];
        this.matriz[1][1] /= pivote;
        this.matriz[1][2] /= pivote;

        factor = this.matriz[0][1];
        this.matriz[0][1] -= factor * this.matriz[1][1];
        this.matriz[0][2] -= factor * this.matriz[1][2];

        console.log(`x = ${this.matriz[0][2]}`);
        console.log(`y = ${this.matriz[1][2]}`);
        return this.matriz;
    }
}
let ej7 = new GaussJordan([[2, 1, 5], [1, -1, 1]]);
ej7.solucionar;


// Ejercicio 8
class Transpuesta {
    constructor(matriz) {
        this.original = matriz;
        this.transpuesta = [];
    }

    get calcular() {
        for (let j = 0; j < 3; j++) {
            this.transpuesta[j] = [];
            for (let i = 0; i < 2; i++) {
                this.transpuesta[j][i] = this.original[i][j];
            }
        }
        return this.transpuesta;
    }
}
let ej8 = new Transpuesta([[1, 2, 3], [4, 5, 6]]);
console.log(ej8.calcular);


// Ejercicio 9
class PromedioFibo {
    constructor(calificaciones) {
        this.calificaciones = calificaciones;
    }

    get promedios() {
        let proms = [];
        let sumaa = 0;
        for (let i = 0; i < this.calificaciones.length; i++) {
            sumaa = 0;
            for (let c = 0; c < this.calificaciones[i].length; c++) {
                sumaa += this.calificaciones[i][c];
            }
            proms[i] = sumaa / this.calificaciones[i].length;
        }
        return proms;
    }

    get fibonacci() {
        let fib = [];
        fib[0] = 0;
        fib[1] = 1;
        for (let i = 2; i < 10; i++) {
            fib[i] = fib[i - 1] + fib[i - 2];
        }
        return fib;
    }
}
let calif = [[10, 9, 8], [7, 6, 8], [9, 9, 9]];
let ej9 = new PromedioFibo(calif);
console.log(ej9.promedios);
console.log(ej9.fibonacci);


// Ejercicio 10
class MultiplicacionMatriz {
    constructor(A, B) {
        this.A = A;
        this.B = B;
        this.C = [];
    }

    get operar() {
        for (let i = 0; i < 2; i++) {
            this.C[i] = [];
            for (let j = 0; j < 2; j++) {
                let suma = 0;
                for (let k = 0; k < 2; k++) {
                    suma += this.A[i][k] * this.B[k][j];
                }
                this.C[i][j] = suma;
            }
        }
        return this.C;
    }
}
let matA = [[1, 2], [3, 4]];
let matB = [[5, 6], [7, 8]];
let ej10 = new MultiplicacionMatriz(matA, matB);
console.log(ej10.operar);




//Ejercicio 11
let vectorPajros=[],
    vectorAlimentos=[],
    contador=0;

function llenarVectores(tam){
  if(contador<tam){
    vectorPajros[contador]='Pajaro'+contador;
    vectorAlimentos[contador]='Alimento'+contador;
    contador++;
    llenarVectores(tam--)
  }else{
    vectorPajros[contador]='Pajaro'+contador;
    vectorAlimentos[contador]='Alimento'+contador;
  }
}
contador=0;
function mostrarVectores(tam){
  if(contador<tam){
    console.log(vectorPajros[contador]+vectorAlimentos[contador])
    contador++;
    mostrarVectores(tam--)
  }else{
   console.log(vectorPajros[contador]+vectorAlimentos[contador])
    contador++;
  }
}


//Ejercicio 12
let 
  co = 0,
  numeroCon = [],
  conta=0;
let matrizAl = [
    ["David Melgoza Martinez", "420", "429", "2022"],
    ["Jesús Eduardo Cárdenas Ávila", "420", "431", "2022"],
    ["Luis Gabriel López Vega", "420", "427", "2022"],
    ["Isidro Arredondo Camarena", "420", "417", "2022"],
    ["Edgar Cortés Resendiz", "420", "439", "2022"],
    ["Jesús Emiliano Navarrete Moreno", "420", "444", "2022"],
    ["Jesús Daniel Méndez Moreno", "420", "387", "2022"],
    ["Jorge Hernández", "420", "447", "2022"],
    ["Leonardo León Moreno", "420", "390", "2022"],
    ["José Alberto Avalos Álvarez", "420", "420", "2022"],
    ["Jesús Sánchez Cornejo", "420", "433", "2022"],
    ["Ludwig Ivan Ortiz Sierra", "420", "436", "2022"],
    ["Mora Nuñez Santiago Antonio", "420", "391", "2022"],
    ["Alondra Alejandra López Medellin", "420", "450", "2022"],
    ["Daniel Gómez Villaseñor", "420", "392", "2022"],
    ["Claudia Maritza Santibañez Garcia", "420", "423", "2022"],
    ["Miguel Angel Romero Barajas", "420", "413", "2022"],
    ["Vanessa Tamayo Núñez", "420", "445", "2022"],
    ["Omar Vega López", "420", "516", "2022"],
    ["Daniel Esquivel Ayala", "420", "451", "2022"]
];

function alumno(nombre, tec, id, año, tam) {
  if (tam>0) {
    tec=matrizAl[co][1];
    id=matrizAl[co][2];
    año=matrizAl[co][3];
    co++;
    numeroCon[co - 1] = (año+"").substring(2,4)+tec+(id<1000?"0":"")+id;
    alumno(nombre, tec, id, año, tam-1);
  }else{
    co++;
    numeroCon[co - 1] = (año+"").substring(2,4)+tec+(id<1000?"0":"")+id;
  }
  return;
}

function mostrarnNumero(numeroCon){
  if(conta<numeroCon.length){
    console.log(`Número de control del alumno ${conta+1}: ${numeroCon[conta]}`);
    conta++;
    mostrarnNumero(numeroCon);
  }else{
    console.log("Proceso terminado");
  }
}

alumno("", "", "", "", matrizAl.length);
mostrarnNumero(numeroCon);


