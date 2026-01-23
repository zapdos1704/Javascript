//palabra reservada para variable n_variable tipo de dato inicializacion
'use strict' // se usa para que sea la sintaxis mas estricta, se puede usar o no
let v1,nombrePersona;
const MAYOR_DE_EDAD=18; 
let v2=25,r; 
//let v1; variable de local
v1=10;
console.log(typeof(v1));
v1=9.5
console.log(typeof(v1));
v1=false;
console.log(typeof(v1));
v1='hola';
console.log(typeof(v1));
v1=null; //referencia vacia a una direccion de memoria
console.log(typeof(v1));
v1=undefined;
console.log(typeof(v1));
MAYOR_DE_EDAD

r=v1*v2;
console.log(r);


//Operadores
//Logicos
/* 
    && AND
    || OR
    ! NOT
 
*/
let dato=8,max=15,min=0;
let verificar;
verificar=(dato>=min)&&(dato<=max);
console.log(`El numero ${dato} esta entre ${min} y ${max}? ${verificar}`);


//Aritmeticos 
/*
    SUMA +
    RESTA -
    DIVISIÓN /
    MODULO %
    MULTIPLICACIÓN *
    POTENCIA **
    DECREMENTO --
    INCREMENTO ++
*/

let num=5,res;
res=num--;
console.log(res);

--num;
console.log(num);


//Comparacion
/* 
    == igual
    === estrictamente igual
    != diferente
    !== estrictamente diferente
    > mayor que
    < menor que
    >= mayor o igual que
    <= menor o igual que
*/
let a=5,b='5';
console.log(a==b,a===b,a!=b,a!==b);//true

console.log(`${a} != ${b} -> ${a!=b}`);
console.log(`${a} !== ${b} -> ${a!==b}`);


//Asignacion
/* 
    = asignacion
    += suma y asigna
    -= resta y asigna
    *= multiplica y asigna
    /= divide y asigna
    %= modulo y asigna
    **= potencia y asigna
*/

let num1=5,res1;
res1=num1;
res1=num1;
console.log(res1);


//Sentencias de decision
if((dato>min)&&(dato<max))
    console.log(`El numero ${dato} esta entre ${min} y ${max}`);
else if(dato>max)
    console.log(`El numero ${dato}, es mayor al numero maximo del rango`);
else if(dato<min)
    console.log(`El numero ${dato}, es menor al numero minimo del rango`);
else
    console.log(`El numero ${dato}, es un cero`);


/*
    Operador ternario
    (Condicion)? caso verdadero : caso falso
*/

(dato>0)?console.log("El dato es positivo"):console.log("El dato es negativo");

//SWITCH
let edad=45;
switch(true){
    case (edad>=18)&&(edad<=30):
        console.log("Eres un Chavo");
        break;
    case (edad>30)&&(edad<=60):
        console.log("Ya eres un Chavo RUCO");
        break;
    case (edad>60):
        console.log("Ve a pedir la pension del bienestar");
    default:
        console.log("Eres un NINI");
        break;
        
}


//Ciclos o bucles
/*
    Ciclo WHILE.- Sirve para repetir codigo
*/
let cont=1;
while(cont<=10){
    if(cont%2==0)
        console.log(`El numero ${cont} es par`);
    cont++;
}

/*
    Ciclo DO WHILE.- Sirve para repetir codigo por lo menos una vez
*/
cont=1;
do{
    if(cont%2==0)
        console.log(`El numero ${cont} es par`);
    cont++;
}while(cont<=10);

/*
    Ciclo FOR
*/
for(let i=2;i<=10;i+=2){
    console.log(`El número ${i} es PAR`);
    
}

//ARREGLOS
let numeros=[];
numeros[0]=25;
numeros[5]="Dalet";
numeros[10]=true;
for(let i=0;i<numeros.length;i++){
    console.log(`La posición ${i} tiene el valor de ${numeros[i]}`);
} 


//MATRICES
let matriz=[[],[],[]];
matriz[0][0]='Edgar';
matriz[0][1]='Cortes';
matriz[0][2]='Resendiz';

matriz[1][0]=29;
matriz[1][1]=32;
matriz[1][2]=31;

matriz[2][0]=true;
matriz[2][1]=false;
matriz[2][2]=true;

let ra=matriz.length-1;
for(let c=0;c<matriz[ra].length;c++){
        if(matriz[2][c])
            console.log(matriz[2][c]);
}

//Math
/*

Math.E
Constante de Euler, la base de los logaritmos naturales, aproximadamente 2.718.

Math.LN2
Logaritmo natural de 2, aproximadamente 0.693.

Math.LN10
Logaritmo natural de 10, aproximadamente 2.303.

Math.LOG2E
Logaritmo de E con base 2, aproximadamente 1.443.

Math.LOG10E
Logaritmo de E con base 10, aproximadamente 0.434.

Math.PI
Ratio de la circunferencia de un circulo respecto a su diámetro, aproximadamente 3.14159.

Math.SQRT1_2
Raíz cuadrada de 1/2; Equivalentemente, 1 sobre la raíz cuadrada de 2, aproximadamente 0.707.

Math.SQRT2
Raíz cuadrada de 2, aproximadamente 1.414.

Math.abs(x)
Devuelve el valor absoluto de un número.

Math.acos(x)
Devuelve el arco coseno de un número.

Math.acosh(x)
Devuelve el arco coseno hiperbólico de un número.

Math.asin(x)
Devuelve el arco seno de un número.

Math.asinh(x)
Devuelve el arco seno hiperbólico de un número.

Math.atan(x)
Devuelve el arco tangente de un número.

Math.atanh(x)
Devuelve el arco tangente hiperbólico de un número.

Math.atan2(y, x)
Devuelve el arco tangente del cuociente de sus argumentos.

Math.cbrt(x)
Devuelve la raíz cúbica de un número.

Math.ceil(x)
Devuelve el entero más pequeño mayor o igual que un número.

Math.clz32(x)
Devuelve el número de ceros iniciales de un entero de 32 bits.

Math.cos(x)
Devuelve el coseno de un número.

Math.cosh(x)
Devuelve el coseno hiperbólico de un número.

Math.exp(x)
Devuelve Ex, donde x es el argumento, y E es la constante de Euler (2.718...), la base de los logaritmos naturales.

Math.expm1(x)
Devuelve ex - 1.

Math.floor(x)
Devuelve el mayor entero menor que o igual a un número.

Math.fround(x)
Devuelve la representación flotante de precisión simple más cercana de un número.

Math.hypot([x[, y[, …]]])
Devuelve la raíz cuadrada de la suma de los cuadrados de sus argumentos.

Math.imul(x, y)
Devuelve el resultado de una multiplicación de enteros de 32 bits.

Math.log(x)
Devuelve el logaritmo natural (log, también ln) de un número.

Math.log1p(x)
Devuelve el logaritmo natural de x + 1 (loge, también ln) de un número.

Math.log10(x)
Devuelve el logaritmo en base 10 de x.

Math.log2(x)
Devuelve el logaritmo en base 2 de x.

Math.max([x[, y[, …]]])
Devuelve el mayor de cero o más números.

Math.min([x[, y[, …]]])
Devuelve el más pequeño de cero o más números.

Math.pow(x, y)
Las devoluciones de base a la potencia de exponente, que es, baseexponent.

Math.random()
Devuelve un número pseudo-aleatorio entre 0 y 1.

Math.round(x)
Devuelve el valor de un número redondeado al número entero más cercano.

Math.sign(x)
Devuelve el signo de la x, que indica si x es positivo, negativo o cero.

Math.sin(x)
Devuelve el seno de un número.

Math.sinh(x)
Devuelve el seno hiperbólico de un número.

Math.sqrt(x)
Devuelve la raíz cuadrada positiva de un número.

Math.tan(x)
Devuelve la tangente de un número.

Math.tanh(x)
Devuelve la tangente hiperbólica de un número.

Math.toSource() No estándar
Devuelve la cadena "Math".

Math.trunc(x)
Devuelve la parte entera del número x, la eliminación de los dígitos fraccionarios.

*/

//String
/*

Constructor
String()
Crea un nuevo objeto String. Realiza la conversión de tipos cuando se llama como función, en lugar de como constructor, lo cual suele ser más útil.

Métodos estáticos
String.fromCharCode(num1 [, ...[, numN]])
Devuelve una cadena creada utilizando la secuencia de valores Unicode especificada.

String.fromCodePoint(num1 [, ...[, numN]])
Devuelve una cadena creada utilizando la secuencia de puntos de código especificada.

String.raw()
Devuelve una cadena creada a partir de una plantilla literal sin formato.

Propiedades de la instancia
String.prototype.length
Refleja la length de la cadena. Solo lectura.

Métodos de instancia
String.prototype.charAt(index)
Devuelve el caracter (exactamente una unidad de código UTF-16) en el index especificado.

String.prototype.charCodeAt(index)
Devuelve un número que es el valor de la unidad de código UTF-16 en el index dado.

String.prototype.codePointAt(pos)
Devuelve un número entero no negativo que es el valor del punto de código del punto de código codificado en UTF-16 que comienza en la pos especificada.

String.prototype.concat(str[, ...strN])
Combina el texto de dos (o más) cadenas y devuelve una nueva cadena.

String.prototype.includes(searchString [, position])
Determina si la cadena de la llamada contiene searchString.

String.prototype.endsWith(searchString[, length])
Determina si una cadena termina con los caracteres de la cadena searchString.

String.prototype.indexOf(searchValue[, fromIndex])
Devuelve el índice dentro del objeto String llamador de la primera aparición de searchValue, o -1 si no lo encontró.

String.prototype.lastIndexOf(searchValue[, fromIndex])
Devuelve el índice dentro del objeto String llamador de la última aparición de searchValue, o -1 si no lo encontró.

String.prototype.localeCompare(compareString[, locales[, options]])
Devuelve un número que indica si la cadena de referencia compareString viene antes, después o es equivalente a la cadena dada en el orden de clasificación.

String.prototype.match(regexp)
Se utiliza para hacer coincidir la expresión regular regexp con una cadena.

String.prototype.matchAll(regexp)
Devuelve un iterador de todas las coincidencias de regexp.

String.prototype.normalize([form])
Devuelve la forma de normalización Unicode del valor de la cadena llamada.

String.prototype.padEnd(targetLength[, padString])
Rellena la cadena actual desde el final con una cadena dada y devuelve una nueva cadena de longitud targetLength.

String.prototype.padStart(targetLength[, padString])
Rellena la cadena actual desde el principio con una determinada cadena y devuelve una nueva cadena de longitud targetLength.

String.prototype.repeat(count)
Devuelve una cadena que consta de los elementos del objeto repetidos count veces.

String.prototype.replace(searchFor, replaceWith)
Se usa para reemplazar ocurrencias de searchFor usando replaceWith. searchFor puede ser una cadena o expresión regular, y replaceWith puede ser una cadena o función.

String.prototype.replaceAll(searchFor, replaceWith)
Se utiliza para reemplazar todas las apariciones de searchFor usando replaceWith. searchFor puede ser una cadena o expresión regular, y replaceWith puede ser una cadena o función.

String.prototype.search(regexp)
Busca una coincidencia entre una expresión regular regexp y la cadena llamadora.

String.prototype.slice(beginIndex[, endIndex])
Extrae una sección de una cadena y devuelve una nueva cadena.

String.prototype.split([sep[, limit] ])
Devuelve un arreglo de cadenas pobladas al dividir la cadena llamadora en las ocurrencias de la subcadena sep.

String.prototype.startsWith(searchString[, length])
Determina si la cadena llamadora comienza con los caracteres de la cadena searchString.

String.prototype.substr()
Devuelve los caracteres en una cadena que comienza en la ubicación especificada hasta el número especificado de caracteres.

String.prototype.substring(indexStart[, indexEnd])
Devuelve una nueva cadena que contiene caracteres de la cadena llamadora de (o entre) el índice (o indeces) especificados.

String.prototype.toLocaleLowerCase( [locale, ...locales])
Los caracteres dentro de una cadena se convierten a minúsculas respetando la configuración regional actual.Para la mayoría de los idiomas, devolverá lo mismo que toLowerCase().

String.prototype.toLocaleUpperCase( [locale, ...locales])
Los caracteres dentro de una cadena se convierten a mayúsculas respetando la configuración regional actual.Para la mayoría de los idiomas, devolverá lo mismo que toUpperCase().

String.prototype.toLowerCase()
Devuelve el valor de la cadena llamadora convertido a minúsculas.

String.prototype.toString()
Devuelve una cadena que representa el objeto especificado. Redefine el método Object.prototype.toString().

String.prototype.toUpperCase()
Devuelve el valor de la cadena llamadora convertido a mayúsculas.

String.prototype.trim()
Recorta los espacios en blanco desde el principio y el final de la cadena. Parte del estándar ECMAScript 5.

String.prototype.trimStart()
Recorta los espacios en blanco desde el principio de la cadena.

String.prototype.trimEnd()
Recorta los espacios en blanco del final de la cadena.

String.prototype.valueOf()
Devuelve el valor primitivo del objeto especificado. Redefine el método Object.prototype.valueOf().

String.prototype.@@iterator()
Devuelve un nuevo objeto Iterator que itera sobre los puntos de código de un valor de cadena, devolviendo cada punto de código como un valor de cadena.

String.prototype.anchor()
<a name="name"> (hipertexto destino)

String.prototype.big()
<big>
String.prototype.blink()
<blink>

String.prototype.bold()
<b>
String.prototype.fixed()
<tt>
String.prototype.fontcolor()
<font color="color">

String.prototype.fontsize()
<font size="size">

String.prototype.italics()
<i>
String.prototype.link()
<a href="url"> (enlace a URL)

String.prototype.small()
<small>
String.prototype.strike()
<strike>
String.prototype.sub()
<sub>
String.prototype.sup()
<sup>


*/





